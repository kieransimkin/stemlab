from __future__ import annotations

import importlib.util
import json
import shutil
import sys
from pathlib import Path
from typing import Annotated

import typer
from rich.console import Console
from rich.table import Table

from .analysis.registry import ACTIONS
from .bootstrap import bootstrap as do_bootstrap
from .beat_offset_cli import register_beat_offset_commands
from .beat_comparison_cli import register_beat_comparison_commands
from .branding import AUTHOR_NAME, AUTHOR_SITE, MY_SONGS_URL, PROJECT_DESCRIPTION, REPOSITORY_URL
from .clip_cli import register_clip_commands
from .cue_cli import print_cue_review, register_cue_commands
from .models import MODEL_REGISTRY, profile as resolve_profile
from .pipeline import run_pipeline
from .recording_cli import register_recording_commands
from .rig_motion_cli import register_rig_motion_commands
from .types import PipelineConfig
from .util import device_string, parse_model_paths

app = typer.Typer(no_args_is_help=True, pretty_exceptions_show_locals=False, help=PROJECT_DESCRIPTION)
console = Console()
register_cue_commands(app, console)
register_clip_commands(app, console)
register_recording_commands(app, console)
register_rig_motion_commands(app, console)
register_beat_offset_commands(app, console)
register_beat_comparison_commands(app, console)


@app.command()
def wizard():
    """Choose a master, analysis options and ZIP destination in a Python desktop wizard."""
    from .wizard import launch
    launch()


@app.command("export-timeline")
def export_timeline_command(
    results: Annotated[Path, typer.Argument(exists=True, file_okay=False)],
    output: Annotated[Path, typer.Option("--output", "-o", help="New static-site directory")],
    include_audio: Annotated[bool, typer.Option("--include-audio", help="Include master, stems and lyric evidence in a shareable snapshot")] = False,
    artwork: Annotated[Path | None, typer.Option("--artwork", exists=True, dir_okay=False, help="Authorized local cover artwork for the subtitle audition")] = None,
):
    """Export the real React timeline for static hosting, without a StemLab server."""
    from .static_timeline import export_timeline
    try:
        result = export_timeline(results, output, include_audio=include_audio, artwork=artwork)
    except (ValueError, KeyError, OSError, RuntimeError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"Static timeline: {output / 'index.html'} ({result['artifact_lanes']} artifact lanes)")


@app.command("repair-spectrograms")
def repair_spectrograms(
    results: Annotated[Path, typer.Argument(exists=True, file_okay=False, help="Existing analysis result directory")],
    max_plot_frames: Annotated[int, typer.Option("--max-plot-frames", min=2, help="Maximum time frames passed to Matplotlib")] = 8192,
):
    """Repair failed spectrogram PNGs from retained full-resolution NPZ evidence."""
    from .spectrogram_repair import repair_failed_spectrograms

    try:
        report = repair_failed_spectrograms(results, max_plot_frames=max_plot_frames)
    except (ValueError, KeyError, OSError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(
        f"Spectrogram repair: {report['repaired_count']} repaired; "
        f"{report['remaining_error_count']} pipeline error(s) remain."
    )


@app.command("lyric-word-check")
def lyric_word_check_command(
    alignment: Annotated[Path, typer.Argument(exists=True, dir_okay=False, help="Complete canonical-word reconciliation JSON")],
    output: Annotated[Path, typer.Option("--output", "-o", help="New word coverage and presentation report")],
    frame_rate: Annotated[float, typer.Option(min=0.001, max=1000, help="Intended presentation frame rate")] = 60,
):
    """Hold incomplete or frame-invisible word tracks before karaoke rendering."""
    from .lyric_word_quality import write_word_quality_report

    try:
        report = write_word_quality_report(alignment, output, frame_rate=frame_rate)
    except (KeyError, OSError, TypeError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"Word timing: {report['timed_words']}/{report['canonical_words']} observed; "
                  f"highlight export {'eligible' if report['highlight_export_eligible'] else 'held'}")
    if not report["highlight_export_eligible"]:
        raise typer.Exit(2)


@app.command("lyric-display")
def lyric_display_command(
    alignment: Annotated[Path, typer.Argument(exists=True, dir_okay=False, help="Word reconciliation or lyric ensemble draft JSON")],
    output: Annotated[Path, typer.Option("--output", "-o", help="New draft JSON file")],
    reference_lrc: Annotated[Path | None, typer.Option(exists=True, dir_okay=False, help="Same-recording artist LRC to score as a display reference")] = None,
    pickup_adjustment: Annotated[bool, typer.Option(help="Adjust display starts for unusually long first-word spans")] = True,
    hold_until_next_within: Annotated[float, typer.Option(min=0, max=10, help="Optional display hold through gaps up to this many seconds")] = 0,
    lead_in_seconds: Annotated[float, typer.Option(min=0, max=10, help="Show each line this long before its proposed start; preserve acoustic word edges")] = 0,
    family_median_release: Annotated[bool, typer.Option("--family-median-release", help="Suggest display clears from independently observed release edges")] = False,
):
    """Propose lyric display starts and clears from retained word evidence."""
    from .lyric_display import DisplayPolicy, write_display_report

    try:
        policy = DisplayPolicy(
            pickup_fraction=DisplayPolicy().pickup_fraction if pickup_adjustment else 0,
            hold_until_next_within=hold_until_next_within,
            lead_in_seconds=lead_in_seconds,
            family_median_release=family_median_release,
        )
        report = write_display_report(alignment, output, reference_lrc=reference_lrc, policy=policy)
    except (KeyError, OSError, TypeError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"Lyric display draft: {output} ({len(report['lines'])} lines)")


@app.command("lyric-fuse")
def lyric_fuse_command(
    master: Annotated[Path, typer.Option("--master", exists=True, dir_okay=False)],
    lyrics: Annotated[Path, typer.Option("--lyrics", exists=True, dir_okay=False)],
    analysis: Annotated[list[str], typer.Option("--analysis", help="Repeat native report paths; use whisper=path for reconciliation JSON")],
    output: Annotated[Path, typer.Option("--output", "-o", help="New source-bound ensemble draft")],
    part: Annotated[str, typer.Option(help="One caller-labelled vocal part")] = "unassigned",
    min_word_seconds: Annotated[float, typer.Option(min=0, max=4)] = 1 / 60,
):
    """Combine saved native analyses into a provenance-preserving timing candidate."""
    from .lyric_fusion import write_fusion_report
    try:
        report = write_fusion_report(analysis, master, lyrics.read_text(encoding="utf-8-sig"),
                                     output, part=part, min_word_seconds=min_word_seconds)
    except (KeyError, OSError, RuntimeError, TypeError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    timed = sum(row["onset"] is not None for row in report["words"])
    console.print(f"Combined timing draft: {output} ({timed}/{len(report['words'])} words; listening pending)")
    if not report["line_export"]["eligible"]:
        console.print(f"Line export held: {report['line_export']['reason']}")


@app.command("lyric-models")
def lyric_models_command():
    """List pinned local-only CTC models and their independent-family groups."""
    import json
    from .lyric_models import model_catalogue

    console.print_json(json.dumps(model_catalogue()))


@app.command("lyric-ctc")
def lyric_ctc_command(
    audio: Annotated[Path, typer.Argument(exists=True, dir_okay=False, help="Verified full-clock master or vocal view")],
    lyrics: Annotated[Path, typer.Option("--lyrics", exists=True, dir_okay=False)],
    windows: Annotated[Path, typer.Option("--windows", exists=True, dir_okay=False, help="JSON search windows in canonical nonblank-line order")],
    checkpoint: Annotated[Path, typer.Option("--checkpoint", exists=True, dir_okay=False, help="Explicit checksum-pinned local model")],
    output: Annotated[Path, typer.Option("--output", "-o", help="New CTC evidence JSON")],
    model: Annotated[str, typer.Option("--model", help="ID from lyric-models")] = "wav2vec2_base_960h",
    device: Annotated[str, typer.Option()] = "cpu",
    context_seconds: Annotated[float, typer.Option(min=0, max=3)] = .8,
):
    """Compare bounded known-text occurrences with a selected local CTC model."""
    import json
    from .lyric_ctc import align_audio

    try:
        if output.exists() or output.is_symlink():
            raise ValueError("Output already exists; choose a new evidence file")
        report = align_audio(audio, lyrics.read_text(encoding="utf-8-sig"),
                             json.loads(windows.read_text(encoding="utf-8-sig")), checkpoint,
                             model_name=model, device=device, context_seconds=context_seconds)
        with output.open("x", encoding="utf-8") as stream:
            json.dump(report, stream, ensure_ascii=False, indent=2, allow_nan=False)
            stream.write("\n")
    except (KeyError, OSError, RuntimeError, TypeError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"CTC candidates: {output} ({sum(r['status'] == 'candidate' for r in report['lines'])}/{len(report['lines'])} lines)")


@app.command("lyric-ensemble")
def lyric_ensemble_command(
    request: Annotated[Path, typer.Argument(exists=True, dir_okay=False, help="Saved boundary observations JSON")],
    master: Annotated[Path, typer.Option("--master", exists=True, dir_okay=False, help="Exact master WAV")],
    output: Annotated[Path, typer.Option("--output", "-o", help="New ensemble draft JSON file")],
    min_word_seconds: Annotated[float, typer.Option(min=0, max=4, help="Optional minimum observed word duration")] = 0,
):
    """Combine saved lyric alignments on the verified master clock."""
    from .lyric_ensemble import write_ensemble_report

    try:
        report = write_ensemble_report(request, master, output, min_word_seconds=min_word_seconds)
    except (KeyError, OSError, RuntimeError, TypeError, ValueError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    timed = sum(word["onset"] is not None for word in report["words"])
    console.print(f"Lyric ensemble draft: {output} ({timed}/{len(report['words'])} words timed)")


@app.command()
def analyze(
    input_wav: Annotated[Path, typer.Argument(exists=True, dir_okay=False, readable=True, help="Master WAV to analyse")],
    output: Annotated[Path, typer.Option("--output", "-o", help="Named output folder")],
    profile: Annotated[str, typer.Option(help="full, practical or fast")] = "full",
    model: Annotated[list[str] | None, typer.Option("--model", help="Override profile; repeat for multiple models")] = None,
    device: Annotated[str, typer.Option(help="auto, cpu, cuda, cuda:N or mps where supported")] = "auto",
    whisper_model: Annotated[str, typer.Option(help="faster-whisper model id")] = "large-v3",
    whisper_device: Annotated[
        str | None, typer.Option(help="Override Whisper only: auto, cpu or cuda")
    ] = None,
    whisper_vad_mode: Annotated[str, typer.Option(help="speech: Silero speech mask; full: retain all singing/music samples")] = "speech",
    whisper_language: Annotated[str | None, typer.Option(help="Optional lower-case language code, e.g. en; otherwise detect")] = None,
    whisper_condition_on_previous_text: Annotated[
        bool,
        typer.Option(
            "--whisper-condition-on-previous-text",
            help="Enable Whisper prior-window prompting; disabled by default to avoid decoder repetition cascades",
        ),
    ] = False,
    strict: Annotated[bool, typer.Option("--strict", help="Abort on first backend failure")] = False,
    no_bootstrap: Annotated[bool, typer.Option("--no-bootstrap", help="Do not auto-clone/install external research backends")] = False,
    no_spectrograms: Annotated[bool, typer.Option("--no-spectrograms")] = False,
    no_whisper: Annotated[bool, typer.Option("--no-whisper")] = False,
    no_beats: Annotated[bool, typer.Option("--no-beats")] = False,
    no_vamp: Annotated[bool, typer.Option("--no-vamp", help="Skip Vamp Plugin Pack melody/harmony analysis")] = False,
    no_deep_analysis: Annotated[bool, typer.Option("--no-deep-analysis", help="Skip derived sonic/harmonic/rhythmic/lyrical analysis")] = False,
    rudiments: Annotated[bool, typer.Option("--rudiments", help="Match stem attack peaks to optional DanceRudiments patterns")] = False,
    rudiments_top: Annotated[int, typer.Option("--rudiments-top", min=1, max=500)] = 20,
    rudiments_max_patterns: Annotated[int, typer.Option("--rudiments-max-patterns", min=0, max=20000, help="0 = all official patterns")] = 0,
    no_loops: Annotated[bool, typer.Option("--no-loops", help="Skip verse/chorus loop discovery")] = False,
    export_loops: Annotated[bool, typer.Option("--export-loops", help="Write accepted native-rate loops as WAVs")] = False,
    max_loop_seconds: Annotated[float | None, typer.Option("--max-loop-seconds", min=0.001, help="Maximum discovered loop duration in seconds")] = None,
    no_structure: Annotated[bool, typer.Option("--no-structure", help="Skip All-In-One functional section analysis")] = False,
    no_text_semantics: Annotated[bool, typer.Option("--no-text-semantics", help="Skip sentence-embedding analysis of lyrics/transcript")] = False,
    audio_semantics: Annotated[bool, typer.Option("--audio-semantics", help="Enable MuQ-MuLan zero-shot music/text similarity (CC-BY-NC model weights)")] = False,
    basic_pitch: Annotated[bool, typer.Option("--basic-pitch", help="Enable Basic Pitch MIDI/note transcription on isolated stems")] = False,
    midi_model: Annotated[list[str] | None, typer.Option("--midi-model", help="Optional MIDI model; repeat (see midi-models)")] = None,
    midi_target: Annotated[str, typer.Option("--midi-target", help="auto: mix for MT3, appropriate stems for specialists; or master/stems")] = "auto",
    midi_allow_downloads: Annotated[bool, typer.Option("--midi-allow-downloads", help="Permit missing MIDI checkpoints to be downloaded")] = False,
    evidence_model: Annotated[list[str] | None, typer.Option("--evidence-model", help="Optional complementary evidence model; repeat (see evidence-models)")] = None,
    evidence_allow_downloads: Annotated[bool, typer.Option("--evidence-allow-downloads", help="Permit selected evidence backends to download missing checkpoints")] = False,
    evidence_model_path: Annotated[list[str] | None, typer.Option("--evidence-model-path", help="MODEL=/trusted/checkpoint/or/model-dir; repeat")] = None,
    evidence_backend_python: Annotated[list[str] | None, typer.Option("--evidence-backend-python", help="MODEL=/absolute/path/to/python; repeat for isolated runtimes")] = None,
    evidence_canonical_text: Annotated[Path | None, typer.Option("--evidence-canonical-text", exists=True, dir_okay=False, help="Approved lyrics/text for forced alignment")] = None,
    evidence_language: Annotated[str, typer.Option("--evidence-language", help="Language label passed to forced alignment")] = "English",
    evidence_chord_dictionary: Annotated[str, typer.Option("--evidence-chord-dictionary", help="submission, ismir2017 or full for lv-chordia")] = "submission",
    evidence_prompt: Annotated[str | None, typer.Option("--evidence-prompt", help="Prompt/question for prompted separation or music-language backends")] = None,
    all_in_one_embeddings: Annotated[bool, typer.Option("--all-in-one-embeddings", help="Retain frame-level All-In-One structure embeddings (large output)")] = False,
    text_semantic_model: Annotated[str, typer.Option("--text-semantic-model", help="SentenceTransformer model id for lyric semantics")] = "sentence-transformers/all-MiniLM-L6-v2",
    audio_semantic_model: Annotated[str, typer.Option("--audio-semantic-model", help="MuQ-MuLan model id")] = "OpenMuQ/MuQ-MuLan-large",
    snap_cues: Annotated[Path | None, typer.Option("--snap-cues", exists=True, dir_okay=False, help="Snap this LRC cue file after beat detection; never overwrite it")] = None,
    cue_tolerance_ms: Annotated[float, typer.Option("--cue-tolerance-ms", min=0, max=60000, help="Flag cues with no detected beat within this gap")] = 150,
    cue_beat_model: Annotated[str, typer.Option("--cue-beat-model", help="auto or a detector id")] = "auto",
    cue_downbeats: Annotated[bool, typer.Option("--cue-downbeats", help="Snap only to detected downbeats")] = False,
    cue_force_snap: Annotated[bool, typer.Option("--cue-force-snap", help="Snap distant cues but retain REVIEW warnings")] = False,
    cue_precision: Annotated[str, typer.Option("--cue-precision", help="exact, milliseconds or centiseconds")] = "exact",
    beat_transformer_single_fold: Annotated[bool, typer.Option("--beat-transformer-single-fold", help="Use one released fold instead of all eight")]=False,
):
    """Run separation plus sonic, speech, structure, harmony, rhythm and semantic analysis."""
    from .speech import validate_speech_device, validate_speech_options
    try:
        validate_speech_options(whisper_vad_mode, whisper_language)
        validate_speech_device(whisper_device)
    except ValueError as exc:
        raise typer.BadParameter(str(exc)) from exc
    if snap_cues is not None:
        from .cues import CueSnapConfig, read_lrc
        try:
            CueSnapConfig(cue_tolerance_ms, cue_beat_model, cue_downbeats, cue_force_snap, cue_precision)
            read_lrc(snap_cues)
            if no_beats and no_structure:
                raise ValueError("--snap-cues needs beat or structure detection; use snap-cues for saved results")
        except (ValueError, OSError) as exc:
            raise typer.BadParameter(str(exc)) from exc
    if export_loops and (no_loops or no_deep_analysis):
        raise typer.BadParameter("--export-loops cannot be combined with --no-loops or --no-deep-analysis")
    if rudiments and no_deep_analysis:
        raise typer.BadParameter("--rudiments requires deep analysis; omit --no-deep-analysis")
    if midi_model:
        from .analysis.midi import MidiConfig
        if no_deep_analysis or (basic_pitch and "basic_pitch" in midi_model):
            raise typer.BadParameter("MIDI needs deep analysis; do not request Basic Pitch twice")
        try:
            MidiConfig(models=tuple(midi_model), target=midi_target,
                       allow_downloads=midi_allow_downloads, device=device)
        except ValueError as exc:
            raise typer.BadParameter(str(exc)) from exc
    evidence_paths = {}
    evidence_pythons = {}
    evidence_text = evidence_canonical_text.read_text(encoding="utf-8") if evidence_canonical_text else None
    if evidence_model or evidence_model_path or evidence_backend_python:
        from .analysis.evidence import EVIDENCE_MODELS, EvidenceConfig
        try:
            evidence_paths = parse_model_paths(evidence_model_path, EVIDENCE_MODELS)
            evidence_pythons = parse_model_paths(evidence_backend_python, EVIDENCE_MODELS)
            ecfg = EvidenceConfig(models=tuple(evidence_model or ()), device=device,
                                  allow_downloads=evidence_allow_downloads,
                                  model_paths=evidence_paths, backend_pythons=evidence_pythons,
                                  canonical_text=evidence_text, language=evidence_language,
                                  chord_dictionary=evidence_chord_dictionary, prompt=evidence_prompt)
            ecfg.validate_paths()
        except ValueError as exc:
            raise typer.BadParameter(str(exc)) from exc
    models = tuple(model) if model else resolve_profile(profile)
    invalid = [m for m in models if m not in MODEL_REGISTRY]
    if invalid:
        raise typer.BadParameter("Unknown model(s): " + ", ".join(invalid))
    cfg = PipelineConfig(
        input_wav=input_wav,
        output_dir=output,
        models=models,
        device=device,
        whisper_model=whisper_model,
        whisper_device=whisper_device,
        whisper_condition_on_previous_text=whisper_condition_on_previous_text,
        whisper_vad_mode=whisper_vad_mode,
        whisper_language=whisper_language,
        continue_on_error=not strict,
        bootstrap_external=not no_bootstrap,
        make_spectrograms=not no_spectrograms,
        run_whisper=not no_whisper,
        run_beats=not no_beats,
        run_vamp=not no_vamp,
        beat_transformer_ensemble=not beat_transformer_single_fold,
        run_deep_analysis=not no_deep_analysis,
        run_rudiments=rudiments,
        rudiments_top_per_stem=rudiments_top,
        rudiments_max_patterns=rudiments_max_patterns,
        run_structure=not no_structure,
        all_in_one_embeddings=all_in_one_embeddings,
        run_text_semantics=not no_text_semantics,
        text_semantic_model=text_semantic_model,
        run_audio_semantics=audio_semantics,
        audio_semantic_model=audio_semantic_model,
        run_basic_pitch=basic_pitch,
        midi_models=tuple(midi_model or ()),
        midi_target=midi_target,
        midi_allow_downloads=midi_allow_downloads,
        evidence_models=tuple(evidence_model or ()),
        evidence_allow_downloads=evidence_allow_downloads,
        evidence_model_paths=evidence_paths,
        evidence_backend_pythons=evidence_pythons,
        evidence_canonical_text=evidence_text,
        evidence_language=evidence_language,
        evidence_chord_dictionary=evidence_chord_dictionary,
        evidence_prompt=evidence_prompt,
        run_loops=not no_loops,
        export_loops=export_loops,
        loop_max_seconds=max_loop_seconds,
        cue_file=snap_cues,
        cue_tolerance_ms=cue_tolerance_ms,
        cue_beat_model=cue_beat_model,
        cue_downbeats_only=cue_downbeats,
        cue_force_snap=cue_force_snap,
        cue_precision=cue_precision,
    )
    console.print(f"[bold]StemLab[/bold] device={device_string(device)} models={', '.join(models)}")
    result = run_pipeline(cfg, progress=lambda m: console.print(f"[cyan]→[/cyan] {m}"))
    if result.get("cue_alignment"):
        print_cue_review(result["cue_alignment"], console)
    errors = result.get("errors", [])
    deep_errors = (result.get("deep_analysis") or {}).get("errors", [])
    console.print(f"[green]Output:[/green] {output.resolve()}")
    console.print(f"Completed with {len(errors)} pipeline error(s) and {len(deep_errors)} deep-analysis error(s).")
    if errors or deep_errors:
        console.print("See analysis.json and deep/summary.json for backend diagnostics.")
        if strict:
            raise typer.Exit(1)


@app.command("rudiments")
def match_rudiments(
    source: Annotated[Path, typer.Argument(exists=True, help="StemLab results directory or original WAV/MP3")],
    output: Annotated[Path | None, typer.Option("--output", "-o", help="Report directory; needed for standalone audio")] = None,
    bpm: Annotated[float | None, typer.Option("--bpm", help="Explicit reference BPM for standalone audio (no beat-phase claim)")] = None,
    first_beat_seconds: Annotated[float, typer.Option("--first-beat-seconds", min=0, help="First regular-grid beat time when --bpm is given")] = 0,
    top: Annotated[int, typer.Option("--top", min=1, max=500, help="Top candidates per stem")] = 20,
    collection: Annotated[str | None, typer.Option("--collection", help="initial/expansion/atlas/continuum/club/dancefloor; default all")] = None,
    max_patterns: Annotated[int, typer.Option("--max-patterns", min=0, max=20000, help="0 = entire DanceRudiments catalogue")] = 0,
    stem: Annotated[list[str] | None, typer.Option("--stem", help="Filter saved stems by name; repeatable")] = None,
):
    """Compare measured audio attacks with the optional native DanceRudiments catalogue."""
    from .analysis.rudiment_matches import (
        RudimentConfig, analyze_rudiments, analyze_saved_rudiments,
    )
    try:
        cfg = RudimentConfig(top_per_stem=top, max_patterns=max_patterns, collection=collection)
        if source.is_dir():
            if bpm is not None:
                raise ValueError("--bpm applies to standalone audio; result folders reuse detected beats")
            report = analyze_saved_rudiments(source, output=output, config=cfg,
                                             stems_filter=tuple(stem or ()))
        else:
            if bpm is None or output is None:
                raise ValueError("Standalone audio requires both --bpm and --output")
            if stem:
                raise ValueError("--stem only applies to saved StemLab results")
            report = analyze_rudiments(source, output, bpm=bpm,
                first_beat_seconds=first_beat_seconds, config=cfg)
    except (ValueError, OSError, RuntimeError, KeyError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"DanceRudiments: {report['pattern_count_scored']} scored patterns; "
                  f"{report['total_matches']} candidate match(es) across "
                  f"{report['source_count']} audio source(s)")
    console.print(str((output or source / "deep/rudiments").resolve() / "index.html"))


@app.command("loops")
def find_loops(
    results: Annotated[Path, typer.Argument(exists=True, file_okay=False, help="Existing analysis result directory")],
    export_loops: Annotated[bool, typer.Option("--export-loops", help="Write accepted loops and exploratory audition slices as WAVs")] = False,
    max_bars: Annotated[int, typer.Option("--max-bars", min=1, max=64)] = 16,
    max_seconds: Annotated[float | None, typer.Option("--max-seconds", min=0.001, help="Maximum loop duration in seconds (no limit by default)")] = None,
    per_section: Annotated[int, typer.Option("--per-section", min=1, max=64)] = 1,
    mode: Annotated[str, typer.Option("--mode", help="strict or exploratory; exploratory near-misses are not accepted loops")] = "strict",
    exploratory_algorithm: Annotated[str, typer.Option("--exploratory-algorithm", help="waveform or spectral_context ranking")] = "spectral_context",
    search_scope: Annotated[str, typer.Option("--search-scope", help="sections or whole_song (exploratory only)")] = "sections",
):
    """Find loops in saved evidence without rerunning separation or models."""
    from .analysis.loops import LoopConfig, analyze_existing_loops

    try:
        report = analyze_existing_loops(results, export_audio=export_loops,
            config=LoopConfig(max_bars=max_bars, max_seconds=max_seconds,
                              loops_per_section=per_section, mode=mode,
                              exploratory_algorithm=exploratory_algorithm, search_scope=search_scope))
    except (ValueError, KeyError, OSError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"{report['loop_count']} accepted loop(s); {report['exploratory_count']} audition candidate(s); "
                  f"{len(report['unresolved_sections'])} unresolved search window(s).")
    console.print(str(results / "deep/loops/loops.json"))


@app.command("phrase-loops")
def find_phrase_loops(
    results: Annotated[Path, typer.Argument(exists=True, file_okay=False)],
    feedback: Annotated[Path | None, typer.Option("--feedback", exists=True, dir_okay=False,
        help="Explicit stemlab.loop_feedback.v1 ratings for this exact master")] = None,
    min_seconds: Annotated[float, typer.Option("--min-seconds", min=0.001)] = 5.0,
    max_seconds: Annotated[float, typer.Option("--max-seconds", min=0.001)] = 30.0,
    min_lines: Annotated[int, typer.Option("--min-lines", min=1, max=128)] = 4,
    top: Annotated[int, typer.Option("--top", min=1, max=64)] = 6,
    max_bar_phase_error: Annotated[float | None, typer.Option("--max-bar-phase-error", min=0, max=.5,
        help="Optional maximum cut-position mismatch as a fraction of a measured bar")] = None,
    beat_aligned: Annotated[bool, typer.Option("--beat-aligned/--line-boundaries",
        help="Enclose lyrics on detected beats at the same measured bar phase (default); line boundaries are legacy comparison only")] = True,
    export_audio: Annotated[bool, typer.Option("--export-audio")] = False,
):
    """Suggest line-complete phrases by musical restart; never accept strict loops."""
    import json
    from .analysis.phrase_loops import PhraseLoopConfig, analyze_existing_phrase_loops

    try:
        ratings = json.loads(feedback.read_text(encoding="utf-8")) if feedback else None
        report = analyze_existing_phrase_loops(results, feedback=ratings, export_audio=export_audio,
            config=PhraseLoopConfig(min_seconds=min_seconds,max_seconds=max_seconds,
                                    min_lines=min_lines,top=top,
                                    max_bar_phase_error=max_bar_phase_error,
                                    beat_aligned=beat_aligned))
    except (ValueError, TypeError, KeyError, OSError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"{report['candidate_count']} phrase audition candidate(s); "
                  "no listening or seamless-loop approval inferred.")
    console.print(str(results / "deep/phrase_loops/phrase_loops.json"))


@app.command("midi-models")
def list_midi_models():
    """List MIDI backends without importing model runtimes or downloading weights."""
    from .analysis.midi import MIDI_MODELS
    table = Table("model", "target", "extra", "package present", "notes")
    for spec in MIDI_MODELS.values():
        present = importlib.util.find_spec(spec.module) is not None
        table.add_row(spec.slug, spec.target, spec.extra, "yes" if present else "no", spec.notes)
    console.print(table)
    console.print("Package presence is not model/GPU readiness; inference is optional and separately tested.")


@app.command("midi")
def extract_midi(
    source: Annotated[Path, typer.Argument(exists=True, help="Audio file or existing StemLab result folder")],
    output: Annotated[Path | None, typer.Option("--output", "-o", help="New/empty output directory; defaults to RESULTS/deep/midi")] = None,
    model: Annotated[list[str] | None, typer.Option("--model", "--midi-model", help="Repeat to compare models; default basic_pitch")] = None,
    target: Annotated[str, typer.Option(help="auto, master or stems")] = "auto",
    stem: Annotated[list[str] | None, typer.Option("--stem", help="Restrict saved stems by name; repeat")] = None,
    max_stems: Annotated[int, typer.Option("--max-stems", min=1, max=64)] = 6,
    device: Annotated[str, typer.Option(help="auto, cpu, cuda or cuda:N; PyTorch models")] = "auto",
    allow_model_downloads: Annotated[bool, typer.Option("--allow-model-downloads")] = False,
    checkpoint: Annotated[list[str] | None, typer.Option("--checkpoint", help="MODEL=trusted checkpoint file; repeat")] = None,
    transkun_config: Annotated[Path | None, typer.Option("--transkun-config", exists=True, dir_okay=False)] = None,
    backend_python: Annotated[list[str] | None, typer.Option("--backend-python", help="MODEL=/absolute/path/to/python; repeat for isolated environments")] = None,
    timeout: Annotated[float, typer.Option("--timeout", min=1, max=86400, help="Per-model/per-source timeout in seconds")] = 1800,
    no_plots: Annotated[bool, typer.Option("--no-plots")] = False,
    strict: Annotated[bool, typer.Option("--strict", help="Stop at first failure; retain diagnostics")] = False,
):
    """Extract MIDI without rerunning separation, beats, lyrics or other analyses."""
    from .analysis.midi import MidiConfig, transcribe_path
    from .analysis.midi.registry import parse_overrides
    try:
        config = MidiConfig(models=tuple(model or ["basic_pitch"]), target=target,
                            stem_names=tuple(stem or ()), max_stems=max_stems, device=device,
                            allow_downloads=allow_model_downloads, checkpoints=parse_overrides(checkpoint),
                            transkun_config=str(transkun_config.resolve()) if transkun_config else None,
                            backend_pythons=parse_overrides(backend_python), timeout_seconds=timeout,
                            make_plots=not no_plots, continue_on_error=not strict)
        config.validate_paths()
        if source.is_file() and output is None:
            raise ValueError("--output is required for an audio file")
    except (ValueError, OSError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    try:
        report = transcribe_path(source, output, config=config,
                                 progress=lambda message: console.print(message, markup=False))
    except (ValueError, OSError, RuntimeError, KeyError) as exc:
        console.print(str(exc), markup=False)
        raise typer.Exit(1) from exc
    console.print(f"MIDI status: {report['status']}; {report['completed_count']} successful extraction(s), "
                  f"{len(report['errors'])} failure(s), {len(report['skipped'])} skipped model(s).")
    console.print(str((output or source / "deep/midi").resolve() / "report.json"))
    if report["status"] != "completed":
        raise typer.Exit(1)


@app.command("evidence-models")
def list_evidence_models():
    """List optional complementary evidence models without importing their runtimes."""
    from .analysis.evidence import EVIDENCE_MODELS
    table = Table("model", "category", "target", "extra", "commercial", "package present", "description")
    for spec in EVIDENCE_MODELS.values():
        present = importlib.util.find_spec(spec.module) is not None
        table.add_row(spec.slug, spec.category, spec.target, spec.extra,
                      "yes" if spec.commercial_safe else "restricted/review",
                      "yes" if present else "no", spec.description)
    console.print(table)
    console.print("Availability does not imply checkpoint readiness or validated musical accuracy.")


@app.command("evidence")
def extract_evidence(
    source: Annotated[Path, typer.Argument(exists=True, help="Audio file or existing StemLab result folder")],
    output: Annotated[Path | None, typer.Option("--output", "-o", help="New/empty destination; defaults to RESULTS/deep/evidence_models")] = None,
    model: Annotated[list[str] | None, typer.Option("--model", help="Evidence backend; repeat")] = None,
    target: Annotated[str, typer.Option(help="auto, master, vocals or stems")] = "auto",
    device: Annotated[str, typer.Option(help="auto, cpu, cuda or cuda:N")] = "auto",
    allow_model_downloads: Annotated[bool, typer.Option("--allow-model-downloads")] = False,
    model_path: Annotated[list[str] | None, typer.Option("--model-path", help="MODEL=/trusted/checkpoint/or/model-dir; repeat")] = None,
    backend_python: Annotated[list[str] | None, typer.Option("--backend-python", help="MODEL=/absolute/path/to/python; repeat")] = None,
    canonical_text: Annotated[Path | None, typer.Option("--canonical-text", exists=True, dir_okay=False, help="Approved lyrics/text for forced alignment")] = None,
    language: Annotated[str, typer.Option(help="Language label for forced alignment")] = "English",
    chord_dictionary: Annotated[str, typer.Option("--chord-dictionary", help="submission, ismir2017 or full")] = "submission",
    prompt: Annotated[str | None, typer.Option("--prompt", help="Prompt/question passed to external prompted-separation or music-language models")] = None,
    timeout: Annotated[float, typer.Option("--timeout", min=1, max=86400, help="Per-model/per-source timeout seconds")] = 1800,
    strict: Annotated[bool, typer.Option("--strict", help="Stop at first backend failure")] = False,
):
    """Run optional independent evidence models without rerunning separation unless needed."""
    from .analysis.evidence import EVIDENCE_MODELS, EvidenceConfig, analyze_path
    try:
        cfg = EvidenceConfig(models=tuple(model or ("firered_aed", "swift_f0")), target=target,
                             device=device, allow_downloads=allow_model_downloads,
                             timeout_seconds=timeout, continue_on_error=not strict,
                             model_paths=parse_model_paths(model_path, EVIDENCE_MODELS),
                             backend_pythons=parse_model_paths(backend_python, EVIDENCE_MODELS),
                             canonical_text=canonical_text.read_text(encoding="utf-8") if canonical_text else None,
                             language=language, chord_dictionary=chord_dictionary, prompt=prompt)
        cfg.validate_paths()
        if source.is_file() and output is None:
            raise ValueError("--output is required for an audio file")
        report = analyze_path(source, output, config=cfg,
                              progress=lambda message: console.print(message, markup=False))
    except (ValueError, OSError, RuntimeError, KeyError) as exc:
        raise typer.BadParameter(str(exc)) from exc
    console.print(f"Evidence status: {report['status']}; {report.get('completed_count', 0)} completed; "
                  f"{len(report['errors'])} failure(s); {len(report['skipped'])} skipped.")
    console.print(str((output or source / "deep/evidence_models").resolve() / "report.json"))
    if report["status"] == "failed":
        raise typer.Exit(1)


@app.command("models")
def list_models():
    """Show the curated source-separation model registry."""
    table = Table("slug", "tier", "family", "stems", "description")
    for spec in MODEL_REGISTRY.values():
        table.add_row(spec.slug, spec.tier, spec.family, ", ".join(spec.stems or ("dynamic (53)",)), spec.description)
    console.print(table)


@app.command("analysis-actions")
def list_analysis_actions():
    """Show every high-level analysis route, dependency and default status."""
    table = Table("action", "category", "default", "dependency", "description")
    for action in ACTIONS:
        default = "yes" if action.default else "opt-in"
        if action.licence_note:
            default += " *"
        table.add_row(action.slug, action.category, default, action.dependency, action.description)
    console.print(table)
    console.print("\n[dim]* licence/runtime caveats are intentional; see README and the generated result metadata.[/dim]")


@app.command()
def bootstrap(
    target: Annotated[str, typer.Argument(help="scnet, beatnet, beat-transformer, vamp, or all")] = "all",
):
    """Install/cache external runtimes, including Sonic Annotator + the Vamp Plugin Pack."""
    result = do_bootstrap(target)
    console.print_json(json.dumps(result))


@app.command()
def serve(
    host: Annotated[str, typer.Option(help="HTTP listen address")] = "0.0.0.0",
    port: Annotated[int, typer.Option(help="HTTP listen port")] = 8000,
    results: Annotated[Path, typer.Option("--results", help="Content-addressed results root")] = Path("results"),
    scheduler_jobs: Annotated[int, typer.Option("--scheduler-jobs", help="Maximum concurrent CLI analyses")] = 1,
    profile: Annotated[str, typer.Option(help="Analysis profile for uploaded audio")] = "full",
    device: Annotated[str, typer.Option(help="Device passed to StemLab analyses")] = "auto",
):
    """Expose StemLab as an HTTP PUT + Socket.IO analysis microservice."""
    try:
        from .server import run_server
    except RuntimeError as exc:
        console.print(f"[red]{exc}[/red]")
        raise typer.Exit(2) from exc

    run_server(
        host=host,
        port=port,
        results_dir=results,
        max_jobs=scheduler_jobs,
        profile=profile,
        device=device,
    )


@app.command()
def doctor():
    """Check local dependencies, analysis actions and accelerators."""
    packages = [
        "torch", "torchaudio", "demucs", "openunmix", "bs_roformer", "faster_whisper",
        "beat_this", "BeatNet", "librosa", "pyloudnorm", "cmudict", "sentence_transformers",
        "allin1_infer", "muq", "basic_pitch",
    ]
    table = Table("component", "status")
    for p in packages:
        if p == "BeatNet":
            try:
                from .bootstrap import ensure_beatnet_runtime

                ensure_beatnet_runtime(install=False)
                status = "ready (installed or verified StemLab cache)"
            except Exception:
                status = "missing (run `stemlab bootstrap beatnet`)"
        elif p == "beat_this":
            try:
                from .bootstrap import ensure_beat_this_checkpoint

                ensure_beat_this_checkpoint(install=False)
                status = "ready (installed package and verified StemLab checkpoint)"
            except Exception:
                status = "package installed; checkpoint missing (run `stemlab bootstrap beat-this`)" if importlib.util.find_spec(p) else "missing"
        else:
            status = "installed" if importlib.util.find_spec(p) else "missing"
        if p == "allin1_infer" and status == "missing":
            status = "missing (install the deep/all extra)"
        if p == "basic_pitch" and sys.version_info >= (3, 12) and status == "missing":
            status = "missing (recommended on Python 3.10/3.11)"
        if p == "muq" and status == "installed":
            status = "installed (weights are CC-BY-NC 4.0)"
        table.add_row(p, status)
    table.add_row("git", shutil.which("git") or "missing")
    table.add_row("sonic-visualiser", shutil.which("sonic-visualiser") or shutil.which("sonic-visualiser.exe") or "not on PATH")
    try:
        from .vamp_runtime import probe_vamp_runtime

        vamp = probe_vamp_runtime()
        table.add_row("sonic-annotator", vamp.get("annotator") or "missing")
        if vamp.get("ready"):
            vamp_status = "ready"
        else:
            missing = vamp.get("missing", [])
            vamp_status = f"missing {len(missing)} requested output(s)"
        table.add_row("Vamp Plugin Pack", vamp_status)
    except Exception as exc:
        table.add_row("sonic-annotator", "unavailable")
        table.add_row("Vamp Plugin Pack", f"probe failed: {exc}")
    table.add_row("auto device", device_string("auto"))
    console.print(table)
    console.print(f"\n[bold]{AUTHOR_NAME}[/bold] · {AUTHOR_SITE}")
    console.print(f"Songs: {MY_SONGS_URL}")
    console.print(f"Source: {REPOSITORY_URL}")


if __name__ == "__main__":
    app()
