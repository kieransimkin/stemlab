"""Retain Qwen's timestamp predictions before its upstream repair step."""
from __future__ import annotations

import math


class TimestampRepairAudit:
    """Observe one processor instance without changing its timestamp policy."""

    def __init__(self, processor):
        self.processor = processor
        self.original = getattr(processor, "fix_timestamp", None)
        self.available = callable(self.original)
        self.captures = []

    def __enter__(self):
        if self.available:
            def capture(values):
                raw = [float(value) for value in values.tolist()]
                repaired = self.original(values)
                fixed = [float(value) for value in repaired]
                if len(raw) != len(fixed) or not all(math.isfinite(v) for v in raw + fixed):
                    raise ValueError("Invalid Qwen timestamp repair output")
                self.captures.append({"raw_milliseconds": raw, "repaired_milliseconds": fixed})
                return repaired

            self.processor.fix_timestamp = capture
        return self

    def __exit__(self, *_):
        if self.available:
            self.processor.fix_timestamp = self.original


def annotate_timestamp_repairs(rows: list[dict], audit: TimestampRepairAudit) -> dict:
    """Annotate returned rows; never replace a raw or repaired timestamp."""
    if not audit.available:
        for row in rows:
            row["review_reasons"] = ["qwen_timestamp_repair_audit_unavailable"]
        return {"schema": "stemlab.qwen-timestamp-provenance.v1", "status": "unavailable",
                "reason": "Upstream processor exposes no fix_timestamp audit point"}
    if len(audit.captures) != 1:
        raise ValueError("Expected exactly one Qwen timestamp repair call for one audio input")
    capture = audit.captures[0]
    raw, fixed = capture["raw_milliseconds"], capture["repaired_milliseconds"]
    if len(raw) != 2 * len(rows):
        raise ValueError("Qwen timestamp predictions do not match the returned word inventory")
    repaired_edges = 0
    for index, row in enumerate(rows):
        changed = [edge for offset, edge in enumerate(("start", "end"))
                   if raw[2 * index + offset] != fixed[2 * index + offset]]
        expected = [round(value / 1000, 3) for value in fixed[2 * index:2 * index + 2]]
        if [row["start"], row["end"]] != expected:
            raise ValueError("Qwen returned timestamps differ from the audited repair output")
        row.update(raw_start=raw[2 * index] / 1000, raw_end=raw[2 * index + 1] / 1000,
                   repaired_edges=changed,
                   review_reasons=["qwen_upstream_timestamp_repair"] if changed else [])
        repaired_edges += len(changed)
    return {"schema": "stemlab.qwen-timestamp-provenance.v1", "status": "audited",
            **capture, "repaired_edges": repaired_edges,
            "repaired_words": sum(bool(row["repaired_edges"]) for row in rows),
            "policy": "Upstream postprocessing is retained unchanged. Repaired edges can include interpolation; "
                      "they are flagged estimates, not independent acoustic observations or listening approval."}
