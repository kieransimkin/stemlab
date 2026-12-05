"""Synthetic punctuation cases; no artist lyrics or model downloads."""
import json
import hashlib
import sys
from types import SimpleNamespace

import pytest

from stemlab.word_alignment import alignment_input_text


def test_model_input_uses_canonical_lexical_units_and_line_order():
    assert alignment_input_text("Self-medicate, don’t fade…\n\nBlue—green light!") == (
        "Self medicate don’t fade\nBlue green light"
    )


@pytest.mark.parametrize("text", ["", " \n", "…", "one\n---\ntwo"])
def test_model_input_rejects_empty_lexical_lines(text):
    with pytest.raises(ValueError, match="lexical words"):
        alignment_input_text(text)


def test_acoustic_backend_receives_separate_units_but_keeps_canonical_text(tmp_path, monkeypatch):
    import numpy as np
    from stemlab.lyric_acoustic import align_known_text

    # Exercise the supported Python 3.10 contract even on a newer interpreter.
    monkeypatch.delattr(hashlib, "file_digest", raising=False)

    audio = tmp_path / "audio.wav"
    audio.write_bytes(b"synthetic mock audio")
    model_path = tmp_path / "model"
    model_path.mkdir()
    (model_path / "model.bin").write_bytes(b"mock")
    monkeypatch.setitem(sys.modules, "soundfile", SimpleNamespace(
        info=lambda _: SimpleNamespace(frames=64000, samplerate=16000)))
    monkeypatch.setitem(sys.modules, "faster_whisper.audio", SimpleNamespace(
        decode_audio=lambda *a, **kw: np.zeros(64000, dtype=np.float32)))
    monkeypatch.setattr("importlib.metadata.version", lambda _: "test")
    raw = {"segments": [{"words": [
        {"word": "Self", "start": .2, "end": .4},
        {"word": "medicate", "start": .4, "end": .9},
        {"word": "gently", "start": .9, "end": 1.5},
    ]}]}
    calls = []

    def align(clip, text, **kwargs):
        calls.append(text)
        return SimpleNamespace(to_dict=lambda: raw)

    result, observed = align_known_text(audio, "Self-medicate gently…", model_path,
                                      model=SimpleNamespace(align=align))
    assert calls == ["Self medicate gently"]
    assert result["canonical_text"] == "Self-medicate gently…"
    assert result["lines"][0]["text"] == "Self-medicate gently…"
    assert result["provenance"]["model_input_text"] == calls[0]
    assert result["provenance"]["audio_sha256"] == hashlib.sha256(audio.read_bytes()).hexdigest()
    assert observed is raw
    assert [(w["start"], w["end"]) for w in result["lines"][0]["words"]] == [
        (.2, .4), (.4, .9), (.9, 1.5)]
    assert not result["accepted"]


def test_qwen_input_and_raw_observations_remain_auditable(tmp_path, monkeypatch):
    from stemlab.analysis.evidence.adapters import run_qwen

    calls = []
    observed = SimpleNamespace(text="Self", start_time=.2, end_time=.4)

    def align(**kwargs):
        calls.append(kwargs)
        return [SimpleNamespace(items=[observed])]

    monkeypatch.setitem(sys.modules, "torch", SimpleNamespace(float32="float32"))
    monkeypatch.setitem(sys.modules, "qwen_asr", SimpleNamespace(
        Qwen3ForcedAligner=SimpleNamespace(from_pretrained=lambda *a, **kw: SimpleNamespace(align=align))))
    run_qwen({"source": "synthetic.wav", "canonical_text": "Self-medicate gently…",
              "device": "cpu", "model_path": "local-model"}, tmp_path)
    payload = json.loads((tmp_path / "alignment.json").read_text(encoding="utf-8"))
    assert calls[0]["text"] == "Self medicate gently"
    assert payload["canonical_text"] == "Self-medicate gently…"
    assert payload["items"] == [{"text": "Self", "start": .2, "end": .4,
                                 "review_reasons": ["qwen_timestamp_repair_audit_unavailable"]}]
    assert payload["timestamp_provenance"]["status"] == "unavailable"
