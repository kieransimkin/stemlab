# Local phone CTC pronunciation evidence

`stemlab.speech_phones` adds a reusable, bounded pronunciation comparison API.
It is intended for spoken audio, not verified phoneme timing or regional
identity. It does not infer a pronunciation from a spelling or force all
observations to agree with a dictionary. Supply reviewed alternative phone
sequences for each occurrence, or leave `variants` empty to retain only the
unconstrained greedy phone hypothesis.

The candidate model family is [Wav2Vec2 phoneme CTC](https://huggingface.co/docs/transformers/model_doc/wav2vec2_phoneme).
For example, [facebook/wav2vec2-lv-60-espeak-cv-ft](https://huggingface.co/facebook/wav2vec2-lv-60-espeak-cv-ft)
is labelled Apache-2.0 and predicts multilingual phones. This is a research
lead, not a qualified British-accent checkpoint. Provision a reviewed, licence-
appropriate **safetensors** snapshot yourself, from an immutable revision.
The original model's availability in this safe local format is not assumed;
if conversion is required, do it in a separate trusted provisioning workflow,
not in StemLab. No pickle fallback or implicit conversion/download is offered.

Install `danceflow-stemlab[speech-phones]` after the supporting official release.
Use a dedicated absolute local directory containing exactly `config.json`,
`preprocessor_config.json`, `vocab.json` and `model.safetensors`. The explicit
phone vocabulary must have dense IDs and `<pad>` as CTC blank. The resident
model supports CPU or explicit CUDA, pinned checkpoint fingerprint and exact
Torch/Transformers versions, with no device fallback. The snapshot fingerprint
covers all four files. Record the source revision, licences and fingerprint
from trusted provisioning separately from the runtime. Only compatible
Wav2Vec2 16 kHz convolutional geometry (320-sample stride, 400-sample receptive
field, no adapters) is accepted; the model and vocabulary must match.

```python
from stemlab.speech_phones import PhoneCTC

provider = PhoneCTC(model_path, expected_fingerprint=pinned_fingerprint,
                    transformers_version=pinned_transformers,
                    torch_version=pinned_torch, device="cpu")
# normalized_mono is actual mono 16 kHz PCM in [-1, 1], at most 30 seconds.
# Bounds are supplied word hypotheses in that exact analysis sample clock.
rows, provenance = provider.score(normalized_mono, [
    {"start": 1600, "end": 10000,
     "variants": [["b", "a", "θ"], ["b", "ɑː", "θ"]]},
])
```

The example variants illustrate a vowel contrast; they are not an authoritative
lexicon or a test for which accent a person speaks. Phone tokenization must
match the pinned acoustic vocabulary (including multi-character IPA tokens).
`compare_words` accepts normalized log probabilities from an independent
compatible phone model and reuses StemLab's existing `lyric_ctc.ctc_spans`.
It selects only complete emission cells inside each supplied word window,
retains unconstrained greedy phones, and compares each explicit variant using
full-window Viterbi log likelihood including blanks. It retains every path,
unsupported alternatives, insufficient frame states, best hypothesis and
margin; margin is not calibrated probability. Blank gaps are never expanded
into fabricated phonetic duration. Repeated phones require a blank. Model
emission-cell intervals are not independently validated phone boundaries.
No unknown word is silently replaced or bridged into a phone sequence.

Bounds: 30 seconds, 300 word windows, 12 variants per word, 64 phones per
variant and four million CTC decoder cells per request. Longer analysis
blocks must be split on explicit source-clock boundaries. Exact snapshot
hashing is disk-intensive. Host callers should announce inference and resource
use, keep the worker serialized, and use local model limits. No data is sent
outside the host by this API.

Qualification remains outstanding: listening-verified dialect phone labels,
phone error rate, contrast accuracy, timing residuals, out-of-vocabulary
regional speech, rejection disparity and real-time factor. Keep greedy and
forced hypotheses separate; do not feed the selected forced variant back as
independent acoustic corroboration. The synthetic tests exercise the actual
bounded CTC decoder, not real acoustic model inference.
