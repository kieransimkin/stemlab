import json

import numpy as np
import pytest
import soundfile as sf
from typer.testing import CliRunner

from stemlab.cli import app
from stemlab.lyric_fusion import write_fusion_report
from stemlab.lyric_models import CTC_MODELS, model_catalogue
from stemlab.util import sha256_file


def setup(tmp_path, text="Go\n\nAgain"):
    master = tmp_path / "master.wav"
    sf.write(master, np.zeros(32000), 16000)
    document = dict(
        schema="stemlab.lyric-boundary-request.v1",
        source_sha256=sha256_file(master),
        sample_rate=16000,
        num_frames=32000,
        canonical_text=text,
    )
    return master, document


def save(tmp_path, name, data):
    path = tmp_path / name
    path.write_text(json.dumps(data), encoding="utf-8")
    return path


def edge(source, family, frame, flags=()):
    return dict(source=source, family=family, frame=frame, strength=0.7, review_reasons=list(flags))


def test_native_fusion_deduplicates_runs_keeps_missing_words_and_never_selects_repairs(tmp_path):
    master, request = setup(tmp_path)
    request["words"] = [
        dict(
            line=1,
            word="Go",
            onset=[
                edge("bad", "qwen", 1000, ["qwen_upstream_timestamp_repair"]),
                edge("asr", "whisper", 5000),
            ],
            release=[edge("asr", "whisper", 9000)],
        ),
        dict(line=3, word="Again", onset=[], release=[]),
    ]
    file = save(tmp_path, "observations.json", request)
    original = file.read_bytes()
    out = tmp_path / "combined.json"
    result = write_fusion_report([file, file], master, request["canonical_text"], out, part="lead")
    assert result["words"][0]["onset"]["frame"] == 5000
    assert result["words"][1]["onset"] is None
    assert result["fusion"]["excluded_observations"][0]["frame"] == 1000
    assert result["fusion"]["skipped_inputs"][0]["reason"] == "identical_saved_artifact"
    assert result["fusion"]["vocal_part"] == "lead" and not result["accepted"]
    assert file.read_bytes() == original
    assert result["listening_qa"] == "pending"


def test_native_ctc_import_preserves_physical_lines_and_groups_checkpoint_variants(tmp_path):
    master, _ = setup(tmp_path, "Go\n\nGo")
    root = dict(
        schema="stemlab.lyric-ctc.v1",
        canonical_text="Go\nGo",
        source=dict(sha256=sha256_file(master), sample_rate=16000, num_frames=32000),
        lines=[
            dict(
                canonical_line=i + 1,
                text="Go",
                status="candidate",
                words=[
                    dict(word="Go", start=0.2 + i, end=0.5 + i, letter_score=0.7, review_reasons=[])
                ],
            )
            for i in range(2)
        ],
    )
    first = save(
        tmp_path,
        "base.json",
        dict(
            root,
            model=dict(
                name="WAV2VEC2_ASR_BASE_960H",
                checkpoint_sha256=CTC_MODELS["wav2vec2_base_960h"].sha256,
            ),
        ),
    )
    second = save(
        tmp_path,
        "large.json",
        dict(
            root,
            model=dict(
                name="WAV2VEC2_ASR_LARGE_LV60K_960H",
                checkpoint_sha256=CTC_MODELS["wav2vec2_large_lv60k_960h"].sha256,
            ),
        ),
    )
    result = write_fusion_report([first, second], master, "Go\n\nGo", tmp_path / "result.json")
    assert [r["line"] for r in result["words"]] == [1, 3]
    assert result["fusion"]["model_families"] == ["wav2vec2_ctc"]
    assert all(not r["onset"]["corroborating_families"] for r in result["words"])


def test_clock_mismatch_and_false_whisper_provenance_fail_without_output(tmp_path):
    master, request = setup(tmp_path)
    request["source_sha256"] = "0" * 64
    request["words"] = []
    file = save(tmp_path, "wrong.json", request)
    out = tmp_path / "result.json"
    with pytest.raises(ValueError, match="exact master"):
        write_fusion_report([file], master, "Go\n\nAgain", out)
    assert not out.exists()
    file = save(
        tmp_path,
        "claimed-whisper.json",
        dict(
            schema="stemlab.canonical-word-reconciliation.v1",
            canonical_text="Go",
            provenance=dict(master_sha256=sha256_file(master)),
            words=[],
        ),
    )
    with pytest.raises(ValueError, match="Whisper reconciliation"):
        write_fusion_report(["whisper=" + str(file)], master, "Go", out)
    assert not out.exists()


def test_native_ctc_negative_line_index_cannot_select_another_repeated_occurrence(tmp_path):
    master, _ = setup(tmp_path, "Go\n\nGo")
    file = save(
        tmp_path,
        "bad-line.json",
        dict(
            schema="stemlab.lyric-ctc.v1",
            canonical_text="Go\nGo",
            source=dict(sha256=sha256_file(master), sample_rate=16000, num_frames=32000),
            model=dict(
                name="HUBERT_ASR_LARGE", checkpoint_sha256=CTC_MODELS["hubert_large_960h"].sha256
            ),
            lines=[
                dict(
                    canonical_line=0,
                    text="Go",
                    status="candidate",
                    words=[dict(word="Go", start=0.2, end=0.5, review_reasons=[])],
                )
            ],
        ),
    )
    with pytest.raises(ValueError, match="canonical CTC line"):
        write_fusion_report([file], master, "Go\n\nGo", tmp_path / "out.json")


def test_fusion_cli_and_model_catalogue_are_native_and_do_not_download(tmp_path):
    master, request = setup(tmp_path, "Go")
    request["words"] = [
        dict(
            line=1,
            word="Go",
            onset=[edge("first", "whisper", 1000)],
            release=[edge("first", "whisper", 5000)],
        )
    ]
    file = save(tmp_path, "run.json", request)
    lyrics = tmp_path / "lyrics.txt"
    lyrics.write_text("Go", encoding="utf-8")
    out = tmp_path / "fused.json"
    cli = CliRunner()
    run = cli.invoke(
        app,
        [
            "lyric-fuse",
            "--master",
            str(master),
            "--lyrics",
            str(lyrics),
            "--analysis",
            str(file),
            "-o",
            str(out),
        ],
    )
    assert run.exit_code == 0, run.output
    assert json.loads(out.read_text(encoding="utf-8"))["words"][0]["onset"]["frame"] == 1000
    assert len(model_catalogue()) == 3
    assert CTC_MODELS["wav2vec2_base_960h"].family == CTC_MODELS["wav2vec2_large_lv60k_960h"].family
    assert CTC_MODELS["hubert_large_960h"].family != "wav2vec2_ctc"
    assert cli.invoke(app, ["lyric-models"]).exit_code == 0


def test_fused_candidate_uses_native_quality_and_lrc_without_filling_unknown_words(tmp_path):
    from stemlab.lyric_lrc import build_lrc

    master, request = setup(tmp_path, "Go\n\nAgain")
    request["words"] = [
        dict(
            line=line,
            word=word,
            onset=[edge("asr", "whisper", start)],
            release=[edge("asr", "whisper", stop)],
        )
        for line, word, start, stop in [(1, "Go", 1000, 5000), (3, "Again", 18000, 24000)]
    ]
    file = save(tmp_path, "native.json", request)
    result = write_fusion_report(
        [file], master, request["canonical_text"], tmp_path / "candidate.json"
    )
    assert result["threshold_pass"] and result["word_quality"]["highlight_export_eligible"]
    assert [r["start"] for r in result["words"]] == [1000 / 16000, 18000 / 16000]
    assert "[00:00." in build_lrc(result, title="Test", artist="Synthetic")[0]
    request["words"][0].update(onset=[], release=[])
    missing = save(tmp_path, "missing.json", request)
    result = write_fusion_report(
        [missing], master, request["canonical_text"], tmp_path / "missing-candidate.json"
    )
    assert result["words"][0]["start"] is None and result["words"][0]["match"] == "unmatched"
    with pytest.raises(ValueError):
        build_lrc(result, title="Test", artist="Synthetic")


@pytest.mark.parametrize("score", [False, -1, 1.01, float("nan"), float("inf")])
def test_native_scores_do_not_turn_invalid_values_into_confidence(tmp_path, score):
    from stemlab.lyric_fusion import _weight

    with pytest.raises(ValueError):
        _weight(score, 0.5, 0.9)
    assert _weight(0, 0.5, 0.9) == 0.05
    assert _weight(None, 0.5, 0.9) == 0.5


def test_native_optional_alignment_preserves_repair_flags_and_hashes_child_artifact(tmp_path):
    master, _ = setup(tmp_path, "Go")
    folder = tmp_path / "qwen"
    folder.mkdir()
    child = save(
        folder,
        "alignment.json",
        dict(
            model="qwen_forced_aligner",
            canonical_text="Go",
            timestamp_provenance={"status": "audited"},
            items=[
                dict(text="Go", start=0.2, end=0.5, repaired_edges=["start"], review_reasons=[])
            ],
        ),
    )
    report = save(
        tmp_path,
        "report.json",
        dict(
            schema="stemlab.evidence-models.v1",
            source_sha256=sha256_file(master),
            sample_rate=16000,
            frames=32000,
            analyses=[
                dict(
                    model="qwen_forced_aligner",
                    status="completed",
                    source_sha256=sha256_file(master),
                    files=["qwen/alignment.json"],
                )
            ],
        ),
    )
    result = write_fusion_report([report], master, "Go", tmp_path / "candidate.json")
    assert result["matched_words"] == 0
    assert len(result["fusion"]["excluded_observations"]) == 2
    assert result["fusion"]["inputs"][1]["sha256"] == sha256_file(child)


def test_same_source_labels_across_runs_are_namespaced_and_parts_cannot_mix(tmp_path):
    master, request = setup(tmp_path, "Go")
    request["words"] = [
        dict(
            line=1,
            word="Go",
            onset=[edge("same", "whisper", 1000)],
            release=[edge("same", "whisper", 5000)],
        )
    ]
    first = save(tmp_path, "first.json", request)
    request["words"][0]["onset"][0]["family"] = "hubert_ctc"
    request["words"][0]["release"][0]["family"] = "hubert_ctc"
    second = save(tmp_path, "second.json", request)
    result = write_fusion_report([first, second], master, "Go", tmp_path / "combined.json")
    assert len(result["fusion"]["model_families"]) == 2
    request["vocal_part"] = "backing"
    third = save(tmp_path, "backing.json", request)
    with pytest.raises(ValueError, match="vocal parts"):
        write_fusion_report([third], master, "Go", tmp_path / "invalid.json", part="lead")


def test_whisper_requires_unchanged_raw_speech_artifact_and_keeps_zero_weight(tmp_path):
    master, _ = setup(tmp_path, "Go")
    speech = save(tmp_path, "speech.json", dict(segments=[]))
    document = dict(
        schema="stemlab.canonical-word-reconciliation.v1",
        canonical_text="Go",
        provenance=dict(
            master_sha256=sha256_file(master),
            audio_sha256=sha256_file(master),
            master_offset_seconds=0,
            speech="speech.json",
            speech_sha256=sha256_file(speech),
        ),
        words=[dict(line=1, word="Go", start=0.2, end=0.5, probability=0, review_reasons=[])],
    )
    file = save(tmp_path, "whisper.json", document)
    result = write_fusion_report(
        ["whisper=" + str(file)], master, "Go", tmp_path / "candidate.json"
    )
    assert result["words"][0]["onset"]["strength"] == 0.05
    speech.write_text("{}", encoding="utf-8")
    with pytest.raises(ValueError, match="recorded hash"):
        write_fusion_report(["whisper=" + str(file)], master, "Go", tmp_path / "changed.json")


def test_checkpoint_hash_is_checked_before_heavy_model_import(tmp_path, monkeypatch):
    import sys
    from stemlab.lyric_ctc import load_model

    checkpoint = tmp_path / CTC_MODELS["hubert_large_960h"].checkpoint
    checkpoint.write_bytes(b"wrong checkpoint")
    monkeypatch.setitem(sys.modules, "torchaudio", None)
    with pytest.raises(ValueError, match="checksum-verified"):
        load_model(checkpoint, "cpu", "hubert_large_960h")


def test_complete_word_track_does_not_override_failed_line_span_gate(tmp_path):
    master = tmp_path / "long.wav"
    sf.write(master, np.zeros(320000), 16000)
    request = dict(
        schema="stemlab.lyric-boundary-request.v1",
        source_sha256=sha256_file(master),
        sample_rate=16000,
        num_frames=320000,
        canonical_text="Go again",
        words=[
            dict(
                line=1,
                word=word,
                onset=[edge("asr", "whisper", start)],
                release=[edge("asr", "whisper", end)],
            )
            for word, start, end in [("Go", 1600, 5000), ("again", 160000, 168000)]
        ],
    )
    file = save(tmp_path, "long-gap.json", request)
    result = write_fusion_report([file], master, "Go again", tmp_path / "candidate.json")
    assert result["word_quality"]["highlight_export_eligible"]
    assert not result["line_export"]["eligible"]
    assert "Line-level timing gates failed" in result["line_export"]["reason"]


def test_shipped_native_fusion_replays_exact_observed_frames_without_models(tmp_path):
    from pathlib import Path

    root = Path(__file__).resolve().parents[1] / "examples/lyric-fusion"
    expected = json.loads((root / "fused.json").read_text(encoding="utf-8"))
    result = write_fusion_report(
        [
            root / (name + ".json")
            for name in ("wav2vec2_base_960h", "hubert_large_960h", "wav2vec2_large_lv60k_960h")
        ],
        root.parent / "known-text-aligners/synthetic-speech.wav",
        (root / "lyrics.txt").read_text(encoding="utf-8"),
        tmp_path / "replayed.json",
        part="synthetic_speech",
    )
    assert [(r["start"], r["end"]) for r in result["words"]] == [
        (r["start"], r["end"]) for r in expected["words"]
    ]
    assert result["fusion"]["model_families"] == ["hubert_ctc", "wav2vec2_ctc"]
    assert result["line_export"]["eligible"] and not result["accepted"]
