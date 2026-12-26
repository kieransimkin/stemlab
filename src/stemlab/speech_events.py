"""Resident, local AudioSet AST evidence for speech/music/singing.

Separate from speech VAD and transcription: singing and speech can coexist.
No implicit downloads, remote code, fallback device or speaker identification.
"""
from __future__ import annotations

import math
from pathlib import Path

RATE = 16000
PROTOCOL = "stemlab-speech-events-v1"
EVENTS = ("Speech", "Music", "Singing")


def window_bounds(frames: int, seconds: int) -> list[tuple[int, int]]:
    if type(frames) is not int or frames <= 0 or type(seconds) is not int or not 3 <= seconds <= 10:
        raise ValueError("Require positive frame count and 3–10 second windows")
    n = math.ceil(frames / (seconds * RATE))
    return [(i * frames // n, (i + 1) * frames // n) for i in range(n)]


def clean_speech(events, *, speech_threshold: float, music_threshold: float) -> bool:
    for threshold in (speech_threshold, music_threshold):
        if type(threshold) not in (float, int) or not math.isfinite(threshold) or not 0 < threshold <= 1:
            raise ValueError("Invalid event threshold")
    for label in EVENTS:
        v = events[label]
        if type(v) not in (float, int) or not math.isfinite(v) or not 0 <= v <= 1:
            raise ValueError("Invalid event score")
    return events["Speech"] >= speech_threshold and max(events["Music"], events["Singing"]) < music_threshold


def summarize(windows, frames: int, *, speech_threshold: float, music_threshold: float,
              min_clean_fraction: float) -> dict:
    if (type(frames) is not int or frames <= 0 or not windows
            or sum(w["frames"] for w in windows) != frames):
        raise ValueError("Incomplete speech window coverage")
    if (type(min_clean_fraction) not in (float, int) or not math.isfinite(min_clean_fraction)
            or not 0 < min_clean_fraction <= 1):
        raise ValueError("Invalid minimum clean fraction")
    clean = 0
    for w in windows:
        if type(w["frames"]) is not int or w["frames"] <= 0:
            raise ValueError("Invalid speech window duration")
        if clean_speech(w["events"], speech_threshold=speech_threshold, music_threshold=music_threshold):
            clean += w["frames"]
    fraction = clean / frames
    return {"clean_fraction": fraction, "passes": fraction >= min_clean_fraction,
            "windows": len(windows), "frames": frames}


class SpeechEventClassifier:
    """Load one explicit local AST snapshot and reuse it for many PCM windows.

    Inputs are one-dimensional finite float samples at 16 kHz, in [-1, 1].
    Return independent sigmoid scores, not mutually exclusive categories.
    """

    def __init__(self, model_path, *, device: str = "cpu"):
        path = Path(model_path)
        if not path.is_absolute() or not path.is_dir():
            raise ValueError("Require an absolute local model directory")
        if device not in ("cpu", "cuda"):
            raise ValueError("Use explicit CPU or CUDA")
        import numpy as np
        import torch
        from transformers import AutoFeatureExtractor, AutoModelForAudioClassification

        if device == "cuda" and not torch.cuda.is_available():
            raise RuntimeError("CUDA requested but unavailable")
        self.np, self.torch, self.device = np, torch, device
        self.extractor = AutoFeatureExtractor.from_pretrained(
            str(path), local_files_only=True, trust_remote_code=False)
        self.model = AutoModelForAudioClassification.from_pretrained(
            str(path), local_files_only=True, trust_remote_code=False,
            use_safetensors=True).to(device).eval()
        self.labels = {str(v): int(k) for k, v in self.model.config.id2label.items()}
        if (getattr(self.extractor, "sampling_rate", None) != RATE
                or self.model.config.model_type != "audio-spectrogram-transformer"
                or len(self.labels) != self.model.config.num_labels
                or set(self.labels.values()) != set(range(self.model.config.num_labels))
                or not set(EVENTS) <= self.labels.keys()):
            raise ValueError("Require 16 kHz AudioSet AST speech/music/singing labels")

    def predict(self, signal) -> dict[str, float]:
        samples = self.np.asarray(signal, dtype=self.np.float32)
        if (samples.ndim != 1 or not 0 < len(samples) <= 10 * RATE
                or not self.np.isfinite(samples).all() or self.np.max(self.np.abs(samples)) > 1):
            raise ValueError("Expected finite mono normalized PCM, at most ten seconds")
        inputs = self.extractor(samples, sampling_rate=RATE, return_tensors="pt")
        with self.torch.inference_mode():
            logits = self.model(**{k: v.to(self.device) for k, v in inputs.items()}).logits[0]
            scores = logits.sigmoid().float().cpu().tolist()
        if len(scores) != len(self.labels) or any(not math.isfinite(v) or not 0 <= v <= 1 for v in scores):
            raise RuntimeError("Invalid audio event model output")
        return {label: scores[self.labels[label]] for label in EVENTS}

    def score_windows(self, signal, *, window_seconds: int = 5) -> list[dict]:
        """Non-overlapping complete coverage; offsets are source PCM samples."""
        return [{"start_sample": a, "end_sample": b, "frames": b-a,
                 "events": self.predict(signal[a:b])}
                for a, b in window_bounds(len(signal), window_seconds)]
