"""Local anonymous speaker-activity observations, not identity or consent.

Analysis-local cluster numbers are not comparable across windows or recordings.
Keep overlap and missing activity visible; this is not verified speaker
attribution without held-out qualification.
"""
from __future__ import annotations

from collections import Counter, defaultdict
import hashlib
from importlib.metadata import version
import math
from pathlib import Path
import re

from fractions import Fraction

ANALYSIS_RATE = 16000
PROTOCOL = "stemlab-speech-diarization-v1"

BACKEND = 'sherpa-onnx-offline-diarization'
MAX_SEGMENTS = 4000
HEX = re.compile(r'[0-9a-f]{64}')


def _digest(path):
    h = hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024*1024), b''):
            h.update(chunk)
    return h.hexdigest()


def _pinned_file(path, expected):
    path = Path(path)
    if (not path.is_absolute() or path.is_symlink() or getattr(path, "is_junction", lambda: False)()
            or not path.is_file() or path.suffix.lower() != '.onnx'
            or not isinstance(expected, str) or not HEX.fullmatch(expected)):
        raise ValueError('Require an explicit local ONNX file and pinned SHA-256')
    path = path.resolve(strict=True)
    if _digest(path) != expected:
        raise ValueError('Diarization model fingerprint mismatch')
    return path


class SherpaDiarizer:
    """Resident CPU backend, explicit local segmentation and embedding models.

    No embeddings, enrolled voices, names or cross-window matching exposed.
    Caller must serialize with other resource-intensive inference.
    """
    def __init__(self, segmentation, embedding, *, segmentation_sha256,
                 embedding_sha256, runtime_version, cluster_threshold=.5,
                 threads=2, progress=None):
        if (not isinstance(runtime_version, str) or not 1 <= len(runtime_version) <= 80
                or type(cluster_threshold) not in (float,int)
                or not math.isfinite(cluster_threshold) or not 0 < cluster_threshold <= 1
                or type(threads) is not int or not 1 <= threads <= 8):
            raise ValueError('Invalid explicit diarization runtime or clustering settings')
        if progress is not None:
            progress('Checking and loading pinned local speaker activity models')
        self.segmentation = _pinned_file(segmentation, segmentation_sha256)
        self.embedding = _pinned_file(embedding, embedding_sha256)
        if self.segmentation == self.embedding:
            raise ValueError('Use distinct segmentation and embedding models')
        if version('sherpa-onnx') != runtime_version:
            raise ValueError('Installed diarization runtime differs from pinned version')
        import sherpa_onnx as api
        config = api.OfflineSpeakerDiarizationConfig(
            segmentation=api.OfflineSpeakerSegmentationModelConfig(
                pyannote=api.OfflineSpeakerSegmentationPyannoteModelConfig(
                    model=str(self.segmentation), window_shift_ratio=.1),
                num_threads=threads, provider='cpu', debug=False),
            embedding=api.SpeakerEmbeddingExtractorConfig(
                model=str(self.embedding), num_threads=threads, provider='cpu', debug=False),
            clustering=api.FastClusteringConfig(num_clusters=-1, threshold=cluster_threshold),
            min_duration_on=0., min_duration_off=0.)
        if not config.validate():
            raise ValueError('Invalid local diarization model configuration')
        self.backend = api.OfflineSpeakerDiarization(config)
        if self.backend.sample_rate != ANALYSIS_RATE:
            raise ValueError('Diarization backend must use the shared 16 kHz clock')
        self.provenance = {'backend':BACKEND, 'version':runtime_version,
                           'segmentation_sha256':segmentation_sha256,
                           'embedding_sha256':embedding_sha256,
                           'cluster_threshold':float(cluster_threshold),
                           'threads':threads, 'device':'cpu'}
        self._check_models()

    def _check_models(self):
        if version("sherpa-onnx") != self.provenance["version"]:
            raise ValueError("Installed diarization runtime differs from pinned version")
        _pinned_file(self.segmentation,self.provenance['segmentation_sha256'])
        _pinned_file(self.embedding,self.provenance['embedding_sha256'])

    def score(self, signal):
        import numpy as np
        samples = np.asarray(signal,dtype=np.float32)
        if (samples.ndim != 1 or not 0 < len(samples) <= 90*ANALYSIS_RATE
                or not np.isfinite(samples).all() or np.max(np.abs(samples)) > 1):
            raise ValueError('Expected bounded normalized mono 16 kHz PCM')
        self._check_models()
        result = self.backend.process(samples).sort_by_start_time()
        rows = []
        for segment in result:
            if len(rows) >= MAX_SEGMENTS:
                raise ValueError('Diarization segment count exceeds limit')
            rows.append({'start':float(segment.start), 'end':float(segment.end),
                         'speaker':segment.speaker})
        self._check_models()
        activity_intervals(rows, len(samples))
        return rows, validate_provenance(self.provenance)


def activity_intervals(segments, analysis_frames, *, rate=ANALYSIS_RATE, start=0, frames=None):
    """Partition the entire source interval into predicted activity intervals.

    Outward rounding retains short overlap. A gap means no detected activity,
    not proven silence. Duplicate same-speaker regions do not create overlap.
    Anonymous labels are assigned only within this exact analysis.
    """
    if frames is None:
        frames = analysis_frames if rate == ANALYSIS_RATE else None
    if (type(rate) is not int or not 8000 <= rate <= 192000
            or type(start) is not int or start < 0 or type(frames) is not int or frames <= 0
            or type(analysis_frames) is not int
            or analysis_frames <= 0
            or abs(analysis_frames*rate-frames*ANALYSIS_RATE)>rate
            or not isinstance(segments,list) or len(segments)>MAX_SEGMENTS):
        raise ValueError('Invalid diarization clock or bounded result')
    end = start + frames
    events = defaultdict(list)
    events[start]
    events[end]
    labels = {}
    mapped = []
    for segment in segments:
        if not isinstance(segment,dict) or set(segment) != {'start','end','speaker'}:
            raise ValueError('Invalid speaker activity segment')
        a,b,s = (segment[k] for k in ('start','end','speaker'))
        if (any(type(v) not in (float,int) or not math.isfinite(v) for v in (a,b))
                or type(s) is not int or not 0 <= s < MAX_SEGMENTS):
            raise ValueError('Invalid speaker activity values')
        lo, hi = Fraction(str(a))*rate, Fraction(str(b))*rate
        if not 0 <= Fraction(str(a))*ANALYSIS_RATE < Fraction(str(b))*ANALYSIS_RATE <= analysis_frames:
            raise ValueError("Speaker interval outside analysis clock")
        lo, hi = start+math.floor(lo), start+math.ceil(hi)
        if not start <= lo < hi <= end:
            raise ValueError("Speaker interval outside source clock")
        mapped.append((lo,hi,s))
    for lo,hi,s in sorted(mapped):
        label = labels.setdefault(s,f'speaker-{len(labels):04d}')
        events[lo].append((label,1))
        events[hi].append((label,-1))
    active = Counter()
    result = []
    positions = sorted(events)
    for a,b in zip(positions,positions[1:]):
        for label,change in events[a]:
            active[label] += change
        speakers = sorted(k for k,v in active.items() if v>0)
        if result and result[-1]['speakers']==speakers:
            result[-1]['end']=b
        else:
            result.append({'start':a,'end':b,'speakers':speakers,
                           'activity':('overlap-detected' if len(speakers)>1 else
                                       'single-cluster-detected' if speakers else 'no-activity-detected')})
    return result


def validate_provenance(provenance):
    """Validate the closed, non-identifying provider metadata schema."""
    fields = {'backend','version','segmentation_sha256','embedding_sha256',
              'cluster_threshold','threads','device'}
    if (not isinstance(provenance,dict) or set(provenance)!=fields
            or provenance['backend']!=BACKEND or provenance['device']!='cpu'
            or not isinstance(provenance['version'],str) or not 1<=len(provenance['version'])<=80
            or type(provenance['threads']) is not int or not 1<=provenance['threads']<=8
            or type(provenance['cluster_threshold']) not in (int,float)
            or not math.isfinite(provenance['cluster_threshold']) or not 0<provenance['cluster_threshold']<=1
            or any(not isinstance(v,str) or not HEX.fullmatch(v) for v in
                   (provenance['segmentation_sha256'],provenance['embedding_sha256']))):
        raise ValueError('Invalid diarization provenance')
    return dict(provenance)
