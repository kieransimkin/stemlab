"""Import saved native timing analyses into the existing observed-edge selector.

This module performs no inference, averaging, interpolation or timing adoption.
It deliberately holds audio views without an exact master-clock identity.
"""

from __future__ import annotations

import hashlib
import json
import math
from pathlib import Path
import tempfile

from .lyric_ensemble import write_ensemble_report
from .lyric_models import CTC_MODELS
from .util import sha256_file
from .word_alignment import TOKEN, normal, reconcile

MAX_INPUT_BYTES = 64 * 1024 * 1024
FAMILIES = {model.bundle: model.family for model in CTC_MODELS.values()}
FAMILIES.update({key: model.family for key, model in CTC_MODELS.items()})
FAMILIES.update(
    whisper="whisper",
    faster_whisper="whisper",
    stable_whisper="whisper",
    qwen="qwen",
    qwen_forced_aligner="qwen",
    parakeet_ctc="parakeet_ctc",
    sofa_synthgt="sofa_synthgt",
    wav2vec2_ctc="wav2vec2_ctc",
    hubert_ctc="hubert_ctc",
)
REPAIRED = {"qwen_upstream_timestamp_repair", "qwen_timestamp_repair_audit_unavailable"}


def _inventory(text):
    return [
        (line, normal(token))
        for line, value in enumerate(text.splitlines(), 1)
        for token in TOKEN.findall(value)
    ]


def _flags(value):
    if not isinstance(value, (list, tuple)) or any(not isinstance(x, str) or not x for x in value):
        raise ValueError("Review flags must be nonempty strings")
    return list(dict.fromkeys(value))


def _weight(value, default, ceiling):
    """Uncalibrated native scores are bounded weights, never confidence."""
    if value is None:
        value = default
    if type(value) not in (int, float) or not math.isfinite(value) or not 0 <= value <= 1:
        raise ValueError("Native evidence scores must be finite numbers in [0, 1]")
    return min(ceiling, max(0.05, value))


def write_fusion_report(
    analyses: list[str | Path],
    master: Path,
    canonical_text: str,
    output: Path,
    *,
    part: str = "unassigned",
    min_word_seconds: float = 1 / 60,
) -> dict:
    """Combine native CTC, optional-model, reconciliation and boundary requests.

    Use ``whisper=path.json`` for generic Whisper reconciliation files; their
    native speech provenance remains required. CTC/evidence/request formats
    identify their own models. Stems or crops without a verified master mapping
    are rejected rather than assigned the master clock from duration alone.
    """
    import soundfile as sf

    if output.exists() or output.is_symlink():
        raise ValueError("Output already exists; choose a new draft")
    if not 1 <= len(analyses) <= 64 or not isinstance(part, str) or not part.strip():
        raise ValueError("Supply 1..64 saved analyses and one explicit vocal-part label")
    inventory = _inventory(canonical_text)
    if not inventory or len(inventory) > 10_000:
        raise ValueError("Supply 1..10,000 canonical word occurrences")
    info = sf.info(master)
    master_hash = sha256_file(master)
    words = [
        {"line": line, "word": token, "onset": [], "release": []}
        for line, value in enumerate(canonical_text.splitlines(), 1)
        for token in TOKEN.findall(value)
    ]
    references, excluded, skipped = [], [], []
    seen_files, consumed = {}, 0

    def load(path):
        nonlocal consumed
        path = path.resolve()
        size = path.stat().st_size
        if size > MAX_INPUT_BYTES or consumed + size > MAX_INPUT_BYTES:
            raise ValueError("Fusion inputs are limited to 64 MiB in total")
        with path.open("rb") as stream:
            raw = stream.read(MAX_INPUT_BYTES - consumed + 1)
        consumed += len(raw)
        if consumed > MAX_INPUT_BYTES:
            raise ValueError("Fusion inputs exceed the 64 MiB total limit")
        document = json.loads(
            raw.decode("utf-8-sig"),
            parse_constant=lambda x: (_ for _ in ()).throw(ValueError("Nonfinite JSON: " + x)),
        )
        if not isinstance(document, dict):
            raise ValueError("A native analysis must be a JSON object")
        digest = hashlib.sha256(raw).hexdigest()
        references.append({"path": str(path), "sha256": digest, "bytes": len(raw)})
        if digest in seen_files:
            skipped.append(
                {"path": str(path), "reason": "identical_saved_artifact", "sha256": digest}
            )
            return None, digest
        seen_files[digest] = path
        return document, digest

    def clock(source):
        if (source.get("sha256"), source.get("sample_rate"), source.get("num_frames")) != (
            master_hash,
            info.samplerate,
            info.frames,
        ):
            raise ValueError(
                "Saved analysis does not identify the exact master and native clock; provide reviewed mapped observations instead"
            )

    def add(index, edge, frame, strength, flags, source, family, extra=None):
        flags = _flags(flags)
        if (
            type(frame) is not int
            or not 0 <= frame <= info.frames
            or type(strength) not in (int, float)
            or not math.isfinite(strength)
            or not 0 < strength <= 1
        ):
            raise ValueError(
                "Observation requires a valid native source frame and finite evidence weight"
            )
        if REPAIRED.intersection(flags):
            excluded.append(
                {
                    "index": index,
                    "edge": edge,
                    "source": source,
                    "frame": frame,
                    "review_reasons": flags,
                    "reason": "upstream_repair_or_unaudited_timestamp_not_an_acoustic_edge",
                }
            )
            return
        observation = dict(
            source=source,
            family=FAMILIES.get(family, family),
            frame=frame,
            strength=strength,
            review_reasons=flags,
        )
        if extra:
            observation.update(extra)
        if observation not in words[index][edge]:
            words[index][edge].append(observation)

    def intervals(rows, source, family, weight=0.65):
        if [(row["line"], normal(row["word"])) for row in rows] != inventory:
            raise ValueError(
                "Saved words must match every canonical occurrence, including physical line identity"
            )
        for index, row in enumerate(rows):
            a, b = row.get("start"), row.get("end")
            flags = _flags(row.get("review_reasons", []))
            if not (
                type(a) in (int, float)
                and type(b) in (int, float)
                and math.isfinite(a)
                and math.isfinite(b)
                and 0 <= a < b <= info.duration
            ):
                excluded.append(
                    {
                        "index": index,
                        "source": source,
                        "reason": "missing_or_invalid_observed_interval",
                        "review_reasons": flags,
                    }
                )
                continue
            strength = weight
            if family == "whisper":
                strength = _weight(row.get("probability"), 0.5, 0.9)
            elif family in {"wav2vec2_ctc", "hubert_ctc"}:
                strength = _weight(row.get("letter_score"), 0.65, 0.85)
            elif family == "parakeet_ctc":
                strength = _weight(row.get("score"), 0.05, 0.85)
            for edge, seconds in (("onset", a), ("release", b)):
                add(index, edge, round(seconds * info.samplerate), strength, flags, source, family)

    def ctc(document, digest):
        clock(document["source"])
        model = document["model"]
        selected = next((m for m in CTC_MODELS.values() if m.bundle == model["name"]), None)
        if selected is None or model.get("checkpoint_sha256") != selected.sha256:
            raise ValueError("CTC report needs a recognised, pinned checkpoint identity")
        if model.get("family", selected.family) != selected.family:
            raise ValueError("CTC family differs from the pinned checkpoint")
        family = FAMILIES.get(model["name"])
        if family not in {"wav2vec2_ctc", "hubert_ctc"}:
            raise ValueError("Unknown CTC acoustic model family")
        rows = [
            dict(line=line, word=word["word"], start=None, end=None, review_reasons=[])
            for line, word in zip((x["line"] for x in words), words)
        ]
        nonblank = [
            (line, value)
            for line, value in enumerate(canonical_text.splitlines(), 1)
            if value.strip()
        ]
        explicit = all("physical_lyric_line" in line for line in document["lines"])
        if not explicit and [value for _, value in nonblank] != [
            value for value in document["canonical_text"].splitlines() if value.strip()
        ]:
            raise ValueError("Subset CTC lines require explicit physical_lyric_line mappings")
        used = set()
        last_physical = 0
        for line in document["lines"]:
            if not explicit and (
                type(line["canonical_line"]) is not int
                or not 1 <= line["canonical_line"] <= len(nonblank)
            ):
                raise ValueError("Invalid canonical CTC line occurrence")
            physical = (
                line.get("physical_lyric_line")
                if explicit
                else nonblank[line["canonical_line"] - 1][0]
            )
            if type(physical) is not int or physical in used or physical <= last_physical:
                raise ValueError("Repeated, unordered or invalid physical CTC line mapping")
            used.add(physical)
            last_physical = physical
            indices = [i for i, row in enumerate(words) if row["line"] == physical]
            if not indices or [normal(t) for t in TOKEN.findall(line["text"])] != [
                inventory[i][1] for i in indices
            ]:
                raise ValueError("CTC line text does not match its canonical occurrence")
            if line["status"] != "candidate":
                continue
            if len(indices) != len(line["words"]):
                raise ValueError("CTC word inventory is incomplete")
            for index, word in zip(indices, line["words"]):
                if normal(word["word"]) != inventory[index][1]:
                    raise ValueError("CTC word occurrence mismatch")
                rows[index].update(word, line=physical)
        intervals(rows, digest[:16] + ":" + document["model"]["name"], family)

    def evidence(document, path):
        clock(
            {
                "sha256": document["source_sha256"],
                "sample_rate": document["sample_rate"],
                "num_frames": document["frames"],
            }
        )
        for analysis in document["analyses"]:
            model = analysis["model"]
            if (
                model not in {"qwen_forced_aligner", "parakeet_ctc", "sofa_synthgt"}
                or analysis["status"] != "completed"
            ):
                skipped.append({"model": model, "reason": "not_a_completed_word_alignment"})
                continue
            if analysis["source_sha256"] != master_hash:
                raise ValueError(
                    "An optional model used another audio view; provide reviewed mapped observations"
                )
            candidates = [name for name in analysis["files"] if name.endswith("/alignment.json")]
            if len(candidates) != 1:
                raise ValueError("Expected one native alignment artifact")
            child = (path.parent / candidates[0]).resolve()
            if not child.is_relative_to(path.parent.resolve()):
                raise ValueError("Alignment artifact escapes the saved analysis directory")
            alignment, digest = load(child)
            if alignment is None:
                continue
            if (
                alignment.get("model") != model
                or _inventory(alignment["canonical_text"]) != inventory
            ):
                raise ValueError("Optional model or canonical occurrence identity differs")
            if alignment.get("vocal_part", alignment.get("part", part)) != part:
                raise ValueError(
                    "Saved analyses label different vocal parts; fuse each part separately"
                )
            if model == "qwen_forced_aligner":
                rows = reconcile(canonical_text, alignment["items"], info.duration)["words"]
                for row in rows:
                    index = row.get("observed_index")
                    flags = (
                        alignment["items"][index].get("review_reasons", [])
                        if index is not None
                        else []
                    )
                    if index is not None and alignment["items"][index].get("repaired_edges"):
                        flags = [*flags, "qwen_upstream_timestamp_repair"]
                    if alignment.get("timestamp_provenance", {}).get("status") != "audited":
                        flags = [*flags, "qwen_timestamp_repair_audit_unavailable"]
                    row["review_reasons"] = _flags([*row["review_reasons"], *flags])
            else:
                native_clock = alignment["input_clock"]
                clock(
                    {
                        "sha256": native_clock["source_sha256"],
                        "sample_rate": native_clock["source_sample_rate"],
                        "num_frames": native_clock["source_frames"],
                    }
                )
                rows = [dict(row, word=row["text"]) for row in alignment["items"]]
            intervals(rows, digest[:16] + ":" + model, FAMILIES[model])

    for specification in analyses:
        raw = str(specification)
        hint = None
        if raw.startswith("whisper="):
            hint, raw = raw.split("=", 1)
        path = Path(raw).resolve()
        document, digest = load(path)
        if document is None:
            continue
        if document.get("vocal_part", document.get("part", part)) != part:
            raise ValueError(
                "Saved analyses label different vocal parts; fuse each part separately"
            )
        schema = document.get("schema")
        if schema == "stemlab.lyric-boundary-request.v1":
            clock(
                {
                    "sha256": document["source_sha256"],
                    "sample_rate": document["sample_rate"],
                    "num_frames": document["num_frames"],
                }
            )
            if (
                _inventory(document["canonical_text"]) != inventory
                or [(r["line"], normal(r["word"])) for r in document["words"]] != inventory
            ):
                raise ValueError("Boundary request belongs to different canonical occurrences")
            for index, row in enumerate(document["words"]):
                for edge in ("onset", "release"):
                    for observation in row[edge]:
                        add(
                            index,
                            edge,
                            observation["frame"],
                            observation["strength"],
                            observation.get("review_reasons", []),
                            digest[:16] + ":" + observation["source"],
                            observation["family"],
                            {"crop_repeat": observation["crop_repeat"]}
                            if "crop_repeat" in observation
                            else None,
                        )
        elif schema == "stemlab.lyric-ctc.v1":
            ctc(document, digest)
        elif schema == "stemlab.evidence-models.v1":
            evidence(document, path)
        elif schema == "stemlab.canonical-word-reconciliation.v1" and hint == "whisper":
            provenance = document.get("provenance", {})
            if (
                provenance.get("master_sha256") != master_hash
                or provenance.get("audio_sha256") != master_hash
                or provenance.get("master_offset_seconds") != 0
                or not provenance.get("speech_sha256")
                or _inventory(document["canonical_text"]) != inventory
            ):
                raise ValueError(
                    "Whisper reconciliation needs exact master, zero-offset speech provenance and canonical identity"
                )
            speech = Path(provenance.get("speech", ""))
            if not speech.is_absolute():
                speech = path.parent / speech
            speech = speech.resolve()
            if not speech.is_relative_to(path.parent):
                raise ValueError("Whisper speech artifact escapes its saved analysis directory")
            speech_document, speech_digest = load(speech)
            if speech_digest != provenance["speech_sha256"]:
                raise ValueError("Whisper speech artifact differs from its recorded hash")
            intervals(document["words"], digest[:16] + ":whisper", "whisper")
        else:
            raise ValueError(
                "Unsupported saved analysis; generic Whisper reconciliation requires whisper=path.json"
            )
    request = dict(
        schema="stemlab.lyric-boundary-request.v1",
        source_sha256=master_hash,
        sample_rate=info.samplerate,
        num_frames=info.frames,
        canonical_text=canonical_text,
        words=words,
    )
    with tempfile.TemporaryDirectory(prefix="lyric-fusion-", dir=output.parent) as folder:
        staged = Path(folder)
        request_file = staged / "request.json"
        request_file.write_text(
            json.dumps(request, ensure_ascii=False, allow_nan=False), encoding="utf-8"
        )
        result = write_ensemble_report(
            request_file, master, staged / "ensemble.json", min_word_seconds=min_word_seconds
        )
    result["fusion"] = {
        "schema": "stemlab.lyric-fusion.v1",
        "inputs": references,
        "vocal_part": part,
        "part_assignment": "caller_label; no simultaneous-voice inference",
        "excluded_observations": excluded,
        "skipped_inputs": skipped,
        "model_families": sorted(
            {o["family"] for row in words for edge in ("onset", "release") for o in row[edge]}
        ),
        "policy": "Original observed edges only; one vote per family. Upstream repaired or unaudited Qwen edges are retained as excluded evidence, never selected as acoustic boundaries.",
    }
    result["provenance"]["observation_clock"] = (
        "exact master-identified native reports or explicitly reviewed mapped requests"
    )
    for index, word in enumerate(result["words"]):
        valid = word["onset"] is not None and word["release"] is not None
        word.update(
            index=index,
            start=word["onset"]["frame"] / info.samplerate if valid else None,
            end=word["release"]["frame"] / info.samplerate if valid else None,
            match="exact" if valid else "unmatched",
        )
    timed = sum(word["start"] is not None for word in result["words"])
    result.update(
        accepted=False,
        canonical_timing_adoption=False,
        canonical_words=len(words),
        matched_words=timed,
        match_ratio=timed / len(words),
        threshold_pass=timed / len(words) >= 0.7,
    )
    from .lyric_word_quality import assess_word_timing

    result["word_quality"] = assess_word_timing(result, frame_rate=60)
    from .lyric_lrc import build_lrc

    try:
        _, line_report = build_lrc(result, title="Timing candidate", artist="Unassigned")
        result["line_export"] = {"eligible": True, "report": line_report}
    except ValueError as exc:
        result["line_export"] = {"eligible": False, "reason": str(exc)}
    with output.open("x", encoding="utf-8") as stream:
        json.dump(result, stream, indent=2, ensure_ascii=False, allow_nan=False)
        stream.write("\n")
    return result
