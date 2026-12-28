# Local speech quality observations

Use `danceflow-stemlab[speech-quality]` from a release including this API, or
install the extra in a development checkout. Provision the trusted Microsoft
DNSMOS non-personalized `DNSMOS/DNSMOS/sig_bak_ovr.onnx` separately, record its
source revision, licence and independently verified SHA-256. Do not substitute
personalized weights, the P.808 model, or an arbitrary ONNX model of the same
shape. The application never downloads models. Pin the installed onnxruntime
version, and serialize model work with other resource-intensive analysis.

```python
from stemlab.speech_quality import DNSMOSQuality, native_intervals

# signal: mono normalized 16 kHz PCM, <=90 seconds
provider = DNSMOSQuality(model_path, model_sha256=approved_digest,
                         runtime_version=approved_runtime, threads=2)
rows, provenance = provider.score(signal)
intervals = native_intervals(rows, len(signal), provenance)
```

For a duration-checked
analysis copy, also pass `rate`, `start`, and `frames` on the native clock.
The API verifies a single CPU execution provider, exact 144160-sample model
input and the three-output P.835 contract. Raw SIG (speech), BAK (background)
and OVRL (overall) scores and their non-personalized polynomial estimates are
retained without clipping. These are estimated MOS, not probabilities or
human ratings. Do not normalize them into a passing quality gate without
independent validation. The native waveform is not changed.

The default 3-second stride covers complete 9.01-second contexts and includes
an end-anchored context. Contexts overlap: do not treat them as disjoint
instantaneous measurements or average away short contamination. Unlike the
reference file scorer this API deliberately does not repeat short audio or
pad a missing tail. Signals shorter than 9.01 seconds return no rows; later
short-utterance qualification may introduce a separately labelled policy.
This does not establish music absence, overlapping-speaker absence, usable
native bandwidth, clean boundaries, voice identity or synthesis permission.

## References

- Reddy et al., DNSMOS P.835 (2022): https://arxiv.org/abs/2110.01763
- Microsoft DNS-Challenge reference implementation and non-personalized fits:
  https://github.com/microsoft/DNS-Challenge/blob/master/DNSMOS/dnsmos_local.py
  (MIT code licence; repository documentation/model content has separate terms).
- Model provisioning reference:
  https://github.com/microsoft/DNS-Challenge/tree/master/DNSMOS

`python -m pytest tests/test_speech_quality.py` checks the interval contract,
finite outputs, model pins and injected ONNX fixtures. Real checkpoint parity,
radio-domain qualification and runtime/device measurements are separate work.
