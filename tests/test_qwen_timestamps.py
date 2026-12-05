"""Synthetic upstream-repair fixtures; no artist media or model downloads."""
from types import SimpleNamespace

import numpy as np
import pytest

from stemlab.analysis.evidence.qwen_timestamps import TimestampRepairAudit, annotate_timestamp_repairs
from stemlab.lyric_boundaries import BoundaryObservation, select_boundaries
from stemlab.word_alignment import reconcile


def test_repaired_edge_keeps_raw_prediction_and_cannot_corroborate():
    # Represents one backward prediction repaired by upstream postprocessing.
    processor = SimpleNamespace(fix_timestamp=lambda _: [200, 800, 800, 1100])
    original = processor.fix_timestamp
    with TimestampRepairAudit(processor) as audit:
        fixed = processor.fix_timestamp(np.array([200, 800, 500, 1100]))
    assert processor.fix_timestamp is original
    assert fixed == [200, 800, 800, 1100]
    rows = [{"text": "one", "start": .2, "end": .8}, {"text": "two", "start": .8, "end": 1.1}]
    report = annotate_timestamp_repairs(rows, audit)
    assert report["status"] == "audited" and report["repaired_edges"] == 1
    assert rows[1]["raw_start"] == .5 and rows[1]["start"] == .8
    assert rows[0]["review_reasons"] == []
    result = reconcile("one two", rows, 2)
    assert result["words"][1]["review_reasons"] == ["qwen_upstream_timestamp_repair"]
    flagged = tuple(result["words"][1]["review_reasons"])
    selected = select_boundaries([(
        [BoundaryObservation("ctc", "ctc", 800, .8), BoundaryObservation("qwen", "qwen", 800, .8, flagged)],
        [BoundaryObservation("ctc", "ctc", 1100, .8), BoundaryObservation("qwen", "qwen", 1100, .8, flagged)],
    )], sample_rate=1000, num_frames=2000)
    assert "qwen" not in selected[0]["onset"]["corroborating_families"]


def test_processor_restored_after_alignment_failure():
    processor = SimpleNamespace(fix_timestamp=lambda _: [1, 2])
    original = processor.fix_timestamp
    with pytest.raises(RuntimeError, match="inference failed"):
        with TimestampRepairAudit(processor):
            raise RuntimeError("inference failed")
    assert processor.fix_timestamp is original


def test_missing_audit_point_is_explicit_and_not_a_clean_result():
    with TimestampRepairAudit(None) as audit:
        pass
    rows = [{"text": "one", "start": .2, "end": .8}]
    assert annotate_timestamp_repairs(rows, audit)["status"] == "unavailable"
    assert rows[0]["review_reasons"] == ["qwen_timestamp_repair_audit_unavailable"]


def test_native_adapter_serializes_the_audited_repair(tmp_path, monkeypatch):
    import json
    import sys
    from stemlab.analysis.evidence.adapters import run_qwen

    processor = SimpleNamespace(fix_timestamp=lambda _: [200, 800, 800, 1100])

    def align(**kwargs):
        values = processor.fix_timestamp(np.array([200, 800, 500, 1100]))
        items = [SimpleNamespace(text=word, start_time=values[2 * i] / 1000,
                                 end_time=values[2 * i + 1] / 1000)
                 for i, word in enumerate(("one", "two"))]
        return [SimpleNamespace(items=items)]

    aligner = SimpleNamespace(align=align, aligner_processor=processor)
    monkeypatch.setitem(sys.modules, "torch", SimpleNamespace(float32="float32"))
    monkeypatch.setitem(sys.modules, "qwen_asr", SimpleNamespace(
        Qwen3ForcedAligner=SimpleNamespace(from_pretrained=lambda *a, **kw: aligner)))
    result = run_qwen({"source": "synthetic.wav", "canonical_text": "one two", "device": "cpu"}, tmp_path)
    saved = json.loads((tmp_path / "alignment.json").read_text())
    assert result["timestamp_audit"] == "audited"
    assert saved["timestamp_provenance"]["raw_milliseconds"] == [200, 800, 500, 1100]
    assert saved["items"][1]["start"] == .8 and saved["items"][1]["raw_start"] == .5
    assert saved["items"][1]["review_reasons"] == ["qwen_upstream_timestamp_repair"]


@pytest.mark.parametrize("mode", ["no_call", "two_calls", "wrong_inventory", "changed_return", "nonfinite"])
def test_unknown_repair_mapping_fails_visibly(mode):
    processor = SimpleNamespace(fix_timestamp=lambda _: [200, 800])
    rows = [{"text": "one", "start": .2, "end": .8}]
    with pytest.raises(ValueError, match="Qwen"):
        with TimestampRepairAudit(processor) as audit:
            if mode != "no_call":
                processor.fix_timestamp(np.array([200, float("nan") if mode == "nonfinite" else 800]))
            if mode == "two_calls":
                processor.fix_timestamp(np.array([200, 800]))
        if mode == "wrong_inventory":
            rows.append(dict(rows[0]))
        if mode == "changed_return":
            rows[0]["end"] = 1.2
        annotate_timestamp_repairs(rows, audit)


def test_invalid_supplied_review_flags_are_not_silently_discarded():
    with pytest.raises(ValueError, match="review reasons"):
        reconcile("one", [{"word": "one", "start": .2, "end": .8, "review_reasons": "repaired"}], 1)
