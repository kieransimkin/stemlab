# Four saved native alignments on one synthetic recording

![Actual native word intervals from Parakeet, SOFA, Qwen and wav2vec2 CTC](comparison.svg)

Actual pre-release native qualification, 5 December 2026. The source is synthetic
Windows SAPI speech saying **Hello world this is an alignment test**, 22050 Hz,
99633 frames, SHA-256
`2ffaa02a7d117d559af9c2e77de08a978a124349bda0b155eee6a3825fe23582`.
No private recording or checkpoint is distributed. The [saved numerical data](comparison.json)
retains every canonical word and its native source-frame interval.

[Play or download the exact synthetic speech fixture](synthetic-speech.wav).

Parakeet and SOFA were run natively through the new isolated CPU adapters.
Qwen and wav2vec2 are retained earlier native outputs bound to exactly the same
source bytes and words. New workers used Torch/TorchAudio 2.9.1+cpu, Transformers
4.57.6 for Parakeet and the reviewed SOFA source/checkpoint revisions listed in
[the setup guide](../../docs/known-text-aligners.md).

All four supplied seven word intervals. Across those seven words, Parakeet and
SOFA differed by a mean absolute **118.26 ms at onsets** and **244.50 ms at
releases**. These are pairwise differences, not errors against a reference.
The `pairs` array retains all six model-pair comparisons and maximum differences.
No manually annotated timing ground truth or singing-quality ranking is supplied.

The chart also exposes a practical limitation: several Parakeet token emissions
last only one 80 ms frame. A CTC activation spike is not the complete acoustic
duration of a word. The adapter flags this limitation on every Parakeet candidate;
retain independent release evidence before using it for highlighting.

Worker startup plus inference took 676.64 s for Parakeet and 302.31 s for SOFA
on the busy Windows qualification host; the retained earlier Qwen run took
233.55 s. Cold imports, file access, first-use compilation and different run
times prevent a controlled speed comparison. Initial 900 s cold-start attempts
timed out; the successful checks used the normal 1800 s worker budget. An
upstream Unicode import diagnostic also exposed and verified the reusable UTF-8
worker correction. These figures should not be transferred to another host.

SOFA also returned native phoneme intervals and retained each selected CMU
pronunciation and its canonical occurrence mapping. Its checkpoint remains
CC-BY-NC-SA-4.0, an explicit non-commercial research choice. Successful forced
coverage is neither acoustic accuracy nor listening approval. Preserve artist
timings and review the actual recording before adopting a candidate.

This static output chart explains the numerical comparison; a new video of
dependency installation or terminal loading adds no useful evidence. The actual
[StemEdit word-audition demonstration](../../docs/lyric-audition.md) shows the
existing listening-review interface independently of these model outputs.
