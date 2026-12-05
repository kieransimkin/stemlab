"""Check complete canonical-word coverage before using a karaoke track."""

from __future__ import annotations

import hashlib
import json
import math
from pathlib import Path

from .word_alignment import TOKEN, normal


def assess_word_timing(alignment: dict, *, frame_rate: float = 60) -> dict:
    """Keep missing/invalid words visible; never manufacture a word boundary.

    A line LRC can preserve all its text with only some acoustic word anchors.
    That does not make its separate word track complete. Frame checks describe
    whether an interval survives the requested nearest-frame presentation;
    they do not establish acoustic accuracy or artist approval.
    """
    duration = alignment["duration"]
    if type(duration) not in (int, float) or not math.isfinite(duration) or duration <= 0:
        raise ValueError("A finite positive recording duration is required")
    if type(frame_rate) not in (int, float) or not math.isfinite(frame_rate) or not 0 < frame_rate <= 1000:
        raise ValueError("Presentation frame rate must be finite and between zero and 1000")
    text, rows = alignment["canonical_text"], alignment["words"]
    if not isinstance(text, str) or not isinstance(rows, list):
        raise ValueError("Canonical text and the complete word inventory are required")
    expected = [(line, token) for line, value in enumerate(text.splitlines(), 1)
                for token in TOKEN.findall(value)]
    if not expected:
        raise ValueError("There are no canonical words to check")
    actual = []
    for row in rows:
        if not isinstance(row, dict) or type(row.get("line")) is not int or not isinstance(row.get("word"), str):
            raise ValueError("Each word requires its physical canonical line and spelling")
        actual.append((row["line"], normal(row["word"])))
    inventory_matches = actual == [(line, normal(token)) for line, token in expected]
    issues = []
    if not inventory_matches:
        issues.append({"reason": "canonical_word_inventory_mismatch", "expected_words": len(expected),
                       "supplied_words": len(rows)})
    timed = 0
    missing = 0
    invalid = 0
    invisible = 0
    unordered = 0
    previous_ends = {}
    for index, row in enumerate(rows):
        start, end = row.get("start"), row.get("end")
        reasons = []
        if start is None or end is None:
            missing += 1
            reasons.append("missing_word_boundary")
        elif (
            type(start) not in (int, float) or type(end) not in (int, float)
            or not math.isfinite(start) or not math.isfinite(end)
            or not 0 <= start < end <= duration
        ):
            invalid += 1
            reasons.append("invalid_or_zero_duration_word")
        else:
            timed += 1
            previous = previous_ends.get(row["line"])
            if previous is not None and start < previous:
                unordered += 1
                reasons.append("overlapping_or_backward_words_in_line")
            previous_ends[row["line"]] = max(previous or 0, end)
            first, stop = math.floor(start * frame_rate + .5), math.floor(end * frame_rate + .5)
            if stop <= first:
                invisible += 1
                reasons.append("word_has_no_presentation_frame")
        if reasons:
            issues.append({"index": index, "line": row["line"], "word": row["word"], "reasons": reasons})
    complete = inventory_matches and not missing and not invalid
    return {
        "schema": "stemlab.lyric-word-quality.v1", "canonical_words": len(expected),
        "supplied_words": len(rows), "timed_words": timed, "missing_words": missing,
        "invalid_words": invalid, "words_without_presentation_frame": invisible,
        "canonical_order_matches": inventory_matches, "word_timing_complete": complete,
        "overlapping_or_backward_words": unordered,
        "highlight_export_eligible": complete and not invisible and not unordered, "frame_rate": frame_rate,
        "duration_seconds": duration, "issues": issues, "listening_qa": "pending", "accepted": False,
        "policy": "Every canonical word needs its own positive observed interval and a presentation frame. "
                  "A line export or whole-song match ratio cannot establish complete word highlighting. "
                  "Passing this check does not establish acoustic accuracy or listening approval.",
    }


def write_word_quality_report(alignment: Path, output: Path, *, frame_rate: float = 60) -> dict:
    if output.exists() or output.is_symlink():
        raise ValueError("Output already exists; choose a new evidence file")
    if alignment.stat().st_size > 64 * 1024 * 1024:
        raise ValueError("Word timing inputs are limited to 64 MiB")
    raw = alignment.read_bytes()
    document = json.loads(raw.decode("utf-8-sig"))
    result = assess_word_timing(document, frame_rate=frame_rate)
    result["provenance"] = {"alignment": str(alignment.resolve()),
                            "alignment_sha256": hashlib.sha256(raw).hexdigest(),
                            "source": document.get("provenance")}
    with output.open("x", encoding="utf-8") as stream:
        json.dump(result, stream, indent=2, ensure_ascii=False, allow_nan=False)
        stream.write("\n")
    return result
