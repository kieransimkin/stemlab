import hashlib
import json
import subprocess
import wave
import zipfile
from pathlib import Path

import pytest

from stemlab import wizard


def test_setup_plan_is_selection_scoped():
    assert wizard.setup_plan({"make_spectrograms"}, [], False) == ([], [])
    extras, targets = wizard.setup_plan({"run_beats", "run_vamp"}, ["scnet_xl_ihf"], True)
    assert extras == ["beats", "server"]
    assert targets == ["scnet", "beat-this", "beatnet", "beat-transformer", "vamp"]


def test_aligner_receives_lyrics_not_the_input_path(tmp_path):
    lyrics = tmp_path / "lyrics.txt"
    lyrics.write_text("One two three", encoding="utf-8-sig")
    original = {"evidence_canonical_text": str(lyrics)}
    assert wizard.read_settings(original)["evidence_canonical_text"] == "One two three"
    assert original["evidence_canonical_text"] == str(lyrics)


def test_zip_never_replaces_existing_result(tmp_path):
    results = tmp_path / "results"
    results.mkdir()
    (results / "analysis.json").write_text("{}")
    archive = tmp_path / "out.zip"
    wizard.archive_results(results, archive)
    original = archive.read_bytes()
    with pytest.raises(FileExistsError):
        wizard.archive_results(results, archive)
    assert archive.read_bytes() == original


def test_cancelled_export_never_exposes_partial_zip(tmp_path):
    flag = tmp_path / "cancel"
    flag.touch()
    target = tmp_path / "master.zip"
    with pytest.raises(InterruptedError):
        wizard.archive_results(tmp_path, target, flag)
    assert not target.exists()


def test_real_bootstrap_download_reports_bytes(tmp_path, monkeypatch, capsys):
    from stemlab.bootstrap import _download

    source = tmp_path / "fixture.bin"
    source.write_bytes(b"StemLab download fixture")
    target = tmp_path / "models" / "fixture.bin"
    monkeypatch.setenv("STEMLAB_DOWNLOAD_PROGRESS", "1")
    _download(source.as_uri(), target)
    assert target.read_bytes() == source.read_bytes()
    assert "Downloaded fixture.bin: 24 bytes" in capsys.readouterr().out


def test_master_only_pipeline_and_viewer(tmp_path, monkeypatch):
    pytest.importorskip("soundfile")
    pytest.importorskip("torch")
    from stemlab.codex.timeline import TimelineEvidence

    source = tmp_path / "master.wav"
    with wave.open(str(source), "wb") as audio:
        audio.setparams((1, 2, 16000, 0, "NONE", ""))
        audio.writeframes(b"\x00\x00" * 16000)
    archive = tmp_path / "master.zip"
    source_root = Path(wizard.__file__).resolve().parents[1]
    monkeypatch.setenv("PYTHONPATH", str(source_root))
    spec = dict(master=str(source), selected=["make_spectrograms"], models=[], install=False,
                viewer=False, midi=[], evidence=[], device="cpu", settings={})
    messages = []
    results = wizard.run_job(spec, tmp_path, archive, messages.append)
    with zipfile.ZipFile(archive) as bundle:
        report = json.loads(bundle.read("analysis.json"))
        assert not report["models"] and not report["errors"]
        assert bundle.read("input/master.wav") == source.read_bytes()
        assert "spectrograms/master.png" in bundle.namelist()
        assert bundle.testzip() is None
    assert TimelineEvidence(tmp_path, results.name).digest == report["source"]["sha256"]
    assert messages[-1] == "Writing ZIP archive"


@pytest.mark.parametrize("suffix,codec", [
    ("MP3", "libmp3lame"), ("ogg", "libvorbis"), ("flac", "flac"),
    ("opus", "libopus"), ("aiff", "pcm_s16be"), ("m4a", "alac"),
    ("aac", "aac"), ("wma", "wmav2"), ("webm", "libopus"),
])
def test_import_preserves_original_and_decodes_audio(tmp_path, suffix, codec):
    import imageio_ffmpeg
    import soundfile as sf

    source = tmp_path / f"test recording.{suffix}"
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-f", "lavfi",
                    "-i", "sine=frequency=440:duration=0.25", "-c:a", codec, str(source)],
                   check=True)
    assert wizard.supported_master(source)
    results = tmp_path / "job" / "analysis"
    decoded = wizard.prepare_master(source, results, lambda _: None)
    samples, rate = sf.read(decoded)
    assert len(samples) / rate >= 0.2 and samples.max() > 0.01
    manifest = json.loads((results / "source-import.json").read_text())
    assert (results / manifest["original"]).read_bytes() == source.read_bytes()
    assert manifest["sha256"] == hashlib.sha256(source.read_bytes()).hexdigest()
    assert manifest["decoded_sha256"] == hashlib.sha256(decoded.read_bytes()).hexdigest()


def test_corrupt_audio_input(tmp_path):
    source = tmp_path / "invalid.mp3"
    source.write_bytes(b"broken audio")
    with pytest.raises(ValueError, match="Cannot decode audio"):
        wizard.prepare_master(source, tmp_path / "job" / "analysis", lambda _: None)
