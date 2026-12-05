import json

import pytest

from stemlab.lyric_lrc import build_lrc
from stemlab.lyric_quality import assess_lines
from stemlab.lyric_batch import candidate_lines
from stemlab.lyric_word_quality import assess_word_timing, write_word_quality_report
from stemlab.word_alignment import reconcile


def test_high_line_coverage_does_not_approve_missing_word_highlights():
    text = "one two three four five six seven eight nine ten eleven twelve"
    observed = [dict(word=w, start=i, end=i + .2) for i, w in enumerate(text.split()) if w != "seven"]
    result = reconcile(text, observed, 20)
    assert result["threshold_pass"]
    assert result["word_quality"]["missing_words"] == 1
    assert not result["word_quality"]["highlight_export_eligible"]
    _, line_report = build_lrc(result, title="Synthetic", artist="Test")
    assert line_report["canonical_text_parity"]
    assert not line_report["word_quality"]["word_timing_complete"]


def test_merged_recognition_does_not_invent_two_word_intervals():
    result = reconcile("the star lights glow", [
        dict(word="the", start=1, end=1.2), dict(word="starlights", start=1.2, end=2),
        dict(word="glow", start=2, end=3),
    ], 4)
    assert len(result["words"]) == 4
    assert result["word_quality"]["missing_words"] == 2
    assert not result["word_quality"]["highlight_export_eligible"]


def test_truncated_or_reordered_inventory_cannot_pass():
    result = reconcile("one two", [dict(word="one", start=1, end=1.2), dict(word="two", start=1.2, end=1.6)], 3)
    for words in (result["words"][:1], list(reversed(result["words"]))):
        report = assess_word_timing({**result, "words": words})
        assert not report["canonical_order_matches"]
        assert not report["highlight_export_eligible"]


@pytest.mark.parametrize("start,end", [(1, 1), (1, 1.001), (float("nan"), 2), (False, 1)])
def test_invalid_or_frame_invisible_word_is_held(start, end):
    report = assess_word_timing({"canonical_text": "one", "duration": 3,
                                 "words": [dict(line=1, word="one", start=start, end=end)]})
    assert not report["highlight_export_eligible"]


def test_complete_word_track_keeps_original_times_and_pending_review():
    result = reconcile("One\n\nTwo", [dict(word="One", start=.101, end=.403),
                                         dict(word="Two", start=1.22, end=1.91)], 3)
    report = assess_word_timing(result)
    assert report["highlight_export_eligible"]
    assert report["timed_words"] == 2
    assert result["words"][0]["start"] == .101
    assert report["listening_qa"] == "pending" and not report["accepted"]


def test_report_retains_missing_rows_and_refuses_overwrite(tmp_path):
    result = reconcile("one two", [dict(word="one", start=1, end=1.2)], 3)
    source, output = tmp_path / "words.json", tmp_path / "quality.json"
    source.write_text(json.dumps(result), encoding="utf-8")
    report = write_word_quality_report(source, output)
    assert report["issues"][-1]["word"] == "two"
    with pytest.raises(ValueError, match="already exists"):
        write_word_quality_report(source, output)


@pytest.mark.parametrize("invalid_index", [0, 1, 2])
def test_asr_line_paths_retain_invalid_word_failures(invalid_index):
    observed = [dict(word=w, start=1 + i * .3, end=1.2 + i * .3)
                for i, w in enumerate(("one", "two", "three"))]
    observed[invalid_index]["end"] = observed[invalid_index]["start"]
    result = reconcile("one two three", observed, 5)
    assert not assess_lines(candidate_lines(result), 5)["export_eligible"]
    with pytest.raises(ValueError, match="first-word anchor|Line-level"):
        build_lrc(result, title="Synthetic", artist="Test")


def test_asr_line_paths_do_not_hide_overlapping_word_intervals():
    result = reconcile("one two", [dict(word="one", start=1, end=1.5),
                                       dict(word="two", start=1.3, end=1.8)], 3)
    assert not assess_lines(candidate_lines(result), 3)["export_eligible"]
    assert not result["word_quality"]["highlight_export_eligible"]
    with pytest.raises(ValueError, match="Line-level"):
        build_lrc(result, title="Synthetic", artist="Test")
