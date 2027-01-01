"""Model-free smoke for the actual faster-whisper/PyAV file decoder."""
from importlib.metadata import version
from pathlib import Path
from tempfile import TemporaryDirectory
import wave

import numpy as np
from faster_whisper.audio import decode_audio


def main():
    with TemporaryDirectory(prefix="stemlab-whisper-decode-") as directory:
        path = Path(directory) / "probe.wav"
        # Synthetic constant PCM16 speech-band input; no external audio or weights.
        with wave.open(str(path), "wb") as stream:
            stream.setparams((1, 2, 8000, 0, "NONE", "not compressed"))
            stream.writeframes((1024).to_bytes(2,"little",signed=True)*3200)
        decoded=decode_audio(str(path),sampling_rate=16000)
        assert decoded.shape==(6400,), decoded.shape
        assert decoded.dtype==np.float32 and np.isfinite(decoded).all()
        assert np.max(np.abs(decoded[100:-100]-1024/32768))<.001
    print(f"native decoder OK: faster-whisper {version('faster-whisper')}, PyAV {version('av')}, 6400 samples")


if __name__=="__main__":
    main()
