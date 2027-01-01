# Agent instructions for StemLab

For desktop wizard changes, preserve explicit model selection, project-local
workers, and the native analysis and timeline contracts. Test the Tk flow
with `python scripts/smoke_analysis_wizard.py` using its synthetic recording.
Desktop release assets must pass their native installer and installed-wizard
smoke in `.github/workflows/desktop.yml` before release assembly. Keep the
offline wheel set, writable runtime, platform/architecture labels and checksum
manifest together when changing the packaging contract.

## Lyric recovery and export gates

- Check the current official release and actual imported runtime before each new workflow run.
- Use the line-gated native recognition/export route in `docs/lyric-line-gates.md`; never recover an old interpolating script as a fallback after a held export.
- Keep acoustic known-text alignment, free recognition, canonical spelling, independent vocal parts and artist approval separate. A single chronological fusion or phrase-loop boundary fix does not resolve simultaneous voices.
- Retain original observations and part assignments. No global match score, forced text coverage or shared duplicate observation overrides a failed section or establishes independent performances.
- Preserve Qwen's raw and upstream-repaired timestamp evidence. A repaired edge, including interpolation, remains flagged through reconciliation and cannot corroborate another model as a clean acoustic observation. Keep an unavailable audit explicit; do not infer an unmodified prediction from missing provenance.
- Treat artist LRC starts and clears as display references. Use `stemlab lyric-display` to score a draft against the same recording, keeping the reference read-only and word edges intact. Measure acoustic word error only against listening-verified word annotations.
- When line appearance feels late, audition an explicit display lead separately from acoustic onset corrections. Preserve word edges, original drafts and artist feedback; word completeness is not timing approval.
- Use `stemlab lyric-ensemble` for source-bound saved observations. Keep crops and repeated views of a model in one family, and compare disputed edges with extra real context before using them as corroboration.
- Prefer `stemlab lyric-fuse` for saved native CTC, optional-model and Whisper analyses; use `lyric-ensemble` for reviewed mapped observations. Require exact master and canonical occurrence identity, a separate candidate per vocal part, and unchanged child-artifact hashes. Keep unknown words untimed and repaired or unaudited Qwen edges excluded. Never feed a fused result back as another independent model.
- Select local acoustic views with `stemlab lyric-models` and `lyric-ctc --model`. Preserve pinned checkpoint identities and the shared wav2vec2 family across base/large variants. Store weights only in the owning project's ignored models directory. Structural export eligibility, evidence weights and agreement are not calibrated accuracy or listening approval. Follow `docs/lyric-fusion.md`.

- Read README.md, docs/, plugins/stemlab/skills/ and the CLI help before selecting an analysis route. Check analysis, timing, evidence, MIDI, loop and agent integrations.
- Use the relevant existing capabilities as fully as the task warrants. Always look for a useful improvement to this tool. Fix a reusable gap here rather than copying its engine or carrying a private workaround; record why no change is justified when that is the result.
- Submit improvements as PRs to https://github.com/kieransimkin/stemlab/pulls. Never leave a completed reusable improvement only in a local fork. Keep changes focused and preserve the tool's identity and compatibility contracts.
- Add relevant regression coverage, documentation and a reproducible example when behaviour changes. Run the applicable pytest suites and release/plugin identity checks described in .github/workflows/ci.yml and .github/workflows/release.yml.
- Keep credentials, account data, private media and rights records out of source, fixtures, logs and packages. Use synthetic fixtures or explicitly authorised public examples and preserve their provenance/licences.
- Use [CONTRIBUTING.md](CONTRIBUTING.md) for review. Maintainers publish accepted, validated improvements as a fresh matching GitHub release and verify configured registry destinations. Preserve existing tags and release assets; publication and deployment remain subject to applicable authorisation.
- Website: https://kieransimkin.co.uk/danceflow/

## Keep README documentation current

- Whenever a feature is added or changed, update the relevant README.md in the same change to reflect the resulting behaviour. This applies to every feature addition or modification, including APIs, commands, configuration, defaults, integrations and removals.
- Update affected feature descriptions, usage instructions, options, examples and limitations. For tools or packages with their own README.md, update that README as well as the repository README when its overview or usage is affected.
- Check the README against the implemented and verified behaviour before committing, opening or merging a PR, publishing a release or handing off the work. A feature change is incomplete until its README documentation is current; a changelog or other documentation does not replace this requirement.

## Released viewers and coordinated CI/CD

- The current source snapshot consumes React Timeline Sequence 0.8.1 and DanceRudiments
  0.4.11. Preserve real HTTP audio, beat-control and MIDI-lane verification when
  synchronizing newer releases; do not enable unrelated opt-in UI implicitly.
- Read [docs/released-viewers.md](docs/released-viewers.md) before changing dependency, build or release behaviour. The sibling layout is `DanceRudiments/`, `react-timeline-sequence/`, and `stemlab/` under one parent.
- When the companion tools changed, release React Timeline Sequence and then DanceRudiments before synchronizing and releasing StemLab. For a StemLab-only release, use the coordinator's `-ReusePublishedCompanions` option to verify the existing stable tags and registries before rebuilding. A merge or tag alone is not a verified release.
- StemLab must target the **latest stable official releases**. No unreleased main commit, mutable development override, local `file:` archive or vendor package may substitute for a missing release. Latest is resolved before the build and locked to exact published versions, release commits and registry hashes for that run; fail visibly on stale or incompatible dependencies rather than falling back silently.
- Use the canonical `stemlab/scripts/Release-DanceFlow.ps1` coordinator from the shared parent directory. Preview first; `-Execute` explicitly performs scoped commits, normal pushes and fresh tags; `-Resume` must preserve source identities and existing tags/assets. Never force-push, move release tags, commit unrelated work, bypass failed checks or change approvals/protections/credentials to manufacture a pass.
- In published-companion reuse mode, pin the latest stable remote tag commit and verify the public registry versions. A clean companion development checkout may differ from its released tag; never substitute its HEAD for the immutable release identity, fast-forward it unnecessarily, or apply a companion patch in reuse mode. Resume must verify the saved published commit rather than repin a moved tag.
- Release sessions default to version-specific journals outside all three checkouts. Preserve historical journals, diagnose saved/current workspace and version mismatches, and require explicit selection for ambiguous resume. Never edit saved source identities or use a new journal to bypass existing tags or release gates.
- Registry publication diagnostics must report expected and observed values independently for every required destination, identify failures using exact tag/source workflow runs, and keep preview read-only and non-polling on partial publication. Execution may wait for bounded index propagation with visible progress, but known failed required tag workflows must stop the release. Retry the original failed run only after correcting its cause; never move tags or bypass registry gates.
- Required push workflows may be omitted by path filters on metadata-only preparation commits. The executing coordinator dispatches a missing workflow after a registration window, checks that the ref still names the planned SHA, and awaits that exact source/ref result. Preview stays read-only; a submitted workflow request, failed/skipped build or older successful SHA never satisfies a gate.
- If preparation yields no file changes, verify the exact planned version and source before continuing through the same main and tag checks.
- Update this repository's README.md and AGENTS.md in the same change whenever release policy, dependency rules, automation, commands, controls or validation change. Keep relevant package/feature READMEs current too. A separate guide or changelog does not replace the root README update.
- Preserve the master-plus-drums/percussion beat-routing contract, 64-pips-per-beat native recording clock, per-dimension bars and combined waveform/spectrogram lanes. New UI features must be supplied by released shared APIs and genuinely rebuilt frontend assets, not copied engines or marker strings.
- Distinguish source CI, package publication, full-song inference, browser/audio QA, artifact packaging, actual Pages deployment and live URL/audio verification. Keep all five Arcadians pages together, including the full-master Fourier selector for 4, 8, 16, 32, 64 and 128 channels. Every resolution must pass native/full-dimensional bar and HTTP audio checks before packaging; preserve every sample in losslessly compressed recording downloads. Do not report unexecuted, skipped or older-commit checks as success. CI playback evidence is not subjective listening QA.

## General source-test discovery and release diagnostics

- The default pytest root is `tests/`. Keep archival copies under `resources/`
  out of automatic collection; do not hide canonical tests to fix an import
  collision. Explicitly named test paths remain supported.
- A latest-release mismatch must report the actual GitHub and registry versions.
  Inspect the failed companion publication job and follow
  `docs/released-viewers.md#partial-publication-and-registry-storage`; never
  substitute development source, delete old releases, or weaken the guard to
  produce a green viewer build.

## Standalone CLI release contract

- The opt-in compare-beats --beat-this route must use installed weights, bind
  model observations to unchanged source bytes and honor the requested device.
  Never auto-install, silently fall back from CUDA, or call estimates approved.


### Offline rig-motion validation

- Keep source rig/contact evidence and event alignment usable with NumPy alone;
  their dedicated CLI adds only Typer/Rich. Do not eagerly import the audio
  runner, SoundFile, Torch or Librosa through `stemlab.analysis`.
- The `motion-evidence` CI job builds and installs the actual wheel without
  audio/model dependencies, checks isolated imports and runs
  `test_rig_motion_analysis.py`, `test_rig_motion_package.py`,
  `test_rig_world_evidence.py`, `test_motion_alignment.py` and
  `test_motion_loop_seams.py` on Python 3.10/3.12.
  This is a source/wheel regression gate, not real choreography, audio listening,
  companion-release publication or Pages acceptance.
- Preserve original capture/source hashes, source seconds, independent-family
  lineage, coverage gaps and original control evidence. Clock mappings and
  manual review revisions are separate, validated documents. A timing acceptance
  never approves beat one, meter, retargeting or loop seams implicitly.

### Standalone audio runtime gates

- Treat `.github/workflows/binary.yml` as a required release gate. Do not restore
  `continue-on-error` or a placeholder binary note.
- Build the one-file CLI with PyInstaller on Python 3.11+ because BeatNet's maintained offline DBN
  path uses `madmom-prebuilt`; normal project CI may still test Python 3.10.
- BeatNet must come from `ensure_beatnet_runtime()`: the official 1.1.3 wheel is
  SHA-256 verified before its package/model data is embedded. Never ask pip to
  resolve BeatNet's obsolete NumPy/Numba dependency metadata.
- Smoke-test the produced executable with a fresh external cache and require its
  embedded BeatNet runtime to be reported ready before uploading the artifact.

## DanceRudiments output scale

All StemLab-generated DanceRudiments recording coordinates are mandatory bipolar
float64 values in [-1,+1]. `none`, `global`, and `per-axis` select only the
amplitude reference used by the affine mapping; they must never bypass the final
bipolar projection. Non-silent axes map zero amplitude to -1 and their selected
reference to +1, then apply signed gain and clipping. Completely silent axes stay
at 0. Single, batch, stem-pair, average-comparison, legacy and harness exports
must all pass through `EnvelopeBank.compose`; do not add a parallel exporter.

Fourier frequency buckets also use that composition route: N buckets must export
exactly N named dimensions on the same 64-pip clock. Preserve window-corrected
one-sided band RMS, independent channel powers, source-rate/excerpt boundaries and
frequency-bin provenance. Empty/unresolved buckets are errors, not invented data.
Run `tests/test_frequency_bands.py` with the mandatory released native recording
API in the recording CI job when changing this feature.

## Beat alignment and public reference

`beat-offset` must preserve source hashes, canonical authority, all actual saved
detector/source runs and raw consensus tempo. Keep half/double-time interpretations
normal and explicit; do not fabricate beats or approve a new BPM/phase. Reuse
`constant_beat_fit` for the separately labelled estimated grid, including its
end-drift guards. Preserve sequential and inferred integer-gap hypotheses when
missing detections explain a poor fit; never add timestamps or relabel inferred
ordinals as detections. Require the first-anchored error guard before selecting
that fitted hypothesis. Keep 64-pip offsets distinct from 16-tick browser clocks, exact
fractional offsets distinct from integer rounding, and beat phase distinct from
audio/lyric/cue/recording source time.

Use released shared marker `className` APIs for both grids; genuinely rebuild and
record the frontend. Test selectors, exact backend rows, painted colours/styles
and unchanged transport. Run `tests/test_beat_offsets.py`, both `tests/web` suites
and static/server integration checks. Keep the five Arcadians pages plus the
checksum-pinned The Truth is a Virus reference together. Require matching HTTP
playback/grid QA for the reference before release/Pages publication. Its CI-built
viewer consumes frozen real detections; never relabel those as fresh inference.
The lightweight combined-site job must install FastAPI, required by the static
timeline adapter's shared display helpers. Build the frozen beat reference in
the early model-free preflight before expensive full-song inference.
Demonstrations and screenshots on the artist website belong on the WordPress
StemLab page, preserving its independent exact-payload public-save requirement.

For lyric recovery, the speech mask is a speech-activity hypothesis and may
remove singing. Compare the explicit full-audio mode when warranted, preserve
the original evidence and source clock, retain repetition-safe decoding and
keep canonical wording, observed anchors, the 70% threshold and listening QA
authoritative. [Measured example and limits](docs/screenshots/lyric-input-comparison.png)
illustrate the difference; word coverage is not acoustic accuracy.
Full-audio transcription uses faster-whisper's own decoder and NumPy/file
writing without importing Torch. Preserve this route and its no-Torch test;
automatic device selection queries the actual CTranslate2 backend.
Faster-whisper 1.2.1 requires compatible pre-19 PyAV because its decoder
passes the removed metadata_errors argument. Keep the speech/lyric/all
dependency and Docker constraints synchronized; use non-yanked stable
releases (18.1.1+ on Python 3.11+). Only remove the constraint when an
official faster-whisper release includes upstream PR #1495 and the real
model-free decoder probe passes. Do not change the full-audio decoder
or infer ASR qualification from import/decoder smoke.
Observed single-word edge punctuation may normalize for lexical comparison;
never change canonical text/evidence or split a multiword stamp into invented times.

## User-edited variable tempo and Beat 1 alignment

The corrected beat timeline (`stemlab.beat-timeline.v1`) preserves all original
consensus detector timestamps as read-only evidence and places any user edits in
`timing/beat-timeline.json`. Clock corrections use exact source sample frames,
strictly ordered beat indices, 64 pips/beat, and integrated piecewise phase.
The first-beat sync phase offset is **signed**, may be fractional, and must not
be rounded to integer pips (or 16-tick DanceMoves units) silently. Keep audio,
lyric/cue and recording time on the untouched original source clock. New web
features use the released shared timeline's custom lane API; rebuild/commit its
real compiled assets. DanceMoves 3.3.x only understands constant-tempo beat
alignment v1: never mislabel an irregular v1 timeline as that older schema.

## Lyric and cue timing edits

Use the released shared `lyricAudition` API in live and exported timelines. Feed
it the complete edited line list, independently of editor visibility and viewport
filtering; canonical lines are the fallback only before an edit document exists.
Feed the complete source-frame word list as a separate track so the active word
can be highlighted. Retain line identity for overlapping backing-vocal words;
never derive fake word intervals by splitting line text.
Offer only full-duration source-bound audio channels. Stem loops must decode that
stem, never a master-only excerpt. Static artwork is local and hash-inventoried;
keep extra lyric-reference metadata separate from frozen scientific evidence.
Run the lyric adapter and real HTTP subtitle/channel browser checks on rebuilds.

Use the source-bound, separately revisioned `timing/song-timing-edits.json`.
Keep original canonical lyrics, ASR, cues and master unchanged. Word starts and
ends are restricted to their own line; cue names must be [SECTION: VERSE 1],
[ENTRY: VOCAL INTRO], [DROP: CHORUS 1] etc. Validate on the server before
saving/importing/exporting, and do not invent a beat in a variable-map gap.
Never substitute a development shared timeline for its latest stable released
version. Regenerate viewer receipts and built assets after the new timeline
release is officially published.

## Full ecosystem and release preflight

Before every new workflow run, check the latest stable official release and observe the actual runtime used by the job. Follow [the shared preflight](https://github.com/kieransimkin/DanceFlow/blob/main/docs/workflows/release-preflight.md) and this project's [people-and-agent guide](docs/ECOSYSTEM.md). Review the complete relevant capability inventory rather than only a familiar command. Consider every DanceFlow component against the actual task; use and compose all applicable supported capabilities, and improve a concrete reusable gap in its canonical repository. Record why existing capabilities suffice when no change is justified. No catalogue checklist expands the task, authorises model downloads/training, or proves integration. Preserve exact source/package identity, clocks, model-local storage, privacy, costs, immutable releases and separate deployment gates.

## Preflight temporary-directory access

The Arcadians publication recipe is `arcadians-core-v3`: preserve the existing
six-stem/core evidence families and add genuine Basic Pitch outputs for all five
pitched stems. Require source hashes, successful per-stem status, native MIDI
parsing and matching note tables. Publish only the bounded report/note/MIDI
allowlist; worker requests, logs and model caches remain private. Drum separation
does not establish drum MIDI transcription. Preserve original files and export
to new directories. Keep the existing five viewers and beat reference together.
Rebuild the released timeline bundle after adding MIDI lanes, and require real
HTTP MIDI-download and painted note-lane checks before Pages deployment.

Before any long, costly, model-backed, media-rendering, build, test, packaging or release command that creates private or atomic temporary directories, run a disposable preflight with the exact runtime, user or sandbox, and intended output parent. The probe must create a unique directory, write and read a file, atomically rename it, then remove the file and directory.

Keep temporary data and caches under the owning project on `Z:`; model weights and model-specific caches remain under that project's ignored `models/`. If the probe returns `WinError 5`, access denied, a rename failure or a cleanup failure, stop before the expensive command. Preserve the exact error and use the documented narrowly approved unrestricted recovery from the outset only when the task requires it. Use a fresh output directory and do not repeat the already-failing full job in the restricted shell.

After any unrestricted recovery, verify that the final output is readable and writable from the normal managed environment. If it is not, copy the completed bytes into a pre-created project-local directory that passed the probe, verify hashes, and retain the original failure and recovery evidence. Do not edit global ACLs, switch caches to `C:`, terminate unrelated processes or claim the underlying permission problem is fixed. Repositories that own temporary-directory creation should provide and test a reusable preflight helper rather than relying only on this instruction.
- For remote viewer metadata checks, report the official HTTPS host and elapsed time on stderr, distinguish TLS verification failures, and never disable certificate verification or log authorization headers.
- Keep recording-reuse fingerprints ephemeral and use them only to screen repeated recording content, never infer speaker identity. Preserve original clocks and PCM; distinguish synthetic robustness tests, actual acoustic qualification, inconclusive comparisons and independence review.
