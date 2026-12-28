"""Local DNSMOS P.835 estimates, not a speech/overlap/acceptance classifier."""
from __future__ import annotations

import hashlib
from importlib.metadata import version
import math
from pathlib import Path
import re

RATE = 16000
INPUT_FRAMES = 144160  # 9.01 seconds, Microsoft non-personalized P.835 ONNX
MAX_FRAMES = 90 * RATE
PROTOCOL = 'stemlab-speech-quality-v1'
BACKEND = 'dnsmos-p835-onnx'
KEYS = ('SIG', 'BAK', 'OVRL')
HEX = re.compile(r'[0-9a-f]{64}')
# Non-personalized P.835 reference polynomial fits (Microsoft DNS-Challenge,
# DNSMOS/dnsmos_local.py, MIT code license). Preserve raw and fitted values.
COEFFICIENTS = ((-.08397278, 1.22083953, .0052439),
                (-.13166888, 1.60915514, -.39604546),
                (-.06766283, 1.11546468, .04602535))


def bounds(frames, hop_seconds=3):
    """Full context only, tail anchored. Short signals remain unscored."""
    if (type(frames) is not int or not 0 < frames <= MAX_FRAMES
            or type(hop_seconds) is not int or not 1 <= hop_seconds <= 9):
        raise ValueError('Invalid bounded quality analysis clock or hop')
    if frames < INPUT_FRAMES:
        return []
    last = frames - INPUT_FRAMES
    starts = list(range(0, last + 1, hop_seconds * RATE))
    if starts[-1] != last:
        starts.append(last)
    return [(s, s + INPUT_FRAMES) for s in starts]


def _number(x):
    return type(x) in (int, float) and math.isfinite(x)


def estimates(raw):
    if (not isinstance(raw, dict) or set(raw) != set(KEYS)
            or not all(_number(v) for v in raw.values())):
        raise ValueError('Invalid finite P.835 raw estimates')
    fitted = {k: (a * raw[k] + b) * raw[k] + c
              for k, (a, b, c) in zip(KEYS, COEFFICIENTS)}
    if not all(_number(v) for v in fitted.values()):
        raise ValueError('Invalid fitted P.835 estimates')
    return fitted


def validate_provenance(meta):
    if (not isinstance(meta, dict)
            or set(meta) != {'backend', 'version', 'model_sha256', 'device', 'hop_seconds', 'threads'}
            or meta['backend'] != BACKEND or meta['device'] != 'cpu'
            or not isinstance(meta['version'], str) or not 1 <= len(meta['version']) <= 100
            or not isinstance(meta['model_sha256'], str) or not HEX.fullmatch(meta['model_sha256'])
            or type(meta['hop_seconds']) is not int or not 1 <= meta['hop_seconds'] <= 9
            or type(meta['threads']) is not int or not 1 <= meta['threads'] <= 8):
        raise ValueError('Invalid P.835 provenance')
    return dict(meta)


def native_intervals(rows, analysis_frames, provenance, *, rate=RATE, start=0, frames=None):
    """Map overlapping quality contexts, never imply pointwise quality."""
    meta = validate_provenance(provenance)
    expected = bounds(analysis_frames, meta['hop_seconds'])
    if frames is None and rate == RATE:
        frames = analysis_frames
    if (type(rate) is not int or not 8000 <= rate <= 192000
            or type(start) is not int or start < 0 or type(frames) is not int or frames <= 0
            or abs(analysis_frames * rate - frames * RATE) > rate
            or not isinstance(rows, list) or len(rows) != len(expected)):
        raise ValueError('Invalid quality result or source clock')
    result = []
    for row, (a, b) in zip(rows, expected):
        if (not isinstance(row, dict) or set(row) != {'start_sample', 'end_sample', 'raw', 'mos'}
                or type(row['start_sample']) is not int or type(row['end_sample']) is not int
                or (row['start_sample'], row['end_sample']) != (a, b)):
            raise ValueError('Incomplete or unexpected quality contexts')
        fit = estimates(row['raw'])
        if (not isinstance(row['mos'], dict) or set(row['mos']) != set(KEYS)
                or any(not _number(row['mos'][k]) or not math.isclose(row['mos'][k], fit[k], rel_tol=1e-7, abs_tol=1e-7) for k in KEYS)):
            raise ValueError('Inconsistent P.835 fitted estimates')
        lo = start + a * rate // RATE
        hi = start + (frames if b == analysis_frames else (b * rate + RATE - 1) // RATE)
        if not start <= lo < hi <= start + frames:
            raise ValueError('Quality context outside native source')
        result.append({'start': lo, 'end': hi, 'raw': dict(row['raw']), 'mos': fit})
    return result


def _model_bytes(path, digest):
    if (not isinstance(digest, str) or not HEX.fullmatch(digest) or not path.is_absolute()
            or path.suffix.lower() != '.onnx' or path.is_symlink()
            or getattr(path, 'is_junction', lambda: False)() or not path.is_file()):
        raise ValueError('Use a local trusted ONNX model with exact SHA-256 pin')
    with path.open('rb') as f:
        data = f.read(32 * 1024**2 + 1)
    if not 0 < len(data) <= 32 * 1024**2 or hashlib.sha256(data).hexdigest() != digest:
        raise ValueError('P.835 model size or SHA-256 mismatch')
    return data


def _shape_matches(shape, expected):
    return (isinstance(shape, (list, tuple)) and len(shape) == len(expected)
            and all(v == want or v is None or isinstance(v, str)
                    for v, want in zip(shape, expected)))


class DNSMOSQuality:
    """Resident local CPU-only scorer; no downloads or runtime fallback."""
    def __init__(self, model_path, *, model_sha256, runtime_version, threads=2, hop_seconds=3):
        self.path = Path(model_path)
        self.meta = validate_provenance({'backend': BACKEND, 'version': runtime_version,
             'model_sha256': model_sha256, 'device': 'cpu', 'hop_seconds': hop_seconds, 'threads': threads})
        data = _model_bytes(self.path, model_sha256)
        if version('onnxruntime') != runtime_version:
            raise ValueError('Installed ONNX Runtime differs from pinned version')
        import onnxruntime as ort
        opts = ort.SessionOptions()
        opts.intra_op_num_threads = threads
        opts.inter_op_num_threads = 1
        # Load exact verified bytes, not a path that could change between check and load.
        self.session = ort.InferenceSession(data, sess_options=opts, providers=['CPUExecutionProvider'])
        inputs, outputs = self.session.get_inputs(), self.session.get_outputs()
        if (self.session.get_providers() != ['CPUExecutionProvider'] or len(inputs) != 1
                or inputs[0].name != 'input_1' or inputs[0].type != 'tensor(float)'
                or not _shape_matches(inputs[0].shape, [1, INPUT_FRAMES])
                or len(outputs) != 1 or outputs[0].type != 'tensor(float)'
                or not _shape_matches(outputs[0].shape, [1, 3])):
            raise ValueError('Unexpected DNSMOS P.835 ONNX input/output contract')
        self._check()

    def _check(self):
        _model_bytes(self.path, self.meta['model_sha256'])
        if version('onnxruntime') != self.meta['version']:
            raise ValueError('ONNX Runtime version changed')

    def score(self, signal):
        import numpy as np
        self._check()
        x = np.asarray(signal, dtype=np.float32)
        if (x.ndim != 1 or not 0 < x.size <= MAX_FRAMES
                or not np.isfinite(x).all() or np.max(np.abs(x)) > 1):
            raise ValueError('Require bounded finite mono normalized 16 kHz PCM')
        rows = []
        for a, b in bounds(len(x), self.meta['hop_seconds']):
            output = np.asarray(self.session.run(None, {'input_1': np.ascontiguousarray(x[a:b][None, :])})[0])
            if output.shape != (1, 3) or not np.isfinite(output).all():
                raise ValueError('Unexpected P.835 output')
            raw = dict(zip(KEYS, map(float, output[0])))
            rows.append({'start_sample': a, 'end_sample': b, 'raw': raw, 'mos': estimates(raw)})
        self._check()
        native_intervals(rows, len(x), self.meta)
        return rows, dict(self.meta)
