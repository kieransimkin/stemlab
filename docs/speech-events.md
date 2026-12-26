# Speech event classification

Install the released package with the optional `speech-events` extra.
Provision a reviewed AudioSet AST snapshot separately, e.g.
[MIT AST](https://huggingface.co/MIT/ast-finetuned-audioset-10-10-0.4593)
at immutable revision f826b80d28226b62986cc218e5cec390b1096902.
Keep config.json, preprocessor_config.json and safetensors in the local
snapshot. Verify model provenance and licence before acquisition.

Example (replace the snapshot path and input WAV with actual local files):

```python
from pathlib import Path
import soundfile as sf
from stemlab.speech_events import SpeechEventClassifier, summarize

signal, sr = sf.read("sample.wav", dtype="float32")
assert sr == 16000 and signal.ndim == 1
classifier = SpeechEventClassifier(Path("/absolute/local/ast-snapshot"), device="cpu")
windows = classifier.score_windows(signal, window_seconds=5)
print(windows)
print(summarize(windows, len(signal), speech_threshold=0.5,
                music_threshold=0.25, min_clean_fraction=0.8))
```

Window boundaries cover the entire supplied waveform, including the tail.
The classifier uses independent sigmoid outputs rather than a softmax:
music, singing and speech may coexist. The clean-speech decision and
duration-weighted coverage are explicit threshold rules, not calibrated
probabilities, verified single-speaker segmentation or accent evidence.
Evaluate thresholds independently for the intended programme material.
The existing faster-whisper VAD and transcription route remains unchanged.
No weights are bundled or downloaded by the API. Use explicit CPU or CUDA;
unavailable CUDA fails rather than falling back. The caller owns model
revision/hash audit and source/recording permission. The API does not store
audio or infer speaker identity.
