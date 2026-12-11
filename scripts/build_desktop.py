"""Assemble an offline desktop payload for the native CI host."""
import argparse
import ast
import hashlib
import json
import os
import platform
import shutil
import subprocess
import sys
import tarfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACKAGING = ROOT / "packaging" / "desktop"
PYTHON_RELEASE = "20261210"
PYTHON_VERSION = "3.11.18"
PYTHON_BUILDS = {
    ("win32", "amd64"): ("x86_64-pc-windows-msvc", "3ae97a48d5b9b1a05f694c675534a56e0059985323475b3a8ec6fa9763320f77"),
    ("linux", "x86_64"): ("x86_64-unknown-linux-gnu", "88e3f2077fca138a7e2597db18f18e73d33a5bcc8baf16fd086ca6674f60fb4d"),
    ("darwin", "arm64"): ("aarch64-apple-darwin", "67c871fab516594ccd6ac62086b4b5ed11c160d02ffe94ae7b0669cf84f164a6"),
}
RUNTIME_URL = "https://github.com/AppImage/type2-runtime/releases/download/20251108/runtime-x86_64"
RUNTIME_HASH = "2fca8b443c92510f1483a883f60061ad09b46b978b2631c807cd873a47ec260d"


def fetch(url, destination, expected):
    with urllib.request.urlopen(url, timeout=120) as source, destination.open("wb") as out:
        shutil.copyfileobj(source, out)
    with destination.open("rb") as data:
        if hashlib.file_digest(data, "sha256").hexdigest() != expected:
            raise ValueError(f"Digest mismatch: {destination.name}")


def version():
    tree = ast.parse((ROOT / "src/stemlab/__init__.py").read_text(encoding="utf-8"))
    return next(ast.literal_eval(n.value) for n in tree.body if isinstance(n, ast.Assign)
                and any(isinstance(t, ast.Name) and t.id == "__version__" for t in n.targets))


def build(payload, output):
    ver = version()
    ref = os.environ.get("GITHUB_REF", "")
    if ref.startswith("refs/tags/") and ref != f"refs/tags/v{ver}":
        raise ValueError(f"Tag {ref} disagrees with package version {ver}")
    triplet, sha = PYTHON_BUILDS[sys.platform, platform.machine().lower()]
    payload.mkdir(parents=True)
    output.mkdir(parents=True, exist_ok=True)
    tmp = payload.parent
    filename = f"cpython-{PYTHON_VERSION}%2B{PYTHON_RELEASE}-{triplet}-install_only_stripped.tar.gz"
    archive = tmp / "python.tar.gz"
    fetch(f"https://github.com/astral-sh/python-build-standalone/releases/download/{PYTHON_RELEASE}/{filename}",
          archive, sha)
    with tarfile.open(archive) as bundle:
        bundle.extractall(payload, filter="data")
    binary = payload / "python" / ("python.exe" if os.name == "nt" else "bin/python3")
    wheels = payload / "wheels"
    wheels.mkdir()
    pip = [str(binary), "-I", "-m", "pip"]
    subprocess.run([*pip, "wheel", "--no-deps", "-w", str(wheels), str(ROOT)], check=True)
    wheel, = wheels.glob("danceflow_stemlab-*.whl")
    # Resolve both audio wheels as a matched pair. CPU builds keep Linux and Windows CUDA-free.
    audio = ["torch==2.11.0", "torchaudio==2.11.0"]
    index = [] if sys.platform == "darwin" else ["--index-url", "https://download.pytorch.org/whl/cpu"]
    subprocess.run([*pip, "download", "--only-binary=:all:", "--no-deps", *index,
                    "-d", str(wheels), *audio], check=True)
    torch_wheels = [str(next(wheels.glob(name + "-*.whl"))) for name in ("torch", "torchaudio")]
    subprocess.run([*pip, "wheel", "-w", str(wheels), str(wheel) + "[server]", *torch_wheels], check=True)
    revision = subprocess.check_output(["git", "rev-parse", "--short=12", "HEAD"], cwd=ROOT, text=True).strip()
    (payload / "desktop.json").write_text(json.dumps({"version": ver, "build": f"{ver}-{revision}"}))
    for source in (PACKAGING / "bootstrap.py", ROOT / "scripts/smoke_analysis_wizard.py", ROOT / "LICENSE"):
        shutil.copy2(source, payload / source.name)
    if sys.platform == "win32":
        subprocess.run(["iscc", f"/DVersion={ver}", f"/DPayload={payload}", f"/O{output}",
                        str(PACKAGING / "windows.iss")], check=True)
    elif sys.platform == "darwin":
        import plistlib
        contents = tmp / "package/Applications/StemLab.app/Contents"
        contents.mkdir(parents=True)
        shutil.move(str(payload), contents / "Resources")
        (contents / "MacOS").mkdir()
        launcher = contents / "MacOS/StemLab"
        launcher.write_text('#!/bin/sh\nroot="$(dirname "$0")/../Resources"\nexec "$root/python/bin/python3" -I "$root/bootstrap.py" "$@"\n')
        launcher.chmod(0o755)
        (contents / "Info.plist").write_bytes(plistlib.dumps({
            "CFBundleIdentifier": "uk.co.kieransimkin.stemlab", "CFBundleName": "StemLab",
            "CFBundleExecutable": "StemLab", "CFBundlePackageType": "APPL",
            "CFBundleShortVersionString": ver, "CFBundleVersion": ver,
        }))
        subprocess.run(["pkgbuild", "--root", str(tmp / "package"), "--install-location", "/",
                        "--identifier", "uk.co.kieransimkin.stemlab.desktop", "--version", ver,
                        str(output / f"StemLab-{ver}-macOS-arm64.pkg")], check=True)
    else:
        app = tmp / "AppDir"
        app.mkdir()
        shutil.move(str(payload), app / "stemlab")
        launcher = app / "AppRun"
        launcher.write_text('#!/bin/sh\nroot="$(dirname "$(readlink -f "$0")")/stemlab"\nexec "$root/python/bin/python3" -I "$root/bootstrap.py" "$@"\n')
        launcher.chmod(0o755)
        (app / "stemlab.desktop").write_text("[Desktop Entry]\nType=Application\nName=StemLab\nExec=AppRun\nIcon=stemlab\nCategories=AudioVideo;Audio;\n")
        shutil.copy2(ROOT / "docs/branding/logo.png", app / "stemlab.png")
        (app / ".DirIcon").symlink_to("stemlab.png")
        image = output / f"StemLab-{ver}-linux-x86_64.AppImage"
        fetch(RUNTIME_URL, image, RUNTIME_HASH)
        squash = tmp / "payload.squashfs"
        subprocess.run(["mksquashfs", str(app), str(squash), "-noappend", "-all-root", "-comp", "zstd"], check=True)
        with image.open("ab") as target, squash.open("rb") as source:
            shutil.copyfileobj(source, target)
        image.chmod(0o755)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--payload", type=Path, default=Path("build/desktop/payload"))
    parser.add_argument("--output", type=Path, default=Path("dist-desktop"))
    args = parser.parse_args()
    build(args.payload.resolve(), args.output.resolve())
