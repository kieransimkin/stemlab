"""Replay saved native analyses; no inference or model download."""

import argparse
import json
from pathlib import Path

from stemlab.lyric_fusion import write_fusion_report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path, help="New draft file")
    args = parser.parse_args()
    root = Path(__file__).resolve().parent
    draft = write_fusion_report(
        [
            root / (model + ".json")
            for model in ("wav2vec2_base_960h", "hubert_large_960h", "wav2vec2_large_lv60k_960h")
        ],
        root.parent / "known-text-aligners/synthetic-speech.wav",
        (root / "lyrics.txt").read_text(encoding="utf-8"),
        args.output,
        part="synthetic_speech",
    )
    expected = json.loads((root / "fused.json").read_text(encoding="utf-8"))
    assert [(w["start"], w["end"]) for w in draft["words"]] == [
        (w["start"], w["end"]) for w in expected["words"]
    ]
    print(f"Replayed {draft['matched_words']} words; listening pending")


if __name__ == "__main__":
    main()
