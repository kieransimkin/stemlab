# Combine saved lyric analyses into a review candidate

![Measured word intervals from three native acoustic views and the selected draft](../examples/lyric-fusion/comparison.svg)

The chart shows actual native output on the repository's synthetic speech
recording. It is a comparison of estimates, with no annotated timing ground truth.
The [replayable example](../examples/lyric-fusion/README.md) needs no model download.
A static interval chart explains this operation; the existing
[word-audition demonstration](lyric-audition.md) shows listening review separately.

## Select local acoustic models

```powershell
stemlab lyric-models
stemlab lyric-ctc master.wav --lyrics lyrics.txt --windows windows.json `
  --model hubert_large_960h `
  --checkpoint models/torch/hub/checkpoints/hubert_fairseq_large_ll60k_asr_ls960.pth `
  -o hubert-new.json
```

`windows.json` is a JSON list of `[start_seconds, end_seconds]` pairs, exactly one
per nonblank canonical line, in occurrence order. Windows must have increasing
starts, lie inside the exact recording and be at most 18 seconds long. Use actual
observations to locate each occurrence. These are search bounds, not timings
created by dividing a song into equal pieces. Context defaults to 0.8 seconds on
each side and can be explicitly set between 0 and 3 seconds.

| Model ID | Native TorchAudio bundle | Independent family |
| --- | --- | --- |
| `wav2vec2_base_960h` | `WAV2VEC2_ASR_BASE_960H` | `wav2vec2_ctc` |
| `wav2vec2_large_lv60k_960h` | `WAV2VEC2_ASR_LARGE_LV60K_960H` | `wav2vec2_ctc` |
| `hubert_large_960h` | `HUBERT_ASR_LARGE` | `hubert_ctc` |

The command lists the exact filenames, full SHA-256 pins, MIT weight licences and
upstream URLs. Provision the selected weights separately in the owning project's
ignored `models/` directory. The aligner verifies the explicit local checkpoint
before importing the model. It never silently downloads a replacement. Both new
large checkpoints use the existing bounded CTC decoder and the same 16 kHz,
320-sample emission clock; they do not create another alignment engine.
Torch/TorchAudio and their runtime compatibility remain required for inference.

Upstream references: [HuBERT large](https://docs.pytorch.org/audio/stable/generated/torchaudio.pipelines.HUBERT_ASR_LARGE.html)
and [wav2vec2 large LV-60k](https://docs.pytorch.org/audio/2.8/generated/torchaudio.pipelines.WAV2VEC2_ASR_LARGE_LV60K_960H.html).
These are speech-trained English views, not singing-specific accuracy guarantees.
Forced grapheme occupancy does not establish the full release of a held vowel.

## Fuse native saved reports

```powershell
stemlab lyric-fuse --master master.wav --lyrics lyrics.txt --part lead `
  --analysis whisper=analysis/whisper-reconciled.json `
  --analysis analysis/evidence/report.json `
  --analysis analysis/base-ctc.json --analysis analysis/hubert-ctc.json `
  --analysis analysis/large-ctc.json -o fused-new.json
stemlab lyric-word-check fused-new.json --frame-rate 60 -o word-quality-new.json
stemlab lyric-display fused-new.json -o display-new.json
```

`--analysis` may be repeated. Supported native inputs are:

- `stemlab.lyric-ctc.v1`, with a recognised checkpoint hash. Full reports map their
  nonblank line numbers to the supplied physical lyric lines. Subsets require an
  explicit, ordered `physical_lyric_line` on each line. Repeated text cannot stand
  in for another occurrence.
- `stemlab.evidence-models.v1`, importing completed Qwen, Parakeet and SOFA word
  alignments. Child paths stay inside that report's directory and are hash-retained.
  Other analyses, including activity or pitch, are explicitly skipped as non-word
  evidence. Qwen repair flags and audit availability survive reconciliation.
- `stemlab.canonical-word-reconciliation.v1`, explicitly prefixed with `whisper=`.
  It needs exact master/audio hashes, zero offset and a hash-matching original
  speech artifact inside the saved analysis directory.
- `stemlab.lyric-boundary-request.v1` for already reviewed master-mapped
  observations, including crop-repeat checks. See the
  [request contract](lyric-boundaries.md#combine-saved-model-observations).

Native imports require the exact master SHA-256, sample rate, frame count and
canonical word occurrence inventory. A similar duration is not a source mapping.
Unmapped crops or separated stems are held; use explicit reviewed master-frame
boundary requests for them. The importer never assumes an offset or stretches a
clock. It retains blank physical lines, canonical spelling, missing observations
and review flags. Inputs and any existing output are preserved.

Fuse one vocal part at a time. `--part` records the caller's assignment and rejects
conflicting saved labels; it does not infer voice identity from unlabelled files.
The chronological selector cannot represent simultaneous lead and backing words
in one track. No extra MCP tool or automatic model execution is added.

## Selection and gates

The importer feeds the existing observed-edge selector. It first maximizes valid
nonoverlapping word coverage, then ranks acoustic support and compatible complete
word intervals. Every selected onset and release is an original observed frame;
there is no averaging, interpolation or beat snapping. It retains the alternatives
and disagreements for review. Strengths are bounded ranking weights, not calibrated
probabilities or accuracy estimates.

Both wav2vec2 checkpoints, repeated runs and crop views remain one family. Only
sufficient-strength, unflagged observations from another family can independently
corroborate an edge. Byte-identical artifacts are skipped; source labels are
namespaced by artifact hash. Fusing a fused draft as another model is unsupported.

Repaired or unaudited Qwen timestamps are retained under
`fusion.excluded_observations` and never enter acoustic selection. A positive
upstream timestamp is not sufficient if interpolation produced it. Invalid or
missing intervals stay excluded rather than being filled.

The result is `stemlab.lyric-ensemble-draft.v1` with a `fusion` provenance section
and ordinary `start`, `end`, `index` and `match` word fields for native downstream
tools. It carries the 60 fps word-quality check and a separate `line_export`
decision from the existing strict LRC gates. Complete word coverage can coexist
with a failed line span or a missing first-word anchor. The CLI reports that hold;
it still saves the evidence draft. Limits remain 64 files/64 MiB, 10,000 words
and 16 observations per edge. The default minimum word span is 1/60 second.

### Compare display clears

```powershell
stemlab lyric-display fused-new.json --no-pickup-adjustment --family-median-release -o display-family-median.json
```

This option reuses the release candidates for the final word of each line. It
takes the best-ranked observed release in each model family and uses the
observed frame closest to their median. It needs at least two eligible
families and an existing valid final-word interval. The original release is
used when the comparison is unavailable or would clear the line before it
appears. Repaired or unaudited Qwen observations are excluded.

The report keeps `last_word_end` as the selected acoustic estimate and records
the chosen frame, source and contributing families in
`display_release_evidence`. The display clear can still hand off to the next
line under the ordinary overlap and hold policy. The line's words, first-word
anchor and artist-approved files retain their own timing authority.

In a synthetic example, the selected acoustic release is 1.60 seconds. The
three family releases are 1.70, 2.20 and 2.50 seconds. The display clears at the
observed 2.20-second frame and still reports the 1.60-second acoustic end.
The [CLI regression](../tests/test_lyric_display.py) runs this example with two
wav2vec2 variants and a repaired observation. The [existing lyric audition
demo](lyric-audition.md) shows how to review separate word and line endings.

For an eligible candidate, the existing Python export API remains available:

```python
from pathlib import Path
from stemlab.lyric_fusion import write_fusion_report
from stemlab.lyric_lrc import build_lrc

draft = write_fusion_report(
    ["base-ctc.json", "hubert-ctc.json"], Path("master.wav"),
    Path("lyrics.txt").read_text(encoding="utf-8-sig"), Path("fused-new.json"),
    part="lead",
)
lrc, report = build_lrc(draft, title="Song title", artist="Artist")
# Save a NEW draft only after the gates pass; listen before adopting it.
```

`accepted`, `canonical_timing_adoption` and listening approval remain false or
pending. Structural success, fewer flags or more agreement do not establish lower
acoustic error. Keep artist-approved timings read-only and review disputed words
against the actual recording before choosing a candidate.
