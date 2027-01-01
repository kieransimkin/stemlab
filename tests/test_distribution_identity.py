from pathlib import Path
import json
import re

try:
    import tomllib
except ModuleNotFoundError:  # Python 3.10
    import tomli as tomllib

import stemlab


def test_stemlab_stable_identity():
    root = Path(__file__).resolve().parents[1]
    pyproject = tomllib.loads((root / "pyproject.toml").read_text(encoding="utf-8"))
    readme = (root / "README.md").read_text(encoding="utf-8")

    project = pyproject["project"]
    assert project["name"] == "danceflow-stemlab"
    assert project["scripts"]["stemlab"] == "stemlab.cli:app"
    assert "version" in project["dynamic"]
    assert "version" not in project
    assert re.fullmatch(r"\d+\.\d+\.\d+", stemlab.__version__)
    for manifest in ("plugins/stemlab/plugin.json", "plugins/stemlab/.codex-plugin/plugin.json"):
        metadata = json.loads((root / manifest).read_text(encoding="utf-8"))
        assert metadata["version"] == stemlab.__version__
    assert "beat-this>=1.1.0" in project["optional-dependencies"]["beats"]
    assert any(dep.startswith("madmom-prebuilt==0.17.post1") for dep in project["optional-dependencies"]["beats"])
    assert "BeatNet" not in project["optional-dependencies"]["beats"]
    assert "BeatNet" not in project["optional-dependencies"]["all"]

    assert readme.startswith("# StemLab")
    assert "canonical project name is **StemLab**" in readme
    assert "pip install danceflow-stemlab" in readme
    assert "DanceFlow" in readme
    assert "DanceMoves" in readme
    assert "https://kieransimkin.co.uk/my-songs/" in readme
    assert pyproject["project"]["urls"]["My Songs portfolio"] == "https://kieransimkin.co.uk/my-songs/"


def test_whisper_pyav_compatibility_constraints_cover_all_install_routes():
    root=Path(__file__).resolve().parents[1]
    from packaging.requirements import Requirement
    extras=tomllib.loads((root/"pyproject.toml").read_text(encoding="utf-8"))["project"]["optional-dependencies"]
    for name in ("speech","lyric-alignment","all"):
        av=[Requirement(x) for x in extras[name] if Requirement(x).name=="av"]
        for python_version in ("3.10","3.11","3.12","3.13","3.14"):
            selected=[r for r in av if r.marker is None or r.marker.evaluate({"python_version":python_version})]
            assert len(selected)==1 and not selected[0].specifier.contains("19.1.0")
            if python_version!="3.10":
                assert selected[0].specifier.contains("18.1.1")
                assert not selected[0].specifier.contains("18.1.0")
    lock=(root/"docker/requirements.lock.txt").read_text(encoding="utf-8")
    assert "faster-whisper==1.2.1" in lock and "av==18.1.1" in lock
    assert "check_whisper_decode.py" in (root/"docker/verify-environment.sh").read_text(encoding="utf-8")
