"""A trusted host can configure workers without accepting executable paths over MCP."""
import json
from pathlib import Path
import sys

import pytest

from stemlab.analysis.evidence import EvidenceConfig
from stemlab.codex.tasks import evidence_options


def inventory(tmp_path, monkeypatch, **entry):
    checkpoint = tmp_path/"checkpoint"
    checkpoint.mkdir()
    document = {"schema":"stemlab.local-backend-inventory.v1", "evidence": {
        "parakeet_ctc": {"python":sys.executable, "model_path":str(checkpoint),
            "dependency_status":"import_and_closure_verified", **entry}}}
    path = tmp_path/"host.json"
    path.write_text(json.dumps(document),encoding="utf-8")
    monkeypatch.setenv("STEMLAB_PROJECT_BACKENDS",str(path))
    return path, checkpoint


def test_host_defaults_reach_api_and_mcp_configuration(tmp_path, monkeypatch):
    _, checkpoint = inventory(tmp_path,monkeypatch)
    options = evidence_options(models=["parakeet_ctc"],device="cpu")
    config = EvidenceConfig(models=tuple(options["models"]))
    assert config.backend_pythons == {"parakeet_ctc":sys.executable}
    assert config.model_paths == {"parakeet_ctc":str(checkpoint)}
    assert not config.allow_downloads
    assert "backend_pythons" not in options and "model_paths" not in options
    with pytest.raises(TypeError):
        evidence_options(models=["parakeet_ctc"],backend_pythons={"parakeet_ctc":"remote.exe"})


def test_only_selected_models_are_bound_and_explicit_overrides_win(tmp_path, monkeypatch):
    inventory(tmp_path,monkeypatch,dependency_status="pending")
    assert not EvidenceConfig(models=("swift_f0",)).backend_pythons
    pythons, paths = {"parakeet_ctc":sys.executable}, {"parakeet_ctc":str(tmp_path)}
    config = EvidenceConfig(models=("parakeet_ctc",),backend_pythons=pythons,model_paths=paths)
    assert config.backend_pythons == pythons and config.backend_pythons is not pythons
    assert config.model_paths == paths and config.model_paths is not paths
    with pytest.raises(ValueError,match="unavailable"):
        EvidenceConfig(models=("parakeet_ctc",))


@pytest.mark.parametrize("entry,match", [
    ({"python":"relative.exe"},"worker Python"),
    ({"python":None},"worker Python"),
    ({"model_path":"relative-checkpoint"},"checkpoint path"),
])
def test_host_paths_are_explicit_absolute_and_present(tmp_path, monkeypatch, entry, match):
    inventory(tmp_path,monkeypatch,**entry)
    with pytest.raises(ValueError,match=match):
        EvidenceConfig(models=("parakeet_ctc",))


def test_missing_malformed_and_oversized_host_inventory_fail(tmp_path,monkeypatch):
    path, _ = inventory(tmp_path,monkeypatch)
    path.write_text('{}',encoding="utf-8")
    with pytest.raises(ValueError,match="Invalid host"):
        EvidenceConfig(models=("parakeet_ctc",))
    path.write_bytes(b" "*(2*1024*1024+1))
    with pytest.raises(ValueError,match="2 MiB"):
        EvidenceConfig(models=("parakeet_ctc",))
    monkeypatch.setenv("STEMLAB_PROJECT_BACKENDS","relative.json")
    with pytest.raises(ValueError,match="absolute host"):
        EvidenceConfig(models=("parakeet_ctc",))
    assert not EvidenceConfig().backend_pythons  # An ordinary non-evidence job does not read it.


def test_no_host_inventory_preserves_explicit_config(monkeypatch):
    monkeypatch.delenv("STEMLAB_PROJECT_BACKENDS",raising=False)
    config = EvidenceConfig(models=("parakeet_ctc",))
    assert config.backend_pythons == config.model_paths == {}
    assert Path(sys.executable).is_file()


def test_mcp_job_uses_host_workers_without_remote_paths(tmp_path,monkeypatch):
    import wave
    from stemlab.analysis import evidence
    from stemlab.codex.tasks import run_evidence_scan

    _, checkpoint = inventory(tmp_path,monkeypatch)
    source = tmp_path/"voice.wav"
    with wave.open(str(source),"wb") as stream:
        stream.setparams((1,2,16000,0,"NONE","not compressed"))
        stream.writeframes(b"\x00\x01"*1600)
    (tmp_path/"lyrics.txt").write_text("Hello",encoding="utf-8")
    output = tmp_path/"job"
    output.mkdir()
    captured = {}
    def native(master, destination, *, config, **kwargs):
        captured.update(python=config.backend_pythons,paths=config.model_paths,text=config.canonical_text)
        return {"status":"completed","completed_count":1,"errors":[],"skipped":[]}
    monkeypatch.setattr(evidence,"analyze_evidence",native)
    result = run_evidence_scan(tmp_path,output,{"source_path":"voice.wav", "options":{
        "models":["parakeet_ctc"],"canonical_text_path":"lyrics.txt","device":"cpu"}})
    assert result["state"] == "completed"
    assert captured == {"python":{"parakeet_ctc":sys.executable},
                        "paths":{"parakeet_ctc":str(checkpoint)},"text":"Hello"}
