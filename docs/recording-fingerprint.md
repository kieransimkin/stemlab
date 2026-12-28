# Experimental recording-reuse screening

`stemlab.recording_fingerprint` is a bounded, local CPU DSP library for detecting
potential reuse of the **same recording**, not speaker recognition. It uses the
existing NumPy and SciPy dependencies and does not need a checkpoint, extra,
network connection or model download. It never stores fingerprints or changes
native PCM. The API works with up to 90 seconds of native PCM16LE, mono/stereo,
8–96 kHz. The higher-energy channel is selected, and a temporary 16 kHz
analysis signal is derived with polyphase resampling. Different stereo mixes
may not match.

The algorithm is inspired by Haitsma and Kalker, *A Highly Robust Audio
Fingerprinting System*, ISMIR 2002
(https://paperzz.com/doc/7319703/a-highly-robust-audio-fingerprinting-system).
This is a distinct, experimental implementation; their reported music results
do not establish its performance. It uses 64 ms tapered FFT frames, 10 ms
hops, 24 log-frequency bands from approximately 125 Hz to 3.6 kHz, and signs of
spectral-band differences over 20 ms. It excludes quiet and stationary frames.
Each 2.5-second query window (step 0.5 seconds, including the final window) is
compared against complete offsets in the longer signal using FFT correlation of
the signed features. Require at least 188 of 250 mutually informative frames;
83% agreement is the initial suspected-reuse threshold, not a probability or
an empirically qualified operating point. Returned offsets are approximate
analysis-window starts, not verified exact clip boundaries. Window sampling can
miss short shared excerpts; no pitch/time warp compensation, large-scale index,
robustness guarantee or speaker matching is provided.

```python
from stemlab.recording_fingerprint import fingerprint, compare

# Inputs are authorized native little-endian PCM16 bytes and actual format.
left = fingerprint(left_pcm, left_rate, left_channels)
right = fingerprint(right_pcm, right_rate, right_channels)
result = compare(left, right)
```

Status is `suspected-reuse`, `no-match-detected` or `inconclusive`. No-match
is not proof of independence, and insufficiently informative audio must not
be treated as an established negative. Keep fingerprints ephemeral, do not use
for identity or sensitive profiling, and keep source data and reports private.
Use a downstream operator-reviewed duplicate/source audit and separately
qualified thresholds before using this screen to make corpus decisions.

`python -m pytest tests/test_recording_fingerprint.py` covers synthetic signals,
gain/crop/resampling, unrelated audio, stereo phase, silence and stationary
tones, plus actual local FFmpeg MP3 encoding/decoding when available. No real
speech-model or broadcast-corpus qualification has been performed.
