"""Optional known-text aligners; heavy libraries load only in isolated workers."""
from __future__ import annotations

import csv
import importlib
import importlib.metadata
import json
import math
from pathlib import Path
import re
import sys

import numpy as np

from stemlab.lyric_ctc import ctc_spans
from stemlab.util import sha256_file
from stemlab.word_alignment import TOKEN, normal

PARAKEET_ID = "nvidia/parakeet-ctc-0.6b"
SOFA_ID = "Silasimo/SOFA-SynthGT"
SOFA_SOURCE_REVISION = "9549c6a86d16019c817eefe4bb8183405da524cc"


def canonical_words(text: str) -> list[dict]:
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Canonical text is required for known-text alignment")
    words = [{"line": line, "text": word, "normalised": normal(word)}
             for line, value in enumerate(text.splitlines(), 1) for word in TOKEN.findall(value)]
    if not words or len(words) > 4096 or any(not row["normalised"] for row in words):
        raise ValueError("Supply 1..4096 canonical word occurrences")
    return [{"word_index": index, **row} for index, row in enumerate(words)]


def _input(request: dict, rate: int, maximum_seconds: float):
    import soundfile as sf

    if str(request.get("language", "English")).lower() not in {"en", "eng", "english"}:
        raise ValueError(f"{request['model']} supports the English checkpoint only")
    words = canonical_words(request.get("canonical_text"))
    source = Path(request["source"])
    info = sf.info(source)
    if info.frames <= 0 or not 0 < info.duration <= maximum_seconds:
        raise ValueError(f"{request['model']} requires a nonempty excerpt of at most {maximum_seconds:g} seconds")
    print(f"alignment: loading audio/dependencies for {request['model']}", flush=True)
    from stemlab.audio import load_audio

    audio, model_rate = load_audio(source, target_sr=rate, mono=True)
    if not np.isfinite(audio.numpy()).all() or not bool(audio.abs().max()):
        raise ValueError("Alignment requires finite, nonsilent audio")
    clock = {"source_sample_rate": info.samplerate, "source_frames": info.frames,
             "source_channels": info.channels, "source_sha256": sha256_file(source),
             "model_sample_rate": model_rate, "model_samples": int(audio.shape[-1]),
             "first_source_frame": 0, "source_duration": info.frames / info.samplerate}
    return words, audio.squeeze(0), clock


def _device(torch, request):
    requested = request.get("device", "auto")
    return torch.device("cuda" if requested == "auto" and torch.cuda.is_available()
                        else "cpu" if requested == "auto" else requested)


def _items(words, intervals, clock, scores=None, *, review_reasons=()):
    if len(words) != len(intervals):
        raise ValueError("The model did not return every canonical word in occurrence order")
    rows, last_end = [], 0
    for index, (word, interval) in enumerate(zip(words, intervals)):
        start, end = map(float, interval)
        if not all(math.isfinite(v) for v in (start, end)) or end <= start:
            raise ValueError(f"Invalid model interval for canonical occurrence {index}")
        flags = list(review_reasons)
        if start < 0 or end > clock["source_duration"]:
            flags.append("model_padding_clipped")
        start, end = max(0., start), min(clock["source_duration"], end)
        a, b = round(start * clock["source_sample_rate"]), round(end * clock["source_sample_rate"])
        if not 0 <= a < b <= clock["source_frames"] or a < last_end:
            raise ValueError(f"Unrenderable or overlapping interval for canonical occurrence {index}")
        if a == 0 or b == clock["source_frames"]:
            flags.append("touches_input_edge")
        rows.append({"word_index": index, "line": word["line"], "text": word["text"],
                     "start": a / clock["source_sample_rate"], "end": b / clock["source_sample_rate"],
                     "start_frame": a, "end_frame": b,
                     "score": float(scores[index]) if scores is not None else None,
                     "review_reasons": flags})
        last_end = b
    return rows


def _write(out: Path, request: dict, clock: dict, rows: list[dict], **metadata):
    payload = {"schema": "stemlab.forced-alignment.v1", "model": request["model"],
               "family": request["model"], "canonical_text": request["canonical_text"],
               "language": "English", "input_clock": clock, "items": rows,
               "status": "candidate", "listening_qa": "pending", **metadata}
    (out / "alignment.json").write_text(
        json.dumps(payload, indent=2, ensure_ascii=False, allow_nan=False) + "\n", encoding="utf-8")
    with (out / "alignment.csv").open("w", newline="", encoding="utf-8") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def parakeet_targets(tokenizer, words):
    transcript = " ".join(row["normalised"] for row in words)
    encoded = tokenizer(transcript, add_special_tokens=False, return_offsets_mapping=True)
    ids, offsets = encoded["input_ids"], encoded["offset_mapping"]
    if not ids or len(ids) != len(offsets) or tokenizer.unk_token_id in ids:
        raise ValueError("Parakeet cannot encode all canonical text without unknown tokens")
    spans, cursor = [], 0
    for row in words:
        spans.append((cursor, cursor + len(row["normalised"])))
        cursor = spans[-1][1] + 1
    owners = []
    for token, (start, end) in zip(ids, offsets):
        if not 0 <= start < end <= len(transcript):
            raise ValueError("Invalid Parakeet tokenizer offsets")
        if not tokenizer.convert_ids_to_tokens(token).replace("▁", "").strip():
            owners.append(None)
            continue
        matches = [i for i, (a, b) in enumerate(spans) if max(start, a) < min(end, b)]
        if len(matches) != 1:
            raise ValueError("A Parakeet acoustic token must map to exactly one canonical word")
        owners.append(matches[0])
    if set(range(len(words))) - {owner for owner in owners if owner is not None}:
        raise ValueError("Parakeet tokenization omitted a canonical word")
    return transcript, list(ids), owners


def run_parakeet(request: dict, out: Path) -> dict:
    words, audio, clock = _input(request, 16_000, 360)
    print("alignment: importing Parakeet and loading checkpoint", flush=True)
    import torch
    from transformers import ParakeetForCTC, ParakeetProcessor

    model_id = request.get("model_path") or PARAKEET_ID
    local_only = not request.get("allow_downloads", False)
    processor = ParakeetProcessor.from_pretrained(model_id, local_files_only=local_only)
    transcript, targets, owners = parakeet_targets(processor.tokenizer, words)
    device = _device(torch, request)
    model = ParakeetForCTC.from_pretrained(
        model_id, local_files_only=local_only, torch_dtype=torch.float32).to(device).eval()
    inputs = processor(audio=audio.numpy(), sampling_rate=16_000, return_tensors="pt").to(device)
    print("alignment: Parakeet acoustic forward pass", flush=True)
    with torch.inference_mode():
        logits = model(**inputs).logits[0]
        length = int(model._get_subsampling_output_length(inputs["attention_mask"].sum(-1))[0])
        log_probs = logits[:length].float().log_softmax(-1).cpu().numpy()
    blank = int(model.config.pad_token_id)
    hop = (int(processor.feature_extractor.hop_length)
           * int(model.config.encoder_config.subsampling_factor) / 16_000)
    print("alignment: ordered Parakeet CTC path", flush=True)
    spans = ctc_spans(log_probs, targets, blank=blank, max_frames=6000,
                      max_tokens=4096, max_cells=16_000_000, gain_cap=None)
    intervals, scores = [], []
    for index in range(len(words)):
        selected = [i for i, owner in enumerate(owners) if owner == index]
        intervals.append((spans[selected[0]][0] * hop, spans[selected[-1]][1] * hop))
        peaks = [log_probs[a:b, targets[i]].max() for i in selected for a, b in [spans[i]]]
        scores.append(math.exp(float(np.mean(peaks))))
    rows = _items(words, intervals, clock, scores,
                  review_reasons=("ctc_token_occupancy_not_phonetic_duration",))
    _write(out, request, clock, rows, model_id=PARAKEET_ID, model_frame_hop_seconds=hop,
           normalised_text=transcript, token_ids=targets, token_word_indices=owners,
           token_frame_spans=spans,
           ctc_score_policy="ordinary CTC log likelihood; ordered tokens with required blanks",
           word_interval_policy="Minimal target-token emission spans; CTC spikes do not independently establish acoustic word releases",
           score_policy="Geometric mean of peak token posteriors; not calibrated word accuracy or singing confidence")
    return {"files": ["alignment.json", "alignment.csv"], "word_count": len(rows),
            "package_version": importlib.metadata.version("transformers")}


def sofa_phonemes(words, lexicon, vocabulary, overrides=None):
    overrides = overrides or {}
    phones, owners, pronunciations = ["SP"], [-1], []
    for index, word in enumerate(words):
        key = word["normalised"]
        if key in overrides:
            pronunciation, origin = overrides[key], "explicit_override"
        elif key in lexicon:
            pronunciation = [re.sub(r"\d", "", phone).lower() for phone in lexicon[key][0]]
            origin = "cmudict_first_pronunciation"
        else:
            raise ValueError(
                f"SOFA needs an explicit pronunciation override for occurrence {index}: {word['text']}")
        if (not isinstance(pronunciation, list) or not pronunciation
                or any(not isinstance(p, str) or p not in vocabulary or vocabulary[p] == 0
                       for p in pronunciation)):
            raise ValueError(f"Invalid SOFA pronunciation for canonical occurrence {index}")
        phones.extend(pronunciation)
        owners.extend([index] * len(pronunciation))
        phones.append("SP")
        owners.append(-1)
        pronunciations.append({"word_index": index, "text": word["text"],
                               "phones": pronunciation, "origin": origin})
    if len(phones) > 2048:
        raise ValueError("SOFA supports at most 2048 supplied phoneme/silence states per excerpt")
    return phones, owners, pronunciations


def run_sofa(request: dict, out: Path) -> dict:
    bundle = Path(request.get("model_path") or "").expanduser()
    checkpoint, source = bundle / "SynthGT.ckpt", bundle / "source"
    if not checkpoint.is_file() or not (source / "modules/task/forced_alignment.py").is_file():
        raise ValueError(
            "sofa_synthgt needs --model-path sofa_synthgt=TRUSTED_BUNDLE "
            "with SynthGT.ckpt and source/modules/ from SOFA")
    words, audio, clock = _input(request, 44_100, 30)
    print("alignment: importing the operator-provisioned SOFA runtime", flush=True)
    import cmudict
    import torch
    import yaml

    sys.path.insert(0, str(source.resolve()))
    module = importlib.import_module("modules.task.forced_alignment")
    if not Path(module.__file__).resolve().is_relative_to(source.resolve()):
        raise ValueError("SOFA module came from outside the configured source bundle")
    print("alignment: safely loading SOFA-SynthGT tensor checkpoint", flush=True)
    saved = torch.load(checkpoint, map_location="cpu", weights_only=True, mmap=True)
    if not isinstance(saved, dict) or not isinstance(saved.get("hyper_parameters"), dict):
        raise ValueError("SOFA-SynthGT checkpoint lacks native Lightning hyperparameters")
    model = module.LitForcedAlignmentTask(**saved["hyper_parameters"])
    model.load_state_dict(saved["state_dict"], strict=True)
    del saved
    device = _device(torch, request)
    model = model.to(device).eval()
    vocabulary = yaml.safe_load((bundle / "vocab.yaml").read_text(encoding="utf-8"))
    if vocabulary != model.vocab:
        raise ValueError("SOFA vocabulary does not match the selected checkpoint")
    override_path, overrides = bundle / "pronunciations.json", {}
    if override_path.is_file():
        if override_path.stat().st_size > 1024 * 1024:
            raise ValueError("SOFA pronunciation overrides exceed 1 MiB")
        overrides = json.loads(override_path.read_text(encoding="utf-8"))
        if not isinstance(overrides, dict):
            raise ValueError("SOFA pronunciation overrides must map normalized words to phone lists")
    phones, owners, pronunciations = sofa_phonemes(words, cmudict.dict(), vocabulary, overrides)
    model.set_inference_mode("force")
    model.get_melspec = module.MelSpecExtractor(**model.melspec_config, device=str(device))
    print("alignment: SOFA acoustic and phoneme-boundary pass", flush=True)
    with torch.inference_mode():
        mel = model.get_melspec(audio.to(device)).detach().unsqueeze(0)
        deviation = mel.std()
        if not bool(torch.isfinite(deviation)) or float(deviation) == 0:
            raise ValueError("Invalid SOFA mel variance")
        mel = (mel - mel.mean()) / deviation
        mel = torch.repeat_interleave(mel, int(model.melspec_config["scale_factor"]), dim=-1)
        predicted = model._infer_once(
            mel, len(audio) / 44_100, phones, [row["text"] for row in words],
            owners, False, False)
    ph_seq, ph_intervals, word_seq, word_intervals, confidence, _, _ = predicted
    raw = {"phones": ph_seq.tolist(), "intervals": ph_intervals.tolist(),
           "pronunciations": pronunciations, "supplied_phone_word_indices": owners,
           "global_alignment_confidence": float(confidence)}
    (out / "phonemes.json").write_text(
        json.dumps(raw, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    if list(word_seq) != [row["text"] for row in words]:
        raise ValueError("SOFA did not preserve all canonical word occurrences")
    rows = _items(words, word_intervals, clock)
    hop = model.melspec_config["hop_length"] / (
        model.melspec_config["sample_rate"] * model.melspec_config["scale_factor"])
    _write(out, request, clock, rows, model_id=SOFA_ID,
           model_frame_hop_seconds=hop, phoneme_file="phonemes.json",
           global_alignment_confidence=float(confidence),
           score_policy="SOFA global score only; no fabricated per-word confidence",
           source_contract_revision=SOFA_SOURCE_REVISION,
           checkpoint_terms="CC-BY-NC-SA-4.0; explicit research use; not commercial clearance")
    return {"files": ["alignment.json", "alignment.csv", "phonemes.json"],
            "word_count": len(rows), "package_version": importlib.metadata.version("lightning"),
            "source_contract_revision": SOFA_SOURCE_REVISION}
