# Three acoustic views, one observed-edge draft

![Actual intervals from base wav2vec2, HuBERT, large wav2vec2 and native fusion](comparison.svg)

Native CPU qualification on 10 December 2026 uses the existing public-safe
[synthetic speech fixture](../known-text-aligners/synthetic-speech.wav):
**Hello world this is an alignment test**, 22050 Hz, 99633 frames,
SHA-256 `2ffaa02a7d117d559af9c2e77de08a978a124349bda0b155eee6a3825fe23582`.
The three CTC JSON files retain actual model outputs, checkpoint hashes,
canonical words, free-decoded letter traces and review flags. Weights and artist
recordings are not distributed. All three passes used the same full-fixture
search window and 0.8 seconds of requested context. The retained native reports
record TorchAudio 2.11.0 on CPU; the older workers' library versions are separate.

`fused.json` imports those reports with StemLab's native fusion API. It selects
only original observed edges, groups the two wav2vec2 variants into one family,
and retains alternatives and disagreements. It does not average timestamps.
Path fields in this public fixture are relative; source hashes and frames are
unchanged. The saved draft has seven timed words and remains unaccepted.

From the repository root, with StemLab installed:

```powershell
python examples/lyric-fusion/replay.py --output fusion-replayed-new.json
```

This replays saved evidence without any model inference or download and asserts
that every selected word interval equals the saved draft. To rerun inference,
provision an explicit checkpoint from `stemlab lyric-models`, then use
`stemlab lyric-ctc` with this folder's `lyrics.txt` and `windows.json`, the exact
fixture audio and a new output filename. Follow the
[fusion guide](../../docs/lyric-fusion.md) for native inputs, source mapping and gates.

No hand-annotated word ground truth is supplied. Agreement, full coverage and
successful export do not prove timing accuracy, singing quality or a superior
model. The static measured chart is sufficient for this operation; the existing
[word-audition video](../../docs/lyric-audition.md) demonstrates listening review.
