import hashlib
import sys
from types import SimpleNamespace

import pytest
from stemlab import speech_quality as sq


def provenance():
    return dict(backend=sq.BACKEND,version='fixture',model_sha256='a'*64,
                device='cpu',hop_seconds=3,threads=2)


def rows(frames):
    raw={'SIG':3.,'BAK':4.,'OVRL':2.5}
    return [dict(start_sample=a,end_sample=b,raw=raw,mos=sq.estimates(raw))
            for a,b in sq.bounds(frames)]


def test_contexts_cover_tail_without_repetition():
    assert sq.bounds(sq.INPUT_FRAMES-1)==[]
    assert sq.bounds(sq.INPUT_FRAMES)==[(0,sq.INPUT_FRAMES)]
    contexts=sq.bounds(320000)
    assert contexts[0][0]==0 and contexts[-1][1]==320000
    assert all(b-a==sq.INPUT_FRAMES for a,b in contexts)
    assert all(a<c<b for (a,b),(c,d) in zip(contexts,contexts[1:]))


def test_reference_fits_preserve_axes():
    result=sq.estimates({'SIG':3.,'BAK':4.,'OVRL':2.5})
    assert result==pytest.approx({'SIG':2.91200747,'BAK':3.93387302,'OVRL':2.4117943625})


def test_native_clock_and_unknown_short_audio():
    n=320001
    rate=44100
    frames=round(n*rate/16000)
    out=sq.native_intervals(rows(n),n,provenance(),rate=rate,start=123,frames=frames)
    assert out[0]['start']==123 and out[-1]['end']==123+frames
    assert out[0]['end']>out[1]['start']
    assert sq.native_intervals([],16000,provenance())==[]


@pytest.mark.parametrize('change',['gap','wrong-fit','nan','extra','wrong-clock'])
def test_malformed_evidence_rejected(change):
    n=320000
    data=rows(n)
    if change=='gap':
        data.pop(0)
    elif change=='wrong-fit':
        data[0]['mos']['SIG']=5.
    elif change=='nan':
        data[0]['raw']={**data[0]['raw'],'SIG':float('nan')}
    elif change=='extra':
        data[0]['speaker']='unwanted'
    with pytest.raises(ValueError):
        sq.native_intervals(data,n,provenance(),frames=n-10 if change=='wrong-clock' else n)


def test_real_array_path_with_injected_onnx(tmp_path,monkeypatch):
    np=pytest.importorskip('numpy')
    model=tmp_path/'sig_bak_ovr.onnx'
    model.write_bytes(b'fixture')
    pin=hashlib.sha256(b'fixture').hexdigest()
    calls=[]
    monkeypatch.setattr(sq,'version',lambda _: 'fixture')
    class Session:
        def __init__(self,data,sess_options,providers):
            assert data==b'fixture' and providers==['CPUExecutionProvider']
            assert sess_options.intra_op_num_threads==2
        def get_providers(self):
            return ['CPUExecutionProvider']
        def get_inputs(self):
            return [SimpleNamespace(name='input_1',type='tensor(float)',shape=[1,144160])]
        def get_outputs(self):
            return [SimpleNamespace(type='tensor(float)',shape=[1,3])]
        def run(self,outputs,inputs):
            a=inputs['input_1']
            assert a.shape==(1,144160) and a.dtype==np.float32
            calls.append(a.copy())
            return [np.array([[3.,4.,2.5]],dtype=np.float32)]
    monkeypatch.setitem(sys.modules,'onnxruntime',SimpleNamespace(SessionOptions=SimpleNamespace,InferenceSession=Session))
    with pytest.raises(ValueError,match='SHA-256'):
        sq.DNSMOSQuality(model,model_sha256='0'*64,runtime_version='fixture')
    with pytest.raises(ValueError,match='pinned version'):
        sq.DNSMOSQuality(model,model_sha256=pin,runtime_version='wrong')
    p=sq.DNSMOSQuality(model,model_sha256=pin,runtime_version='fixture')
    assert p.score(np.zeros(16000))[0]==[] and not calls
    x=np.linspace(-.8,.8,320001,dtype=np.float32)
    result,meta=p.score(x)
    assert len(calls)==len(result)==len(sq.bounds(len(x)))
    assert np.array_equal(calls[-1][0],x[-sq.INPUT_FRAMES:])
    assert meta['model_sha256']==pin
    with pytest.raises(ValueError,match='normalized'):
        p.score(np.array([float('nan')]))
    model.write_bytes(b'changed')
    with pytest.raises(ValueError,match='SHA-256'):
        p.score(x)
