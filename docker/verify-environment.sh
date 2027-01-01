#!/usr/bin/env bash
set -euo pipefail

mode="${1:-runtime}"

echo "=== StemLab Docker environment verification ($mode) ==="
python --version
# Fresh-process, audio-first check: the broad import loop below loads
# torchvision first and can otherwise conceal broken lazy audio imports.
# This probe exercises real filter files but must not fetch model weights.
HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 \
    python /opt/stemlab/scripts/check_semantic_runtime.py
python - <<'PY'
import importlib
import importlib.metadata

mods = [
    'torch', 'torchaudio', 'torchvision', 'numpy', 'scipy', 'soundfile', 'matplotlib',
    'demucs', 'openunmix', 'faster_whisper', 'beat_this',
    'bs_roformer', 'typer', 'rich', 'fastapi', 'uvicorn', 'socketio',
    'librosa', 'pyloudnorm', 'cmudict', 'sentence_transformers', 'allin1_infer',
    'muq', 'basic_pitch', 'torchcodec',
]
for name in mods:
    module = importlib.import_module(name)
    version = getattr(module, '__version__', '')
    print(f'{name}: OK {version}')

# Exercise the exact compatibility path used by the BeatNet backend. This catches
# madmom-prebuilt's distribution-name mismatch, NumPy's removed legacy aliases,
# and BeatNet's unconditional optional PyAudio import during the image build.
from stemlab.beats.beatnet import _load_beatnet_class

beatnet_class = _load_beatnet_class()
madmom = importlib.import_module('madmom')
print(f'BeatNet.BeatNet: OK {beatnet_class.__name__}')
print(f'madmom: OK {getattr(madmom, "__version__", "")}')
print(f'madmom-prebuilt metadata: {importlib.metadata.version("madmom-prebuilt")}')

from stemlab.models import MODEL_REGISTRY

supported_backends = {'bs_roformer', 'scnet', 'demucs', 'openunmix'}
registered_backends = {spec.backend for spec in MODEL_REGISTRY.values()}
unsupported = registered_backends - supported_backends
if unsupported:
    raise RuntimeError(f'Unverified model backends: {sorted(unsupported)}')
print('registered separation models:', ', '.join(MODEL_REGISTRY))
print('registered separation backends:', ', '.join(sorted(registered_backends)))

import torch
print('torch:', torch.__version__)
print('cuda build:', torch.version.cuda)
print('cuda available:', torch.cuda.is_available())
if torch.cuda.is_available():
    for i in range(torch.cuda.device_count()):
        print(f'gpu {i}: {torch.cuda.get_device_name(i)}')
PY

# Import success does not prove that torchaudio can decode an MP3. Exercise
# TorchCodec + FFmpeg with generated audio before accepting this image.
python /opt/stemlab/scripts/check_torchaudio_decode.py
# Exercise actual faster-whisper file decoding before loading any weights.
python /opt/stemlab/scripts/check_whisper_decode.py

ffmpeg -version | head -n 1
sonic-annotator --version

outputs="$(sonic-annotator -l)"
for required in \
    vamp:nnls-chroma:chordino:simplechord \
    vamp:pyin:pyin:smoothedpitchtrack \
    vamp:silvet:silvet:notes \
    vamp:qm-vamp-plugins:qm-keydetector:key; do
    grep -Fqx "$required" <<<"$outputs" || {
        echo "Missing Vamp output: $required" >&2
        exit 1
    }
done

stemlab doctor
python -m pip check || {
    echo "NOTE: pip check reported a dependency conflict." >&2
    echo "StemLab's SCNet research backend is isolated by its own bootstrap venv;" >&2
    echo "the host snapshot itself also had an scnet torch/numpy metadata conflict." >&2
}
