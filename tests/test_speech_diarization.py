import hashlib
import sys
from types import SimpleNamespace

import pytest
from stemlab import speech_diarization as sd


def segment(a,b,s):
    return {'start':a,'end':b,'speaker':s}


def test_native_partition():
    rows=sd.activity_intervals([segment(1,2.5,9),segment(.5,2,7),segment(.7,1.5,7)],64000,rate=44100,start=100,frames=176400)
    assert [r['activity'] for r in rows]==['no-activity-detected','single-cluster-detected','overlap-detected','single-cluster-detected','no-activity-detected']
    assert [(r['start']-100,r['end']-100) for r in rows]==[(0,22050),(22050,44100),(44100,88200),(88200,110250),(110250,176400)]
    assert rows[2]['speakers']==['speaker-0000','speaker-0001']


def test_empty_detection():
    assert sd.activity_intervals([],16000)==[{'start':0,'end':16000,'speakers':[],'activity':'no-activity-detected'}]


@pytest.mark.parametrize('row',[segment(-.01,1,0),segment(1,1,0),segment(0,1.01,0),segment(0,.5,True),segment(0,float('nan'),0),{'start':0,'end':.5,'speaker':0,'embedding':[1]}])
def test_bad_segments(row):
    with pytest.raises(ValueError):
        sd.activity_intervals([row],16000)


def test_pinned_cpu_backend_and_model_change(tmp_path,monkeypatch):
    np=pytest.importorskip('numpy')
    seg=tmp_path/'seg.onnx'
    emb=tmp_path/'emb.onnx'
    seg.write_bytes(b'seg')
    emb.write_bytes(b'emb')
    params=dict(segmentation_sha256=hashlib.sha256(b'seg').hexdigest(),
                embedding_sha256=hashlib.sha256(b'emb').hexdigest(),runtime_version='fixture')
    monkeypatch.setattr(sd,'version',lambda _: 'fixture')
    seen=[]
    def build_config(**kwargs):
        return SimpleNamespace(**kwargs,validate=lambda:True)
    class Backend:
        sample_rate=16000
        def __init__(self,cfg):
            seen.append(cfg)
        def process(self,samples):
            assert samples.dtype==np.float32 and len(samples)==16000
            return SimpleNamespace(sort_by_start_time=lambda:[SimpleNamespace(start=0.,end=.5,speaker=3)])
    api=SimpleNamespace(OfflineSpeakerDiarizationConfig=build_config,
        OfflineSpeakerSegmentationModelConfig=build_config,OfflineSpeakerSegmentationPyannoteModelConfig=build_config,
        SpeakerEmbeddingExtractorConfig=build_config,FastClusteringConfig=build_config,OfflineSpeakerDiarization=Backend)
    monkeypatch.setitem(sys.modules,'sherpa_onnx',api)
    with pytest.raises(ValueError,match='fingerprint'):
        sd.SherpaDiarizer(seg,emb,**{**params,'embedding_sha256':'0'*64})
    with pytest.raises(ValueError,match='runtime'):
        sd.SherpaDiarizer(seg,emb,**{**params,'runtime_version':'different'})
    provider=sd.SherpaDiarizer(seg,emb,**params)
    assert seen[0].segmentation.provider==seen[0].embedding.provider=='cpu'
    assert seen[0].clustering.num_clusters==-1 and seen[0].min_duration_off==0
    rows,meta=provider.score(np.zeros(16000))
    assert rows==[segment(0.,.5,3)] and meta['embedding_sha256']==params['embedding_sha256']
    with pytest.raises(ValueError,match='normalized'):
        provider.score(np.array([float('nan')]))
    emb.write_bytes(b'changed')
    with pytest.raises(ValueError,match='fingerprint'):
        provider.score(np.zeros(16000))
