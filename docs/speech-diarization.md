# Local speaker activity and overlap

Install `danceflow-stemlab[speech-diarization]` from a release containing this
API. For source development install the extra from the checkout. Supply trusted
local single-file ONNX segmentation and embedding models, with independent
SHA-256 pins and the exact installed sherpa-onnx version. Check model licences.
No automatic download, device fallback, identity enrollment or cross-analysis
speaker matching. Serialize inference with other expensive audio work.

```python
from stemlab.speech_diarization import SherpaDiarizer, activity_intervals

# signal: normalized mono float32 PCM at 16 kHz, at most 90 seconds
provider = SherpaDiarizer(segmentation_path, embedding_path,
    segmentation_sha256=seg_digest, embedding_sha256=emb_digest,
    runtime_version=installed_pinned_version, threads=2)
segments, provenance = provider.score(signal)
intervals = activity_intervals(segments, len(signal))
# If signal is a duration-checked resample of a native audio block:
# intervals = activity_intervals(segments, len(signal), rate=native_rate,
#                                start=native_start, frames=native_frames)
```

Intervals partition the supplied source clock. Starts round down, ends round
up; repeated same-cluster predictions do not inflate overlap. Gaps mean no
activity detected, not verified silence. Distinct simultaneous clusters imply
detected overlap, not calibrated contamination probability. One analysis may
have different anonymous cluster numbers from another. The backend keeps no
persistent speaker embedding outputs. The caller must bind the signal and its
source clock to its own source receipt. Real detector accuracy, including
missed/false overlap, diarization error and boundary error, requires independent
permissioned reference evaluation; tests are synthetic and mocked. The
implementation follows the upstream local API example:
https://github.com/k2-fsa/sherpa-onnx/blob/master/python-api-examples/offline-speaker-diarization.py
