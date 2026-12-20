"""The opt-in detector uses local weights and produces source-bound estimates."""
import hashlib
import json
import wave

from typer.testing import CliRunner

from stemlab.beats.beatthis import BeatThisBackend
from stemlab.cli import app
from stemlab.types import BeatResult


def test_beat_this_comparison_uses_explicit_device_and_binds_source(tmp_path, monkeypatch):
    source = tmp_path / "click track.wav"
    with wave.open(str(source), "wb") as wav:
        wav.setparams((1, 2, 8000, 0, "NONE", "PCM"))
        wav.writeframes(bytes(80000))
    seen = []

    def detect(self, audio, output, stems=None):
        assert not self.bootstrap_external
        assert audio == source.resolve()
        seen.append(self.device)
        return BeatResult("beat_this", [i / 2 for i in range(11)], [0.0, 2.0, 4.0, 5.0], 120,
                          {"device": self.device, "checkpoint_sha256": "b" * 64})

    monkeypatch.setattr(BeatThisBackend, "analyze", detect)
    report = tmp_path / "rhythm.json"
    args = ["compare-beats", "--beat-this", f"reference={source}", "--beat-this-device", "cpu",
            "--output", str(report)]
    runner = CliRunner()
    result = runner.invoke(app, args)
    assert result.exit_code == 0, result.output
    payload = json.loads(report.read_bytes())["source_reports"][0]
    metadata = payload["input"]["metadata"]
    assert metadata["source_sha256"] == hashlib.sha256(source.read_bytes()).hexdigest()
    assert metadata["native_execution"] == {"detector": "beat_this", "device": "cpu",
                                           "checkpoint_sha256": "b" * 64,
                                           "sample_rate": 8000, "channels": 1, "frames": 40000,
                                           "outside_source_samples": {"beats": [5.0], "downbeats": [5.0]}}
    assert payload["hypotheses"][0]["downbeats"] == [0, 2, 4]
    assert payload["hypotheses"][0]["grid_seconds"][-1] == 4.5
    assert not payload["hypotheses"][0]["beats_are_observed"]
    assert seen == ["cpu"]
    assert runner.invoke(app, args).exit_code == 2 and seen == ["cpu"]


def test_beat_this_rejects_changed_audio_and_keeps_no_completed_report(tmp_path, monkeypatch):
    source = tmp_path / "click.wav"
    with wave.open(str(source), "wb") as wav:
        wav.setparams((1, 2, 8000, 0, "NONE", "PCM"))
        wav.writeframes(bytes(80000))

    def detect(self, audio, output, stems=None):
        assert self.device == "cuda" and not self.bootstrap_external
        audio.write_bytes(audio.read_bytes()[:-1] + b"z")
        return BeatResult("beat_this", [0., 1.], [0.], 60, {"device": self.device})

    monkeypatch.setattr(BeatThisBackend, "analyze", detect)
    report = tmp_path / "rhythm.json"
    result = CliRunner().invoke(app, ["compare-beats", "--beat-this", f"reference={source}",
                                     "--output", str(report)])
    assert result.exit_code == 2 and "changed during Beat This" in result.output
    assert not report.exists()
