"""Deterministic clock, token/phone identity and offline/size gates; no model downloads."""
import json
from pathlib import Path
import subprocess
import sys
from types import SimpleNamespace

import numpy as np
import pytest

from stemlab.analysis.evidence import EVIDENCE_MODELS, EvidenceConfig
from stemlab.analysis.evidence.alignment_models import (
    _input, _items, _write, canonical_words, parakeet_targets, run_sofa, sofa_phonemes,
)
from stemlab.lyric_ctc import ctc_spans


class Tokenizer:
    unk_token_id = 99

    def __init__(self, ids, offsets, pieces=None):
        self.ids, self.offsets = ids, offsets
        self.pieces = pieces or {1: "▁go", 2: "go", 3: "▁"}

    def __call__(self, text, **kwargs):
        assert kwargs == {"add_special_tokens": False, "return_offsets_mapping": True}
        return {"input_ids": self.ids, "offset_mapping": self.offsets}

    def convert_ids_to_tokens(self, index):
        return self.pieces[index]


def emissions(path, classes):
    result = np.full((len(path), classes), -12.)
    result[np.arange(len(path)), path] = 0.
    return result - np.log(np.exp(result).sum(-1, keepdims=True))


def test_registry_preserves_explicit_text_and_research_policy():
    assert EVIDENCE_MODELS["parakeet_ctc"].commercial_safe
    assert not EVIDENCE_MODELS["sofa_synthgt"].commercial_safe
    for model in ["parakeet_ctc", "sofa_synthgt"]:
        assert EVIDENCE_MODELS[model].requires_text
        assert EVIDENCE_MODELS[model].target == "vocals"
        assert model not in EvidenceConfig().models


def test_canonical_occurrences_keep_repeats_contractions_and_physical_lines():
    words = canonical_words("Go, go!\n\nDon’t stop.")
    assert [(w["line"], w["word_index"], w["text"]) for w in words] == [
        (1, 0, "Go"), (1, 1, "go"), (3, 2, "Don’t"), (3, 3, "stop")]
    assert words[2]["normalised"] == "don't"


def test_parakeet_repeated_tokens_need_their_own_blank_and_keep_source_clock(tmp_path):
    words = canonical_words("Go go")
    text, ids, owners = parakeet_targets(Tokenizer([1, 1], [(0, 2), (3, 5)]), words)
    spans = ctc_spans(emissions([0, 1, 1, 0, 1, 0], 2), ids, gain_cap=None)
    assert text == "go go" and owners == [0, 1] and spans == [(1, 3), (4, 5)]
    clock = {"source_sample_rate": 44100, "source_frames": 44100, "source_duration": 1.}
    rows = _items(words, [(a*.08, b*.08) for a, b in spans], clock, [.7, .8],
                  review_reasons=("ctc_token_occupancy_not_phonetic_duration",))
    assert [(r["start_frame"], r["end_frame"]) for r in rows] == [(3528, 10584), (14112, 17640)]
    _write(tmp_path, {"model": "parakeet_ctc", "canonical_text": "Go go"}, clock, rows)
    saved = json.loads((tmp_path/"alignment.json").read_text())
    assert saved["family"] == "parakeet_ctc" and saved["status"] == "candidate"
    assert saved["items"][1]["word_index"] == 1 and saved["listening_qa"] == "pending"
    assert all(row["review_reasons"] == ["ctc_token_occupancy_not_phonetic_duration"]
               for row in saved["items"])


def test_delimiter_token_is_not_part_of_either_word_boundary():
    words = canonical_words("go go")
    _, ids, owners = parakeet_targets(Tokenizer([1, 3, 2], [(0, 2), (2, 3), (3, 5)]), words)
    assert ids == [1, 3, 2] and owners == [0, None, 1]


@pytest.mark.parametrize("ids,offsets,match", [
    ([99], [(0, 2)], "unknown"),
    ([1], [(0, 5)], "exactly one"),
    ([1], [(0, 2)], "omitted"),
    ([1, 2], [(0, 0), (3, 5)], "offsets"),
])
def test_tokenizer_cannot_hide_unknowns_drop_words_or_split_an_acoustic_unit(ids, offsets, match):
    with pytest.raises(ValueError, match=match):
        parakeet_targets(Tokenizer(ids, offsets), canonical_words("go go"))


def test_sofa_phonemes_retain_occurrence_mapping_and_dictionary_choice():
    words = canonical_words("Go go")
    lexicon = {"go": [["G", "OW1"], ["G", "AH0"]]}
    vocab = {"SP": 0, "g": 1, "ow": 2}
    phones, owners, pronunciation = sofa_phonemes(words, lexicon, vocab)
    assert phones == ["SP", "g", "ow", "SP", "g", "ow", "SP"]
    assert owners == [-1, 0, 0, -1, 1, 1, -1]
    assert [row["word_index"] for row in pronunciation] == [0, 1]
    assert all(row["origin"] == "cmudict_first_pronunciation" for row in pronunciation)


def test_sofa_unknown_word_is_explicit_and_override_is_preserved():
    words = canonical_words("Qxz")
    with pytest.raises(ValueError, match="occurrence 0: Qxz"):
        sofa_phonemes(words, {}, {"SP": 0, "g": 1})
    phones, owners, rows = sofa_phonemes(words, {}, {"SP": 0, "g": 1}, {"qxz": ["g"]})
    assert phones == ["SP", "g", "SP"] and owners == [-1, 0, -1]
    assert rows[0]["origin"] == "explicit_override"


@pytest.mark.parametrize("pronunciation", [[], ["SP"], ["UNKNOWN"], "g"])
def test_sofa_does_not_substitute_silence_or_invalid_labels_for_words(pronunciation):
    with pytest.raises(ValueError, match="pronunciation"):
        sofa_phonemes(canonical_words("Qxz"), {}, {"SP": 0, "g": 1}, {"qxz": pronunciation})


def test_padding_clip_is_labelled_and_overlapping_or_missing_words_are_rejected():
    words = canonical_words("go")
    clock = {"source_sample_rate": 1000, "source_frames": 1000, "source_duration": 1.}
    result = _items(words, [(.2, 1.001)], clock)
    assert result[0]["end_frame"] == 1000
    assert result[0]["review_reasons"] == ["model_padding_clipped", "touches_input_edge"]
    with pytest.raises(ValueError, match="every canonical"):
        _items(words, [], clock)
    with pytest.raises(ValueError, match="overlapping"):
        _items(canonical_words("go go"), [(.1, .4), (.3, .5)], clock)
    with pytest.raises(ValueError, match="Invalid model"):
        _items(words, [(float("nan"), 1.)], clock)


def test_bounded_source_and_language_fail_before_heavy_runtime_import(monkeypatch):
    import soundfile
    monkeypatch.setattr(soundfile, "info", lambda _: SimpleNamespace(frames=310, duration=31.))
    request = {"model": "sofa_synthgt", "source": "unused.wav", "canonical_text": "go"}
    with pytest.raises(ValueError, match="at most 30"):
        _input(request, 44100, 30)
    with pytest.raises(ValueError, match="English"):
        _input(dict(request, language="French"), 44100, 30)


def test_sofa_never_downloads_or_executes_a_missing_source_bundle(tmp_path):
    with pytest.raises(ValueError, match="TRUSTED_BUNDLE"):
        run_sofa({"model": "sofa_synthgt", "model_path": str(tmp_path),
                  "allow_downloads": True}, tmp_path)


def test_ctc_expanded_limits_do_not_weaken_legacy_defaults():
    scores = emissions([0]*300 + [1] + [0]*600, 2)
    with pytest.raises(ValueError):
        ctc_spans(scores, [1])
    assert ctc_spans(scores, [1], max_frames=1000, gain_cap=None) == [(300, 301)]
    with pytest.raises(ValueError):
        ctc_spans(scores, [1], max_frames=1000, max_cells=10)


@pytest.mark.parametrize("options", [
    {"max_frames": 0}, {"max_tokens": True}, {"max_cells": -1},
    {"gain_cap": float("nan")}, {"gain_cap": True}, {"gain_cap": "bad"},
])
def test_ctc_resource_limits_are_checked(options):
    with pytest.raises(ValueError, match="limits"):
        ctc_spans(emissions([0, 1, 0], 2), [1], **options)


def test_alignment_helpers_do_not_eagerly_import_model_frameworks():
    source = Path(__file__).resolve().parents[1]/"src"
    code = ("import sys; sys.path.insert(0,sys.argv[1]); "
            "import stemlab.analysis.evidence.alignment_models; "
            "assert not any(m in sys.modules for m in ('torch','lightning','transformers'))")
    subprocess.run([sys.executable, "-I", "-c", code, str(source)], check=True, timeout=30)


def test_evidence_worker_log_handles_upstream_unicode_on_windows(tmp_path,monkeypatch):
    from stemlab.analysis.evidence import runner

    captured = {}
    def start(command, **kwargs):
        captured["command"] = command
        (tmp_path/"backend.json").write_text('{"files": []}',encoding="utf-8")
        return SimpleNamespace(returncode=0,poll=lambda:0)
    monkeypatch.setattr(runner.subprocess,"Popen",start)
    runner._invoke({"model":"parakeet_ctc"},tmp_path,EvidenceConfig(models=("parakeet_ctc",)))
    command = captured["command"]
    assert command[1:4] == ["-I","-X","utf8"]
