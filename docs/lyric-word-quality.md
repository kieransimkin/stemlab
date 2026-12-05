# Check every highlighted word

A line export can preserve the complete lyric sentence even when recognition
missed words inside it. A karaoke renderer needs a separate interval for every
canonical word. Silently filtering untimed rows makes those words disappear
from the highlight track.

![Synthetic word-track checks keep the missing middle word visible as a hold](screenshots/lyric-word-quality.svg)

*Generated explanation of the regression fixture below. It illustrates the
validator's decision, rather than a measured acoustic improvement or a real
performance. A new movie would add no evidence to this static validation rule;
the [actual StemEdit audition](lyric-audition.md) demonstrates playback.*

```text
stemlab lyric-word-check word-timings.json --output word-quality.json --frame-rate 60
```

The input uses the canonical-word reconciliation schema: `canonical_text`,
recording `duration`, and the complete `words` list with physical lyric `line`,
`word`, `start` and `end`. Leave missing edges null. The JSON report is written
even when the track is held; the command exits 2 for a failed check. It refuses
to replace an existing report and binds the report to the input's SHA-256 and
retained source provenance. No model is loaded and no time is invented.

`word_timing_complete` requires the exact canonical word inventory and positive,
finite, in-recording intervals. `highlight_export_eligible` additionally requires
each word to retain a nearest-frame presentation interval and no overlapping or
backward intervals within its line. Simultaneous vocal parts belong on separate
line/part tracks. The check does not move endpoints to make them pass.

Reconciliation and line-export reports now include `word_quality`. The existing
70% recognition threshold still describes text reconciliation. It never proves
complete word timing. A line-only draft can remain useful while its word track
is held for missing internal words.

## Reproduce a high-score omission

```python
from stemlab.word_alignment import reconcile

text = "one two three four five six seven eight nine ten eleven twelve"
observed = [dict(word=word, start=i, end=i + .2)
            for i, word in enumerate(text.split()) if word != "seven"]
draft = reconcile(text, observed, 20)
assert draft["threshold_pass"]
assert draft["word_quality"]["missing_words"] == 1
assert not draft["word_quality"]["highlight_export_eligible"]
assert draft["words"][6]["start"] is None
```

The regression suite also checks a merged recognition token, a truncated or
reordered inventory, zero-duration and frame-invisible words, and invalid or
overlapping ASR intervals. Those failures survive through both native ASR line
export paths. A later observed word can no longer masquerade as the missing
first-word onset of a whole line. Use explicit saved recovery evidence for that
first word and retain the original observations.

To recover words, use [bounded acoustic alignment and the source-bound ensemble](lyric-boundaries.md).
For reviewed orthographic variants, the reconciliation API accepts an explicit
`spelling_aliases={"grey": ["gray"]}` mapping. It retains `observed_word`, original
timestamps, an `observed_spelling_variant` flag and the supplied mapping. This is
not an automatic homophone dictionary, recognition proof or permission to guess
different words. Each alias must be a single lexical word and still fit its
source-clock occurrence window.

Review starts and releases against the exact recording. Passing coverage and
frame checks does not establish acoustic accuracy, listening review or artist
approval, and never changes selected EPK timing files.

Line readiness and word accuracy need separate reviews. An explicit display
lead can make a line readable before its first sung word:

```text
stemlab lyric-display ensemble-review.json --output display-lead.json --no-pickup-adjustment --lead-in-seconds 0.25
```

The native display proposal clips starts at source time zero and earlier line
clears at the next display start. Missing entrances remain unknown. Acoustic
word starts and releases stay intact. A display lead cannot resolve a word
that the aligner placed on the wrong sound; compare that occurrence with wider
real context and retain the artist's listening correction.
