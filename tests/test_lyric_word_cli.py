import json

import pytest

from stemlab.word_alignment import reconcile


@pytest.mark.parametrize("complete", [False, True])
def test_cli_persists_word_gate_and_returns_held_status(tmp_path, complete):
    from typer.testing import CliRunner
    from stemlab.cli import app

    observations = [dict(word="one", start=1, end=1.2)]
    if complete:
        observations.append(dict(word="two", start=1.2, end=1.6))
    source, output = tmp_path / "words.json", tmp_path / "quality.json"
    source.write_text(json.dumps(reconcile("one two", observations, 3)), encoding="utf-8")
    result = CliRunner().invoke(app, ["lyric-word-check", str(source), "--output", str(output)])
    assert result.exit_code == (0 if complete else 2), result.output
    assert json.loads(output.read_text())["highlight_export_eligible"] is complete
