import numpy as np
import pytest
from scipy.signal import resample_poly

from stemlab.recording_fingerprint import fingerprint, compare, RATE


def signal(seed, seconds=9):
    rng = np.random.default_rng(seed)
    # Vary filtered noise across time, not a recording of a person.
    chunks = []
    for _ in range(seconds*20):
        x = rng.normal(size=RATE//20)
        spec = np.fft.rfft(x)
        centre = rng.integers(10, 160)
        spec *= np.exp(-((np.arange(len(spec))-centre)/30)**2)
        chunks.append(np.fft.irfft(spec))
    return np.concatenate(chunks)*.18


def pcm(x):
    return (np.clip(x,-.99,.99)*32768).astype('<i2').tobytes()


def test_shifted_gain_resampled_recording():
    x = signal(1)
    a = fingerprint(pcm(x), RATE, 1)
    crop = resample_poly(x[2*RATE:7*RATE]*.6, 3, 2)
    b = fingerprint(pcm(crop), 24000, 1)
    result = compare(a,b)
    assert result['status']=='suspected-reuse'
    assert abs(result['left_start_seconds']-result['right_start_seconds']-2)<.05
    assert compare(b,a)['status']=='suspected-reuse'


def test_distinct_audio_and_no_silence_match():
    a = fingerprint(pcm(signal(1)), RATE, 1)
    b = fingerprint(pcm(signal(2)), RATE, 1)
    assert compare(a,b)['status']=='no-match-detected'
    silence = fingerprint(bytes(4*RATE*2), RATE, 1)
    assert compare(silence,silence)['status']=='inconclusive'
    assert compare(a,silence)['status']=='inconclusive'


def test_stereo_and_input_bounds():
    x = signal(3)
    mono = fingerprint(pcm(x), RATE, 1)
    stereo = fingerprint(pcm(np.stack((x,-x),axis=1)), RATE, 2)
    assert compare(mono,stereo)['status']=='suspected-reuse'
    with pytest.raises(ValueError):
        fingerprint(b'bad', RATE, 1)
    with pytest.raises(ValueError):
        fingerprint(bytes(91*RATE*2), RATE, 1)


def test_off_grid_mp3_copy(tmp_path):
    import shutil
    import subprocess
    ffmpeg = shutil.which('ffmpeg')
    if ffmpeg is None:
        pytest.skip('FFmpeg not installed')
    x = signal(123)
    p = tmp_path/'copy.mp3'
    try:
        subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-f','s16le','-ar',str(RATE),
                        '-ac','1','-i','pipe:0','-codec:a','libmp3lame','-b:a','48k',str(p)],
                       input=pcm(x[2*RATE+112:7*RATE+112]),check=True,timeout=30,capture_output=True)
    except subprocess.CalledProcessError:
        pytest.skip('Local FFmpeg lacks MP3 encoder')
    raw = subprocess.check_output([ffmpeg,'-hide_banner','-loglevel','error','-i',str(p),
                                   '-ar',str(RATE),'-ac','1','-f','s16le','pipe:1'],timeout=30)
    result = compare(fingerprint(pcm(x),RATE,1),fingerprint(raw,RATE,1))
    assert result['status']=='suspected-reuse'
    assert abs(result['left_start_seconds']-result['right_start_seconds']-2.007)<.05


def test_constant_tone_inconclusive():
    x = .5*np.sin(np.arange(4*RATE)*2*np.pi*440/RATE)
    f = fingerprint(pcm(x),RATE,1)
    assert compare(f,f)['status']=='inconclusive'
