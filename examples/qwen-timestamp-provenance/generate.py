"""Reproduce audit metadata using a synthetic processor fixture, without weights."""
import json
from pathlib import Path
from types import SimpleNamespace

import numpy as np

from stemlab.analysis.evidence.qwen_timestamps import TimestampRepairAudit, annotate_timestamp_repairs

root = Path(__file__).resolve().parent
processor = SimpleNamespace(fix_timestamp=lambda _: [200, 800, 800, 1100])
with TimestampRepairAudit(processor) as audit:
    processor.fix_timestamp(np.array([200, 800, 500, 1100]))
rows = [{"text": "one", "start": .2, "end": .8}, {"text": "two", "start": .8, "end": 1.1}]
report = {"fixture": "Synthetic repair, not Qwen inference", "items": rows,
          "timestamp_provenance": annotate_timestamp_repairs(rows, audit)}
(root / "audit.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
picture = '''<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="330" viewBox="0 0 1000 330" role="img" aria-labelledby="title desc">
<title id="title">Qwen timestamp repair provenance: synthetic fixture</title>
<desc id="desc">A raw second-word start of 0.5 seconds is repaired to 0.8 seconds. The returned word span stays unchanged and its repair is flagged.</desc>
<rect width="1000" height="330" fill="#101923"/>
<g fill="#f4f7fb" font-family="sans-serif"><text x="40" y="42" font-size="25">See the repair without changing the returned timing</text>
<text x="40" y="73" font-size="15" fill="#b5c6d6">Synthetic processor fixture · no model inference · no artist recording</text>
<text x="40" y="136" font-size="19">Raw prediction</text><text x="40" y="202" font-size="19">Returned start</text>
<path d="M260 240H930" stroke="#698298"/>
<g font-size="15" fill="#b5c6d6"><text x="260" y="265">0.0 s</text><text x="510" y="265">0.5 s</text><text x="760" y="265">1.0 s</text></g>
<path d="M510 104V151" stroke="#eebc5d" stroke-width="6"/><path d="M660 171V218" stroke="#7dcfc0" stroke-width="6"/>
<text x="528" y="130" font-size="20">two: 0.5 s</text><text x="678" y="197" font-size="20">two: 0.8 s</text>
<text x="40" y="305" font-size="17" fill="#eebc5d">Retained flag: qwen_upstream_timestamp_repair · interpolation is not acoustic corroboration</text></g></svg>'''
target = root.parent.parent / "docs/screenshots/qwen-timestamp-repair.svg"
target.write_text(picture + "\n", encoding="utf-8")
