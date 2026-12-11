"""Desktop analysis wizard. The worker uses the same interpreter as the GUI."""
from __future__ import annotations

import json
import os
import queue
import shutil
import subprocess
import sys
import tempfile
import threading
import webbrowser
import zipfile
import venv
from importlib import metadata
from pathlib import Path

from . import __version__
from .models import MODEL_REGISTRY
from .analysis.evidence.registry import EVIDENCE_MODELS
from .analysis.midi.registry import MIDI_MODELS

# Pipeline switches are explicit so an unchecked option cannot inherit a CLI default.
OPTIONS = {
    "make_spectrograms": "Spectrograms",
    "run_deep_analysis": "Loudness, dynamics, timbre, rhythm and harmony",
    "run_beats": "Beat and downbeat detectors",
    "run_structure": "Functional song sections",
    "run_vamp": "Vamp melody and chord analysis",
    "run_whisper": "Whisper transcription of the vocal stem",
    "run_text_semantics": "Lyric embeddings from available text",
    "run_loops": "Find loopable sections",
    "run_rudiments": "Match DanceRudiments movements",
    "run_audio_semantics": "MuQ audio semantics (non-commercial weights)",
}
DEEP_OPTIONS = {"run_text_semantics", "run_loops", "run_rudiments", "run_basic_pitch",
                "run_audio_semantics"}


MASTER_SUFFIXES = (
    ".wav", ".wave", ".mp3", ".flac", ".ogg", ".oga", ".opus", ".aif", ".aiff",
    ".aifc", ".aac", ".m4a", ".m4b", ".mp4", ".wma", ".asf", ".webm", ".mka",
    ".mp2", ".ac3", ".caf", ".au", ".snd", ".ape", ".wv", ".amr", ".3gp",
)


def supported_master(path):
    return path.suffix.lower() in MASTER_SUFFIXES and path.is_file()


def prepare_master(source, results, progress):
    """Keep original bytes and give all analysis backends a common PCM input."""
    if source.suffix.lower() in {".wav", ".wave"}:
        return source
    from imageio_ffmpeg import get_ffmpeg_exe
    from .util import sha256_file

    originals = results / "original"
    originals.mkdir(parents=True, exist_ok=True)
    original = originals / source.name
    shutil.copyfile(source, original)
    decoded = results.parent / (source.stem + ".wav")
    progress(f"Decoding {source.name} for analysis")
    # Only local file input; never follow playlists or remote media references.
    process = subprocess.run([
        get_ffmpeg_exe(), "-nostdin", "-v", "error", "-xerror",
        "-protocol_whitelist", "file", "-i", str(original), "-map", "0:a:0",
        "-map_metadata", "-1", "-c:a", "pcm_f32le", "-rf64", "auto", str(decoded),
    ], capture_output=True, text=True, errors="replace")
    if process.returncode:
        raise ValueError(f"Cannot decode audio from {source.name}: {process.stderr.strip()}")
    provenance = {"original": original.relative_to(results).as_posix(),
                  "sha256": sha256_file(original), "decoded_sha256": sha256_file(decoded),
                  "stream": "first audio stream", "encoding": "pcm_f32le"}
    (results / "source-import.json").write_text(json.dumps(provenance, indent=2), encoding="utf-8")
    return decoded


def validate(master, archive, selected, models):
    if not supported_master(master):
        raise ValueError("Choose a supported master audio file.")
    if archive.suffix.lower() != ".zip" or not archive.parent.is_dir():
        raise ValueError("Choose a ZIP filename in an existing folder.")
    if archive.exists():
        raise FileExistsError("Choose a new ZIP filename. A file already exists there.")
    if not (selected or models):
        raise ValueError("Select at least one analysis or separator.")
    if "run_whisper" in selected and not models:
        raise ValueError("Transcription requires a separator to produce stems.")


def setup_plan(selected, models, viewer):
    extras = set()
    targets = []
    for option, extra in [("run_whisper", "speech"), ("run_structure", "deep"),
                          ("run_text_semantics", "deep"), ("run_beats", "beats"),
                          ("run_rudiments", "rudiments"),
                          ("run_audio_semantics", "semantic-nc")]:
        if option in selected:
            extras.add(extra)
    if viewer:
        extras.add("server")
    if any(MODEL_REGISTRY[m].backend != "scnet" for m in models):
        extras.add("separation")
    if "scnet_xl_ihf" in models:
        targets.append("scnet")
    if "run_beats" in selected:
        targets.extend(["beat-this", "beatnet", "beat-transformer"])
    if "run_vamp" in selected:
        targets.append("vamp")
    return sorted(extras), targets


def prepare_workers(models, family, install):
    from .analysis.evidence.inventory import worker_defaults

    if not models:
        return {}, {}
    registry = MIDI_MODELS if family == "midi" else EVIDENCE_MODELS
    pythons, paths = worker_defaults(models, {}, {}, family=family)
    available = metadata.metadata("danceflow-stemlab").get_all("Provides-Extra") or []
    for slug in models:
        item = registry[slug]
        if slug in pythons or not install or item.extra not in available:
            continue
        # Each model family can carry incompatible Torch or Transformers constraints.
        folder = Path(os.environ["STEMLAB_CACHE"]).parent / "workers" / __version__ / slug
        interpreter = folder / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
        print(f"Preparing isolated {item.title} worker", flush=True)
        if not interpreter.is_file():
            venv.EnvBuilder(with_pip=True).create(folder)
        subprocess.run([str(interpreter), "-m", "pip", "install",
                        f"danceflow-stemlab[{item.extra}]=={__version__}"], check=True)
        pythons[slug] = str(interpreter)
    return pythons, paths


def check_cancelled(flag):
    if flag and Path(flag).exists():
        raise InterruptedError("Analysis cancelled.")


def read_settings(values):
    settings = dict(values)
    if settings.get("cue_file"):
        settings["cue_file"] = Path(settings["cue_file"])
    if settings.get("evidence_canonical_text"):
        lyrics = Path(settings["evidence_canonical_text"]).read_text(encoding="utf-8-sig")
        if not lyrics.strip():
            raise ValueError("The canonical text file is empty.")
        settings["evidence_canonical_text"] = lyrics
    return settings


def worker(spec):
    from .bootstrap import bootstrap
    from .types import PipelineConfig
    from .util import device_string

    selected = set(spec["selected"])
    settings = read_settings(spec["settings"])
    flag = spec.get("cancel_file")
    def progress(message):
        check_cancelled(flag)
        print(message, flush=True)
    extras, targets = setup_plan(selected, spec["models"], spec["viewer"])
    if spec["midi"]:
        extras = sorted(set(extras) | {"midi"})
    if spec["evidence"]:
        extras = sorted(set(extras) | {"evidence"})
    if spec["install"]:
        if extras:
            requirement = f"danceflow-stemlab[{','.join(extras)}]=={__version__}"
            progress(f"Installing or checking {requirement}")
            subprocess.run([sys.executable, "-m", "pip", "install", requirement], check=True)
        for index, target in enumerate(targets, 1):
            progress(f"Preparing model/runtime {index}/{len(targets)}: {target}")
            bootstrap(target)
    from .pipeline import run_pipeline

    switches = {key: key in selected for key in OPTIONS}
    switches["run_basic_pitch"] = False
    switches["run_deep_analysis"] |= bool(selected & DEEP_OPTIONS or spec["midi"] or spec["evidence"])
    check_cancelled(flag)
    midi_workers, _ = prepare_workers(spec["midi"], "midi", spec["install"])
    evidence_workers, checkpoints = prepare_workers(spec["evidence"], "evidence", spec["install"])
    recording = prepare_master(Path(spec["master"]), Path(spec["results"]), progress)
    config = PipelineConfig(recording, Path(spec["results"]), tuple(spec["models"]),
                            device=device_string(spec["device"]), bootstrap_external=spec["install"],
                            midi_models=tuple(spec["midi"]), midi_backend_pythons=midi_workers,
                            evidence_models=tuple(spec["evidence"]), evidence_backend_pythons=evidence_workers,
                            evidence_model_paths=checkpoints, evidence_allow_downloads=spec["install"],
                            midi_allow_downloads=spec["install"], continue_on_error=False,
                            **settings, **switches)
    result = run_pipeline(config, progress=progress)
    errors = result["errors"] + (result.get("deep_analysis") or {}).get("errors", [])
    if errors:
        raise RuntimeError("Analysis reported failures: " + str(errors))


def archive_results(results, destination, cancel_file=None):
    # Stage on the destination volume; atomically publish without replacing another run.
    with tempfile.TemporaryDirectory(dir=destination.parent) as staging:
        partial = Path(staging) / "analysis.zip"
        with zipfile.ZipFile(partial, "w", zipfile.ZIP_DEFLATED, compresslevel=1) as bundle:
            for path in sorted(results.rglob("*")):
                check_cancelled(cancel_file)
                if path.is_file():
                    bundle.write(path, path.relative_to(results))
        check_cancelled(cancel_file)
        if os.name == "nt":
            os.rename(partial, destination)
        else:
            os.link(partial, destination)


def run_job(spec, directory, archive, log):
    results = Path(directory) / "analysis"
    spec["results"] = str(results)
    request = Path(directory) / "request.json"
    request.write_text(json.dumps(spec), encoding="utf-8")
    env = os.environ.copy()
    cache = Path.cwd() / "models"
    for key, subdir in {"STEMLAB_CACHE": "stemlab-cache", "HF_HOME": "huggingface",
                        "TORCH_HOME": "torch", "XDG_CACHE_HOME": "cache",
                        "PIP_CACHE_DIR": "pip", "MPLCONFIGDIR": "matplotlib",
                        "NUMBA_CACHE_DIR": "numba"}.items():
        env.setdefault(key, str(cache / subdir))
    env["PYTHONIOENCODING"] = "utf-8"
    env["STEMLAB_DOWNLOAD_PROGRESS"] = "1"
    with subprocess.Popen([sys.executable, "-u", "-m", "stemlab.wizard", str(request)],
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT, env=env,
                          text=True, encoding="utf-8", errors="replace") as process:
        for line in process.stdout:
            if line.strip():
                log(line.strip())
        code = process.wait()
        check_cancelled(spec.get("cancel_file"))
        if code:
            raise RuntimeError("Analysis stopped. See the activity log for the failed step.")
    log("Writing ZIP archive")
    archive_results(results, archive, spec.get("cancel_file"))
    return results


def launch():
    import tkinter as tk
    from tkinter import filedialog, messagebox, ttk
    from tkinter.scrolledtext import ScrolledText

    window = tk.Tk()
    window.title("StemLab Analysis")
    style = ttk.Style(window)
    if os.name == "nt" and "vista" in style.theme_names():
        style.theme_use("vista")
    frame = ttk.Frame(window, padding=(22, 14))
    frame.pack(fill="both", expand=True)
    header = ttk.Frame(frame)
    header.pack(fill="x", pady=(0, 14))
    back = ttk.Button(header, text="←", width=4)
    back.pack(side="left", padx=(0, 12))
    heading = tk.StringVar()
    ttk.Label(header, textvariable=heading, font=("Segoe UI", 15)).pack(side="left")
    pages = ttk.Frame(frame)
    pages.pack(fill="both", expand=True)
    pages.columnconfigure(0, weight=1)
    pages.rowconfigure(0, weight=1)
    titles = {"Master": "Choose the recording to analyse", "Stems": "Choose stem separation models",
              "Rhythm": "Choose rhythm and structure analyses", "Lyrics": "Set up lyric analysis",
              "MIDI": "Choose MIDI transcription models", "Evidence": "Choose complementary evidence",
              "Tuning": "Adjust analysis settings", "Setup": "Review model and add-on setup",
              "Export": "Review and save your analysis"}
    steps = {}
    for title in titles:
        page = ttk.Frame(pages)
        steps[title] = page
        page.grid(row=0, column=0, sticky="nsew")
    source, output = steps["Master"], steps["Export"]

    master, archive = tk.StringVar(), tk.StringVar()

    def choose_master():
        path = filedialog.askopenfilename(filetypes=[("Audio recordings", tuple("*" + ext for ext in MASTER_SUFFIXES)),
                                                 ("All files", "*")])
        if path:
            master.set(path)
            archive.set(str(Path(path).with_suffix(".analysis.zip")))

    def choose_archive():
        path = filedialog.asksaveasfilename(defaultextension=".zip", filetypes=[("ZIP", "*.zip")])
        if path:
            archive.set(path)

    def path_row(page, title, variable, choose):
        ttk.Label(page, text=title).pack(anchor="w")
        row = ttk.Frame(page)
        row.pack(fill="x", pady=(4, 12))
        ttk.Entry(row, textvariable=variable, width=52).pack(side="left", fill="x", expand=True)
        ttk.Button(row, text="Browse…", command=choose).pack(side="left", padx=(8, 0))

    path_row(source, "Master recording", master, choose_master)
    master_error = tk.StringVar()
    ttk.Label(source, textvariable=master_error).pack(anchor="w")
    master.trace_add("write", lambda *_: master_error.set(""))
    flags, separators, midi, evidence, settings = {}, {}, {}, {}, {}

    def checks(page, labels, values):
        for key, label in labels.items():
            values[key] = tk.BooleanVar(value=key == "make_spectrograms")
            ttk.Checkbutton(page, text=label, variable=values[key]).pack(anchor="w")

    def field(page, label, default="", options=()):
        row = ttk.Frame(page)
        row.pack(fill="x", pady=2)
        ttk.Label(row, text=label, width=27).pack(side="left")
        var = tk.StringVar(value=default)
        if options:
            entry = ttk.Combobox(row, values=options, textvariable=var, state="readonly")
        else:
            entry = ttk.Entry(row, textvariable=var)
        entry.pack(side="left", fill="x", expand=True)
        return var

    device = field(source, "Compute device", "auto", ("auto", "cpu", "cuda", "mps"))
    checks(source, {k: OPTIONS[k] for k in ("make_spectrograms", "run_deep_analysis")}, flags)
    custom = tk.BooleanVar(value=True)
    ttk.Checkbutton(source, text="Choose additional analyses and model settings",
                    variable=custom).pack(anchor="w", pady=(10, 0))
    checks(steps["Stems"], {k: v.display_name + " · " + v.family for k, v in MODEL_REGISTRY.items()}, separators)
    rhythm = steps["Rhythm"]
    checks(rhythm, {k: OPTIONS[k] for k in ("run_beats", "run_structure", "run_vamp",
                                            "run_loops", "run_rudiments")}, flags)
    for key, label in [("export_loops", "Save accepted loops as WAV"),
                       ("all_in_one_embeddings", "Keep frame-level section embeddings"),
                       ("cue_downbeats_only", "Snap cues to downbeats only")]:
        settings[key] = tk.BooleanVar()
        ttk.Checkbutton(rhythm, text=label, variable=settings[key]).pack(anchor="w")
    settings["loop_max_seconds"] = field(rhythm, "Loop duration limit (seconds)")
    settings["cue_file"] = tk.StringVar()
    def browse_text(key, types):
        path = filedialog.askopenfilename(filetypes=types)
        if path:
            settings[key].set(path)
    path_row(rhythm, "Cue sheet to snap (optional)", settings["cue_file"],
             lambda: browse_text("cue_file", [("LRC cues", "*.lrc")]))
    lyrics = steps["Lyrics"]
    checks(lyrics, {k: OPTIONS[k] for k in ("run_whisper", "run_text_semantics")}, flags)
    settings["whisper_model"] = field(lyrics, "Whisper model", "large-v3",
                                      ("tiny", "base", "small", "medium", "large-v3", "turbo"))
    settings["whisper_vad_mode"] = field(lyrics, "Whisper audio", "speech", ("speech", "full"))
    settings["whisper_language"] = field(lyrics, "Whisper language code")
    settings["evidence_canonical_text"] = tk.StringVar()
    path_row(lyrics, "Canonical text for forced alignment", settings["evidence_canonical_text"],
             lambda: browse_text("evidence_canonical_text", [("Text or lyrics", "*.txt *.lrc")]))
    settings["evidence_language"] = field(lyrics, "Alignment language", "English")
    checks(steps["MIDI"], {k: m.title + " · " + m.licence for k, m in MIDI_MODELS.items()}, midi)
    settings["midi_target"] = field(steps["MIDI"], "Transcription source", "auto", ("auto", "master", "stems"))
    checks(steps["Evidence"], {k: m.title + " · " + m.licence for k, m in EVIDENCE_MODELS.items()}, evidence)
    checks(steps["Evidence"], {"run_audio_semantics": OPTIONS["run_audio_semantics"]}, flags)
    settings["evidence_prompt"] = field(steps["Evidence"], "Model prompt")
    settings["evidence_chord_dictionary"] = field(steps["Evidence"], "Chord dictionary", "submission",
                                                   ("submission", "ismir2017", "full"))
    tuning = steps["Tuning"]
    for key, label, default in [
        ("beat_transformer_ensemble", "Use all eight Beat Transformer folds", True),
        ("whisper_condition_on_previous_text", "Condition Whisper on previous text", False),
        ("cue_force_snap", "Force distant cue snaps and mark for review", False),
    ]:
        settings[key] = tk.BooleanVar(value=default)
        ttk.Checkbutton(tuning, text=label, variable=settings[key]).pack(anchor="w")
    settings["cue_tolerance_ms"] = field(tuning, "Cue tolerance (ms)", "150")
    settings["cue_precision"] = field(tuning, "Cue timestamp precision", "exact",
                                      ("exact", "milliseconds", "centiseconds"))
    settings["rudiments_top_per_stem"] = field(tuning, "Matches per stem", "20")
    settings["rudiments_max_patterns"] = field(tuning, "Pattern limit (0 = all)", "0")
    settings["midi_max_stems"] = field(tuning, "Maximum MIDI stems", "6")
    settings["text_semantic_model"] = field(tuning, "Lyric embedding model", "sentence-transformers/all-MiniLM-L6-v2")
    settings["audio_semantic_model"] = field(tuning, "Audio embedding model", "OpenMuQ/MuQ-MuLan-large")
    setup = steps["Setup"]
    install, viewer = tk.BooleanVar(value=True), tk.BooleanVar()
    ttk.Checkbutton(setup, text="Install required add-ons and prepare model runtimes",
                    variable=install).pack(anchor="w")
    ttk.Label(setup, text="Some backends fetch weights on first use. External research bridges require a configured host worker.",
              wraplength=600).pack(anchor="w", pady=6)
    summary = tk.StringVar()
    ttk.Label(setup, textvariable=summary, wraplength=600, justify="left").pack(anchor="w")

    def update_summary(_event):
        chosen = {k for k, v in flags.items() if v.get()}
        models = [k for k, v in separators.items() if v.get()]
        extras, targets = setup_plan(chosen, models, viewer.get())
        workers = [key for key, var in {**midi, **evidence}.items() if var.get()]
        summary.set("Add-ons: " + (", ".join(extras) or "core") +
                    "\nModel setup: " + (", ".join(targets) or "no bootstrap targets") +
                    "\nSpecialist workers: " + (", ".join(workers) or "none"))

    path_row(output, "Save analysis ZIP (includes master audio)", archive, choose_archive)
    ttk.Checkbutton(output, text="Open result in StemEdit for inspection", variable=viewer).pack(anchor="w")
    review = tk.StringVar()
    ttk.Label(output, textvariable=review, wraplength=600).pack(anchor="w", pady=12)

    progress_page = ttk.Frame(pages)
    progress_page.grid(row=0, column=0, sticky="nsew")
    status = tk.StringVar()
    ttk.Label(progress_page, textvariable=status, wraplength=620).pack(anchor="w", pady=(12, 4))
    bar = ttk.Progressbar(progress_page, mode="indeterminate")
    bar.pack(fill="x")
    activity = ScrolledText(progress_page, height=12, width=74, state="disabled", wrap="word")
    activity.pack(fill="both", expand=True, pady=6)
    events = queue.Queue()
    sessions = []
    busy = False
    cancel_flag = None
    position = "Master"

    def execute(spec, destination, temp):
        session = None
        success = False
        try:
            results = run_job(spec, temp.name, destination, lambda line: events.put(("log", line)))
            success = True
            message = f"Saved {destination}"
            if spec["viewer"]:
                try:
                    from .codex.timeline import TimelineEvidence, TimelineSession
                    evidence = TimelineEvidence(Path(temp.name).resolve(), results.name)
                    session = TimelineSession(evidence, 3600)
                    if not webbrowser.open(session.describe()["url"]):
                        raise RuntimeError("No browser accepted the viewer URL.")
                    sessions.append((session, temp))
                    session = temp = None
                    message += " · StemEdit is open for up to one hour."
                except Exception as exc:
                    message += f" · StemEdit could not open: {exc}"
            events.put(("log", message))
        except Exception as exc:
            message = str(exc)
            events.put(("log", message))
        finally:
            try:
                if session:
                    session.close()
                if temp:
                    temp.cleanup()
            finally:
                events.put(("saved" if success else "stopped", message))

    def start():
        nonlocal busy, cancel_flag
        if busy:
            return
        selected = {k for k, v in flags.items() if v.get()}
        models = [k for k, v in separators.items() if v.get()]
        recording, destination = Path(master.get()).absolute(), Path(archive.get()).absolute()
        midi_ids = [key for key, value in midi.items() if value.get()]
        evidence_ids = [key for key, value in evidence.items() if value.get()]
        values = {key: v.get() for key, v in settings.items() if v.get() != ""}
        try:
            validate(recording, destination, selected | set(midi_ids + evidence_ids), models)
            if not models:
                if any(EVIDENCE_MODELS[k].target in {"vocals", "vocals_or_pitched_stem"} for k in evidence_ids):
                    raise ValueError("Choose a separator on the Stems step for the selected vocal or pitch model.")
                target = values["midi_target"]
                if midi_ids and (target == "stems" or (target == "auto" and any(
                        MIDI_MODELS[k].target != "master" for k in midi_ids))):
                    raise ValueError("Choose a separator or select master as the MIDI source.")
            for key, low, high in [("cue_tolerance_ms", 0, 60000), ("rudiments_top_per_stem", 1, 500),
                                   ("rudiments_max_patterns", 0, 20000), ("midi_max_stems", 1, 64)]:
                number = int(values[key]) if key in values else low
                if not low <= number <= high:
                    raise ValueError(f"{key} must be between {low} and {high}.")
                values[key] = number
            if "audiosep" in evidence_ids and not values.get("evidence_prompt"):
                raise ValueError("Enter a source description on the Evidence step for AudioSep.")
            if any(EVIDENCE_MODELS[k].requires_text for k in evidence_ids):
                if not Path(values.get("evidence_canonical_text", "")).is_file():
                    raise ValueError("Choose canonical text on the Lyrics step for the selected aligner.")
            if values.get("export_loops") and "run_loops" not in selected:
                raise ValueError("Select Find loopable sections to export loop WAVs.")
            if values.get("all_in_one_embeddings") and "run_structure" not in selected:
                raise ValueError("Select Functional song sections to keep section embeddings.")
            if values.get("cue_file") and not selected.intersection({"run_beats", "run_structure"}):
                raise ValueError("Cue snapping requires beat detection or song sections.")
            if "loop_max_seconds" in values:
                values["loop_max_seconds"] = float(values["loop_max_seconds"])
                if not 0 < values["loop_max_seconds"] < float("inf"):
                    raise ValueError("Enter a positive finite loop duration.")
        except (ValueError, OSError) as exc:
            messagebox.showerror("Check analysis settings", str(exc))
            return
        spec = dict(master=str(recording), selected=sorted(selected), models=models, midi=midi_ids,
                    evidence=evidence_ids, settings=values, device=device.get(),
                    install=install.get(), viewer=viewer.get())
        try:
            temp = tempfile.TemporaryDirectory(dir=destination.parent)
        except OSError as exc:
            messagebox.showerror("Cannot create output", str(exc))
            return
        cancel_flag = Path(temp.name) / "cancel"
        spec["cancel_file"] = str(cancel_flag)
        busy = True
        button.state(["disabled"])
        back.state(["disabled"])
        progress_page.tkraise()
        heading.set("Analysing your recording")
        location.set("")
        button.pack_forget()
        bar.start()
        status.set("Preparing analysis…")
        threading.Thread(target=execute, args=(spec, destination, temp), daemon=True).start()

    def poll():
        nonlocal busy
        for _ in range(100):
            try:
                kind, message = events.get_nowait()
            except queue.Empty:
                break
            status.set(message[-240:])
            if kind in {"saved", "stopped"}:
                busy = False
                bar.stop()
                heading.set("Analysis saved" if kind == "saved" else "Analysis stopped")
                cancel.configure(text="Close")
                cancel.state(["!disabled"])
                cancel.focus_set()
                button.pack_forget()
                if kind == "stopped":
                    back.state(["!disabled"])
                    back.configure(command=lambda: show("Export"))
                    cancel.focus_set()
            else:
                activity.configure(state="normal")
                activity.insert("end", message + "\n")
                activity.see("end")
                activity.configure(state="disabled")
        window.after(100, poll)

    def close():
        if busy:
            if cancel_flag and cancel_flag.parent.exists():
                cancel_flag.touch()
                cancel.state(["disabled"])
                status.set("Cancelling after the current operation finishes…")
            return
        for session, temp in sessions:
            session.close()
            temp.cleanup()
        window.destroy()

    ttk.Separator(frame).pack(fill="x", pady=(12, 8))
    footer = ttk.Frame(frame)
    footer.pack(fill="x")
    location = tk.StringVar()
    ttk.Label(footer, textvariable=location).pack(side="left")
    cancel = ttk.Button(footer, text="Cancel", command=close)
    cancel.pack(side="right")
    button = ttk.Button(footer, default="active")
    button.pack(side="right", padx=8)

    def route():
        return list(steps) if custom.get() else ["Master", "Setup", "Export"]

    def show(name):
        nonlocal position
        position = name
        steps[name].tkraise()
        heading.set(titles[name])
        path = route()
        index = path.index(name)
        location.set(f"Step {index + 1} of {len(path)}")
        back.configure(command=lambda: show(path[index - 1]))
        back.state(["disabled" if index == 0 else "!disabled"])
        cancel.configure(text="Cancel")
        cancel.state(["!disabled"])
        button.configure(text="Analyse and save" if name == "Export" else "Next",
                         command=advance if name != "Export" else start)
        button.pack(side="right", padx=8)
        button.state(["!disabled"])
        update_summary(None)
        selected_labels = [OPTIONS[k] for k, v in flags.items() if v.get()]
        selected_labels += [k for group in (separators, midi, evidence) for k, v in group.items() if v.get()]
        review.set("Recording: " + Path(master.get()).name + "\nAnalyses: " + ", ".join(selected_labels))
        steps[name].tk_focusNext().focus_set()

    def advance():
        if position == "Master" and not supported_master(Path(master.get())):
            master_error.set("Choose a supported audio recording with Browse, or enter its full path.")
            return
        path = route()
        show(path[path.index(position) + 1])

    def previous(_event):
        if not back.instate(["disabled"]):
            back.invoke()

    def enter(event):
        if isinstance(event.widget, ttk.Button):
            return
        if not busy and button.winfo_ismapped():
            button.invoke()
            return "break"

    window.bind("<Alt-Left>", previous)
    window.bind("<Escape>", lambda _event: close())
    window.bind("<Return>", enter)
    show("Master")
    window.protocol("WM_DELETE_WINDOW", close)
    poll()
    window.mainloop()


if __name__ == "__main__":
    worker(json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")))

