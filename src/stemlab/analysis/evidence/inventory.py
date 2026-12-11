"""Optional operator-owned worker defaults, never a remote tool argument."""
from __future__ import annotations

import json
import os
from pathlib import Path


def worker_defaults(models, backend_pythons, model_paths, *, family="evidence"):
    pythons, paths = dict(backend_pythons), dict(model_paths)
    configured = os.environ.get("STEMLAB_PROJECT_BACKENDS")
    if not configured or not models:
        return pythons, paths
    inventory = Path(configured).expanduser()
    if not inventory.is_absolute() or not inventory.is_file():
        raise ValueError("STEMLAB_PROJECT_BACKENDS must name an existing absolute host inventory")
    if inventory.stat().st_size > 2 * 1024 * 1024:
        raise ValueError("Host worker inventory exceeds 2 MiB")
    document = json.loads(inventory.read_text(encoding="utf-8-sig"))
    if (not isinstance(document, dict)
            or document.get("schema") != "stemlab.local-backend-inventory.v1"
            or not isinstance(document.get(family), dict)):
        raise ValueError(f"Invalid host {family} worker inventory")
    for model in models:
        row = document[family].get(model)
        if row is None:
            continue
        if not isinstance(row, dict):
            raise ValueError(f"Invalid host inventory entry for {model}")
        if model not in pythons:
            if row.get("dependency_status") != "import_and_closure_verified":
                raise ValueError(f"Host worker unavailable for {model}: {row.get('dependency_status')}")
            python = row.get("python")
            if not isinstance(python, str) or not Path(python).is_absolute() or not Path(python).is_file():
                raise ValueError(f"Invalid host worker Python for {model}")
            pythons[model] = python
        if model not in paths and row.get("model_path"):
            checkpoint = row["model_path"]
            if (not isinstance(checkpoint, str) or not Path(checkpoint).is_absolute()
                    or not Path(checkpoint).exists()):
                raise ValueError(f"Invalid host checkpoint path for {model}")
            paths[model] = checkpoint
    return pythons, paths
