"""Prepare the packaged wizard in a writable local runtime, including from an AppImage."""
import json
import os
import platform
import queue
import shutil
import subprocess
import sys
import threading
from contextlib import contextmanager
from pathlib import Path

PAYLOAD = Path(__file__).resolve().parent
INFO = json.loads((PAYLOAD / "desktop.json").read_text(encoding="utf-8"))


def project_dir():
    if sys.platform == "win32":
        data = Path(os.environ["LOCALAPPDATA"])
    elif sys.platform == "darwin":
        data = Path.home() / "Library" / "Application Support"
    else:
        data = Path(os.environ.get("XDG_DATA_HOME", Path.home() / ".local/share"))
    return data / "StemLab"


@contextmanager
def setup_lock(path):
    # OS locks are released even if setup is interrupted.
    with path.open("a+b") as handle:
        if os.name == "nt":
            import msvcrt
            if not handle.tell():
                handle.write(b"0")
                handle.flush()
            handle.seek(0)
            msvcrt.locking(handle.fileno(), msvcrt.LK_NBLCK, 1)
        else:
            import fcntl
            fcntl.flock(handle.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        yield


def configure_tk(prefix):
    for folder in (prefix / "lib", prefix / "tcl"):
        for name, filename, variable in (("tcl", "init.tcl", "TCL_LIBRARY"),
                                         ("tk", "tk.tcl", "TK_LIBRARY")):
            matches = sorted(folder.glob(f"{name}*/{filename}"))
            if matches:
                os.environ[variable] = str(matches[-1].parent)


def prepare(runtime, notify):
    executable = runtime / ("python.exe" if os.name == "nt" else "bin/python3")
    ready = runtime / ".stemlab-ready"
    if ready.is_file():
        return executable
    runtime.parent.mkdir(parents=True, exist_ok=True)
    try:
        with setup_lock(runtime.parent / (runtime.name + ".lock")):
            if ready.is_file():
                return executable
            notify("Preparing private Python runtime…")
            shutil.copytree(PAYLOAD / "python", runtime, dirs_exist_ok=True, symlinks=os.name != "nt")
            # Install in the final location so generated scripts point to a stable Python.
            wheels = PAYLOAD / "wheels"
            args = [str(executable), "-I", "-m", "pip", "--isolated", "install",
                    "--disable-pip-version-check", "--no-index", "--no-cache-dir",
                    "--no-compile", "--force-reinstall", "--find-links", str(wheels),
                    "danceflow-stemlab[server]==" + INFO["version"]]
            notify("Installing bundled analysis and viewer packages…")
            with subprocess.Popen(args, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                  text=True, errors="replace", creationflags=getattr(
                                      subprocess, "CREATE_NO_WINDOW", 0)) as child:
                for line in child.stdout:
                    if line.strip():
                        notify(line.strip())
                if child.wait():
                    raise RuntimeError("Package setup failed. See the setup log.")
            ready.touch()
    except BlockingIOError as exc:
        raise RuntimeError("StemLab setup is already running for this build.") from exc
    return executable


def main():
    root = project_dir()
    runtime = root / "models" / "runtimes" / (INFO["build"] + "-" + platform.machine())
    root.mkdir(parents=True, exist_ok=True)
    os.chdir(root)
    os.environ.pop("PYTHONPATH", None)
    os.environ["PYTHONNOUSERSITE"] = "1"
    configure_tk(PAYLOAD / "python")
    smoke = sys.argv[1:] == ["--smoke-test"]
    # pythonw has no console. Keep both setup and the child test diagnostics.
    if smoke and os.name == "nt":
        sys.stdout = sys.stderr = (root / "desktop-smoke.log").open("w", encoding="utf-8", buffering=1)
    if smoke or (runtime / ".stemlab-ready").is_file():
        executable = prepare(runtime, print)
    else:
        import tkinter as tk
        from tkinter import ttk
        window = tk.Tk()
        window.title("Set up StemLab")
        status = tk.StringVar(value="Preparing StemLab for first use…")
        ttk.Label(window, textvariable=status, padding=16, wraplength=500).pack(fill="x")
        bar = ttk.Progressbar(window, mode="indeterminate", length=500)
        bar.pack(padx=16, pady=12)
        bar.start()
        events = queue.Queue()
        result = []
        log_path = root / ("setup-" + INFO["build"] + ".log")
        def install():
            try:
                with log_path.open("w", encoding="utf-8") as log:
                    def notify(message):
                        print(message, file=log, flush=True)
                        events.put(message)
                    result.append(prepare(runtime, notify))
                events.put(None)
            except Exception as exc:
                events.put(exc)
        def poll():
            while not events.empty():
                event = events.get_nowait()
                if event is None:
                    window.destroy()
                    return
                if isinstance(event, Exception):
                    bar.stop()
                    status.set(f"{event}\n{log_path}")
                    window.protocol("WM_DELETE_WINDOW", window.destroy)
                    ttk.Button(window, text="Close", command=window.destroy).pack(pady=8)
                    return
                status.set(event[:360])
            window.after(100, poll)
        window.protocol("WM_DELETE_WINDOW", lambda: None)
        threading.Thread(target=install, daemon=True).start()
        poll()
        window.mainloop()
        if not result:
            return 1
        executable = result[0]
    configure_tk(runtime)
    if smoke:
        return subprocess.call([str(executable), "-I", str(PAYLOAD / "smoke_analysis_wizard.py")],
                               stdout=sys.stdout, stderr=sys.stderr)
    if os.name == "nt":
        executable = runtime / "pythonw.exe"
    return subprocess.call([str(executable), "-I", "-m", "stemlab", "wizard"])


if __name__ == "__main__":
    raise SystemExit(main())
