"""Bounded, experimental same-recording screening, not speaker recognition.

Time-frequency difference bits are inspired by Haitsma and Kalker (2002).
No checkpoint, remote service, persistent fingerprint or voiceprint is needed.
A miss is not proof of independence. Scores are not calibrated probabilities.
"""
from __future__ import annotations

from dataclasses import dataclass
from math import gcd

import numpy as np
from scipy.signal import fftconvolve, resample_poly

PROTOCOL = 'stemlab-recording-reuse-v1'
RATE = 16000
FRAME = 1024
HOP = 160
BANDS = 24
WINDOW = 250  # 2.5 seconds of time-frequency transitions
STEP = 50
MIN_VALID = 188
THRESHOLD = .83
MAX_SECONDS = 90


@dataclass(frozen=True)
class Fingerprint:
    bits: np.ndarray  # time × band, signed +/-1, zero at uninformative frames
    valid: np.ndarray


def fingerprint(pcm: bytes, rate: int, channels: int) -> Fingerprint:
    """Use native PCM16LE and choose the higher-energy channel, not a voice ID.

    Only a bounded ephemeral analysis copy is resampled. The retained native
    audio is never altered. Reject malformed input rather than inventing data.
    """
    if (type(rate) is not int or not 8000 <= rate <= 96000
            or type(channels) is not int or channels not in (1, 2)
            or not isinstance(pcm, bytes) or not pcm or len(pcm) % (2*channels)
            or len(pcm) > MAX_SECONDS*rate*channels*2):
        raise ValueError('Expected bounded native PCM16 audio')
    data = np.frombuffer(pcm, dtype='<i2').reshape(-1, channels).astype(np.float32)/32768
    signal = data[:, int(np.argmax(np.mean(data**2, axis=0)))]
    if rate != RATE:
        divisor = gcd(rate, RATE)
        signal = resample_poly(signal, RATE//divisor, rate//divisor)
    if len(signal) < FRAME+2*HOP:
        return Fingerprint(np.zeros((0, BANDS-1), np.float32), np.zeros(0, np.float32))
    views = np.lib.stride_tricks.sliding_window_view(signal, FRAME)[::HOP]
    rms = np.sqrt(np.mean(views**2, axis=1))
    tapered = (views-views.mean(axis=1, keepdims=True))*np.hanning(FRAME)
    power = np.abs(np.fft.rfft(tapered, axis=1))**2
    # Logarithmic bands stay below 3.6 kHz to tolerate moderate bandwidth loss.
    edges = np.rint(np.geomspace(125, 3600, BANDS+1)*FRAME/RATE).astype(int)
    energies = np.stack([power[:, a:b].sum(axis=1) for a,b in zip(edges, edges[1:])], axis=1)
    log = np.log(np.maximum(energies, 1e-8))
    spectral = np.diff(log, axis=1)
    delta = spectral[2:] - spectral[:-2]
    # Reject quiet or spectrally stationary frames; silence and sustained pure
    # tones must not become convincing identical fingerprints by default.
    valid = ((rms[:-2] >= .003) & (rms[2:] >= .003)
             & (np.median(np.abs(delta), axis=1) >= .12)
             & ((energies[2:] > energies[2:].max(axis=1, keepdims=True)*.001).sum(axis=1) >= 5))
    bits = np.where(delta >= 0, 1., -1.).astype(np.float32)
    bits[~valid] = 0
    return Fingerprint(bits, valid.astype(np.float32))


def compare(left: Fingerprint, right: Fingerprint) -> dict:
    """Find a common contiguous 2.5s window, allowing shifts on a 10ms grid.

    Evaluate windows in the shorter recording, every 0.5 seconds plus its last
    window, against all complete offsets in the longer recording. Exclude
    quiet/stationary frames from agreement. No speed/warp compensation.
    """
    for f in (left, right):
        if (not isinstance(f, Fingerprint) or f.bits.ndim != 2 or f.bits.shape[1] != BANDS-1
                or f.valid.shape != (len(f.bits),) or len(f.bits) > MAX_SECONDS*RATE//HOP
                or not np.isin(f.valid, (0.,1.)).all() or not np.isin(f.bits, (-1.,0.,1.)).all()
                or not np.all(np.abs(f.bits) == f.valid[:,None])):
            raise ValueError('Invalid recording fingerprint')
    swapped = len(left.bits) > len(right.bits)
    query, reference = (right,left) if swapped else (left,right)
    last = len(query.bits)-WINDOW
    best = None
    if last >= 0:
        for a in sorted(set(range(0,last+1,STEP)) | {last}):
            q = query.bits[a:a+WINDOW]
            mask = query.valid[a:a+WINDOW]
            if mask.sum() < MIN_VALID:
                continue
            counts = np.rint(fftconvolve(reference.valid, mask[::-1], mode='valid')).astype(int)
            eligible = counts >= MIN_VALID
            if not np.any(eligible):
                continue
            dot = fftconvolve(reference.bits, q[::-1], mode='valid', axes=0).sum(axis=1)
            scores = np.where(eligible, .5+.5*dot/(np.maximum(counts,1)*(BANDS-1)), -1.)
            b = int(np.argmax(scores))
            score = float(np.clip(scores[b],0,1))
            if best is None or score > best[0]:
                best = (score,a,b,int(counts[b]))
    if best is None:
        return {'status':'inconclusive','agreement':None,'left_start_seconds':None,
                'right_start_seconds':None,'matched_window_seconds':None,'informative_frames':0}
    score,a,b,n = best
    if swapped:
        a,b = b,a
    return {'status':'suspected-reuse' if score >= THRESHOLD else 'no-match-detected',
            'agreement':round(score,6),'left_start_seconds':a*HOP/RATE,
            'right_start_seconds':b*HOP/RATE,'matched_window_seconds':WINDOW*HOP/RATE,
            'informative_frames':n}
