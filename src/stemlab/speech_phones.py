"""Bounded phone-CTC observations and comparison of explicit pronunciations.

A forced path is a hypothesis, not verified pronunciation or phone duration.
The unconstrained decode remains separate; no dictionary or dialect is inferred.
"""
from __future__ import annotations

import hashlib
from importlib.metadata import version
import json
from pathlib import Path
import re

RATE = 16000
STRIDE = 320
RECEPTIVE = 400
EDGE = (RECEPTIVE - STRIDE) // 2
MAX_FRAMES = 30 * RATE
PROTOCOL = 'stemlab-speech-phones-v1'
BACKEND = 'wav2vec2-phone-ctc'
FILES = ('config.json', 'preprocessor_config.json', 'vocab.json', 'model.safetensors')
HEX = re.compile(r'[0-9a-f]{64}')


def snapshot(path):
    """Hash the exact, self-contained local safetensors checkpoint contract."""
    path = Path(path)
    if not path.is_absolute() or not path.is_dir() or path.is_symlink():
        raise ValueError('Require an explicit local phone CTC snapshot')
    if hasattr(path, 'is_junction') and path.is_junction():
        raise ValueError('Model directory cannot be a junction')
    # Dedicated four-file directory: reject adapter/alternate checkpoint
    # metadata that could silently change the model resolved by Transformers.
    entries = []
    for item in path.iterdir():
        entries.append(item.name)
        if len(entries) > len(FILES):
            raise ValueError('Use a dedicated four-file phone model directory')
    if set(entries) != set(FILES):
        raise ValueError('Use a dedicated four-file phone model directory')
    hashes = {}
    for name in FILES:
        p = path / name
        if (not p.is_file() or p.is_symlink() or not 0 < p.stat().st_size <= (
                4 * 1024**3 if name == 'model.safetensors' else 1024**2)):
            raise ValueError('Require local config, vocabulary and safetensors weights')
        h = hashlib.sha256()
        with p.open('rb') as stream:
            for data in iter(lambda: stream.read(1024**2), b''):
                h.update(data)
        hashes[name] = h.hexdigest()
    return hashlib.sha256(json.dumps(hashes, sort_keys=True).encode()).hexdigest()


def vocabulary(path):
    with (Path(path) / 'vocab.json').open(encoding='utf-8') as stream:
        obj = json.load(stream)
    if (not isinstance(obj, dict) or not 2 <= len(obj) <= 1024
            or any(not isinstance(k, str) or not k or len(k) > 64
                   or type(v) is not int for k, v in obj.items())
            or set(obj.values()) != set(range(len(obj))) or '<pad>' not in obj):
        raise ValueError('Expected dense explicit phone vocabulary with CTC pad/blank')
    labels = tuple(sorted(obj, key=obj.get))
    return labels, obj['<pad>']


def validate_provenance(value):
    fields = {'backend', 'model_fingerprint', 'transformers_version', 'torch_version', 'device'}
    if (not isinstance(value, dict) or set(value) != fields or value['backend'] != BACKEND
            or value['device'] not in ('cpu', 'cuda')
            or not isinstance(value['model_fingerprint'], str)
            or not HEX.fullmatch(value['model_fingerprint'])
            or any(not isinstance(value[k], str) or not 1 <= len(value[k]) <= 128
                   for k in ('transformers_version', 'torch_version'))):
        raise ValueError('Invalid phone model provenance')
    return dict(value)


def _emissions(log_probs, labels, blank, frames):
    import numpy as np
    values = np.asarray(log_probs, dtype=np.float64)
    if (type(frames) is not int or not RECEPTIVE <= frames <= MAX_FRAMES
            or not isinstance(labels, (list, tuple)) or not 2 <= len(labels) <= 1024
            or any(not isinstance(p, str) or not p or len(p) > 64 for p in labels)
            or len(set(labels)) != len(labels) or type(blank) is not int
            or not 0 <= blank < len(labels) or values.ndim != 2
            or values.shape != (1 + (frames - RECEPTIVE)//STRIDE, len(labels))
            or not np.isfinite(values).all() or (values > 0).any()
            or not np.allclose(np.exp(values).sum(axis=1), 1, atol=1e-5, rtol=1e-5)):
        raise ValueError('Invalid normalized CTC emissions, vocabulary or source clock')
    return values


def compare_words(log_probs, labels, blank, frames, words):
    """Compare explicit phone variants inside supplied half-open 16 kHz word windows.

    Reuse StemLab's ordered CTC decoder. Rank paths by full-window Viterbi
    log likelihood (including blank occupancy), not token posterior averages.
    A word window is externally supplied, not independently established here.
    Unknown words and unsupported variants stay unknown. Never bridge words.
    """
    import numpy as np
    from .lyric_ctc import ctc_spans
    values = _emissions(log_probs, labels, blank, frames)
    if not isinstance(words, list) or not 1 <= len(words) <= 300:
        raise ValueError('Require bounded ordered word windows')
    index = {p: i for i, p in enumerate(labels)}
    result = []
    previous = 0
    budget = 0
    for word in words:
        if not isinstance(word, dict) or set(word) != {'start', 'end', 'variants'}:
            raise ValueError('Invalid supplied word window')
        start, end, variants = word['start'], word['end'], word['variants']
        if (type(start) is not int or type(end) is not int or not previous <= start < end <= frames
                or not isinstance(variants, list) or len(variants) > 12):
            raise ValueError('Invalid ordered phone comparison window')
        previous = end
        # Only complete emission cells inside the supplied interval. Retain
        # their sample clock and do not extend blank regions into phone spans.
        lo = max(0, -(-(start - EDGE)//STRIDE))
        hi = min(len(values), (end - EDGE)//STRIDE)
        row = {'start': start, 'end': end, 'greedy_phones': [], 'variants': [], 'status': 'unknown'}
        result.append(row)
        seen = set()
        targets = []
        for variant in variants:
            if (not isinstance(variant, (list, tuple)) or not 1 <= len(variant) <= 64
                    or any(not isinstance(p, str) or not p or len(p) > 64 for p in variant)):
                raise ValueError('Invalid explicit pronunciation variant')
            key = tuple(variant)
            if key in seen:
                raise ValueError('Duplicate pronunciation variant')
            seen.add(key)
            ids = [index.get(p) for p in variant]
            if any(i is None or i == blank or p.startswith('<') for i, p in zip(ids, variant)):
                row['variants'].append({'phones': list(variant), 'status': 'unsupported'})
            else:
                targets.append((variant, ids))
        if hi <= lo:
            continue
        data = values[lo:hi]
        last = blank
        for i in data.argmax(axis=1).tolist():
            if i != blank and i != last:
                row['greedy_phones'].append(labels[i])
            last = i
        for variant, ids in targets:
            budget += len(data) * (2 * len(ids) + 1)
            if budget > 4_000_000:
                raise ValueError('Phone comparison work budget exceeded')
            if len(data) < len(ids) + sum(a == b for a, b in zip(ids, ids[1:])):
                row['variants'].append({'phones': list(variant), 'status': 'insufficient-frames'})
                continue
            spans = ctc_spans(data, ids, blank=blank, max_frames=1500,
                              max_tokens=64, max_cells=4_000_000, gain_cap=None)
            path = np.full(len(data), blank, dtype=int)
            intervals = []
            for p, label, (a, b) in zip(variant, ids, spans):
                path[a:b] = label
                intervals.append({'phone': p, 'start': EDGE + (lo+a)*STRIDE,
                                  'end': EDGE + (lo+b)*STRIDE})
            score = float(data[np.arange(len(data)), path].mean())
            row['variants'].append({'phones': list(variant), 'status': 'compared',
                                    'mean_path_log_probability': score, 'intervals': intervals})
        scored = [v for v in row['variants'] if v['status'] == 'compared']
        if scored:
            scored.sort(key=lambda v: (-v['mean_path_log_probability'], v['phones']))
            row['best_hypothesis'] = scored[0]['phones']
            row['margin'] = (scored[0]['mean_path_log_probability'] - scored[1]['mean_path_log_probability']
                             if len(scored) > 1 else None)
            row['status'] = 'compared'
    return result


class PhoneCTC:
    """Resident optional local Wav2Vec2 phoneme model, explicit CPU or CUDA."""
    def __init__(self, path, *, expected_fingerprint, transformers_version, torch_version, device='cpu'):
        if (device not in ('cpu', 'cuda') or not isinstance(expected_fingerprint, str)
                or not HEX.fullmatch(expected_fingerprint)):
            raise ValueError('Require pinned local phone model and explicit device')
        self.path = Path(path)
        self.fingerprint = expected_fingerprint
        if snapshot(self.path) != self.fingerprint:
            raise ValueError('Phone model fingerprint mismatch')
        if version('transformers') != transformers_version or version('torch') != torch_version:
            raise ValueError('Phone runtime version mismatch')
        import torch
        from transformers import Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC
        if device == 'cuda' and not torch.cuda.is_available():
            raise RuntimeError('Requested CUDA unavailable')
        self.labels, self.blank = vocabulary(self.path)
        self.extractor = Wav2Vec2FeatureExtractor.from_pretrained(str(self.path), local_files_only=True)
        self.model = Wav2Vec2ForCTC.from_pretrained(str(self.path), local_files_only=True,
                                                   use_safetensors=True).to(device).eval()
        config = self.model.config
        if (getattr(config, 'model_type', None) != 'wav2vec2' or config.vocab_size != len(self.labels)
                or config.pad_token_id != self.blank or getattr(config, 'add_adapter', False)
                or tuple(config.conv_stride) != (5, 2, 2, 2, 2, 2, 2)
                or tuple(config.conv_kernel) != (10, 3, 3, 3, 3, 2, 2)
                or self.extractor.sampling_rate != RATE or snapshot(self.path) != self.fingerprint):
            raise ValueError('Unsupported phone model geometry, vocabulary or changed snapshot')
        self.torch, self.device = torch, device
        self.provenance = validate_provenance({'backend': BACKEND, 'device': device,
            'model_fingerprint': self.fingerprint, 'transformers_version': transformers_version,
            'torch_version': torch_version})

    def score(self, signal, words):
        import numpy as np
        x = np.asarray(signal, dtype=np.float32)
        if (x.ndim != 1 or not RECEPTIVE <= len(x) <= MAX_FRAMES
                or not np.isfinite(x).all() or np.max(np.abs(x)) > 1):
            raise ValueError('Expected bounded normalized mono 16 kHz signal')
        if snapshot(self.path) != self.fingerprint:
            raise ValueError('Phone snapshot changed before inference')
        inputs = self.extractor(x, sampling_rate=RATE, return_tensors='pt')
        with self.torch.inference_mode():
            out = self.model(**{k: v.to(self.device) for k, v in inputs.items()})
            values = out.logits[0].float().log_softmax(dim=-1).cpu().numpy()
        if snapshot(self.path) != self.fingerprint:
            raise ValueError('Phone snapshot changed during inference')
        return compare_words(values, self.labels, self.blank, len(x), words), dict(self.provenance)
