# Changelog

## Unreleased

- Run Beat This! explicitly from `compare-beats` with installed weights only,
  source-bound estimated downbeats, and no CUDA-to-CPU fallback.


## 1.18.1

- Open common audio formats directly in the desktop wizard and keep the original
  file alongside the decoded analysis audio and their checksums.

## 1.18.0

- Add multi-step Undo and Redo, keyboard shortcuts and an optional history
  window with exact before-and-after values in StemEdit.

## 1.17.0

- Build a Windows x64 installer, Linux x86-64 AppImage and Apple silicon
  macOS installer in release CI, each verified with the installed wizard.

- Add the Python desktop analysis wizard with model setup, progress, ZIP
  export and optional local StemEdit inspection.
- Add an opt-in family median release policy for lyric display clears. It keeps
  the acoustic release and identifies the observed frame used for the proposal.

## 1.16.0

- Add pinned local HuBERT large and wav2vec2 large LV-60k acoustic views beside
  the existing base model, exposed through `lyric-models` and `lyric-ctc`.
- Add `lyric-fuse` and its Python API to import saved native timing analyses
  into the existing observed-edge selector, with exact source clocks, canonical
  occurrences, child-artifact hashes and vocal-part separation.
- Exclude repaired or unaudited Qwen timestamps from acoustic selection; retain
  their original evidence. Group related models and repeated runs by family.
- Produce native word-quality, display and gated LRC-compatible candidates
  without interpolation, averaging, overwriting originals or adopting timings.
- Include a reproducible synthetic fusion comparison, source/model identities
  and regression tests. All timing candidates remain pending listening review.

## 1.15.1

- Retain Qwen's raw timestamp predictions beside upstream-repaired word times,
  flag changed edges (including interpolation), and report unavailable audits
  explicitly. Preserve the upstream output and keep invalid mappings visible.
- Preserve supplied acoustic review flags through canonical reconciliation so
  repaired estimates cannot silently become clean ensemble corroboration.
- Add a reproducible synthetic audit example and regression coverage without
  downloading models or exposing artist recordings.

## 1.15.0

- Add explicit Parakeet CTC and SOFA-SynthGT known-text evidence adapters using
  the existing isolated runner. Preserve every canonical word occurrence,
  native source-frame bounds, independent model families and listening holds.
- Reuse the bounded ordered CTC decoder for Parakeet's token emissions, with
  explicit resource limits and unchanged legacy wav2vec2 defaults.
- Allow a trusted host inventory to provide selected evidence-worker defaults
  consistently to CLI, Python and MCP jobs. Explicit mappings take precedence;
  MCP requests cannot inject executable paths or enable extra models.
- Force UTF-8 for isolated evidence workers so upstream Unicode diagnostics do
  not abort model imports on Windows hosts using legacy console encodings.
- Retain SOFA's native phoneme intervals, pronunciation origins and word
  mappings, with safe tensor checkpoint loading and a reviewed local bundle.
  Keep the non-commercial SynthGT checkpoint opt-in, reject unknown words and
  oversized inputs explicitly, and qualify a modern inference dependency set.

## 1.14.5

- Give known-text Whisper and Qwen the same lexical units used by canonical
  word checks. Hyphenated and dash-separated words are separated before model
  inference; original lyric text, actual model input and raw observations remain
  available. Keep strict token parity and invalid-word holds: never split a
  merged backend timestamp into invented word times.
- Keep acoustic source hashing compatible with supported Python 3.10.

## 1.14.4

- Recover path-filtered required release checks by dispatching the same official
  workflow and awaiting its exact source/ref result; keep previews read-only and
  preserve failed/skipped/missing check holds and moved-ref protection.

- Keep canonical-word completeness separate from line-text coverage. Reconciliation
  and line-export reports retain missing/invalid word boundaries and expose a
  frame-aware highlight gate; `lyric-word-check` writes a review report and exits
  2 for held tracks without dropping or inventing words.
- Hold ASR line exports with missing first-word anchors or invalid/overlapping
  observed intervals. Preserve explicit observed recovery and original evidence.
- Preserve supplied observation review flags when combining model boundaries;
  weak or search-edge observations no longer lose their flags at the JSON adapter.
- Allow explicitly reviewed single-word spelling variants during reconciliation,
  retaining the recognizer's original spelling, timestamps and a review flag.
  Aliases cannot split merged timestamps or override occurrence windows.
- Add an explicit line-display lead-in for reading before the first sung word,
  preserving acoustic word timestamps, unknown entrances and separate clears.
- Synchronize the published DanceRudiments 0.4.11 recording dependency with the
  existing React Timeline Sequence 0.8.1 release and rebuild the frontend.

## 1.14.3

- Import and export combined enhanced LRC in StemEdit. Keep word releases,
  gaps and independent line clears intact, including source-frame edits that
  need more precision than milliseconds.

## 1.14.2

- Validate complementary evidence model paths and worker Python overrides against
  the evidence registry in both `stemlab evidence` and `stemlab analyze`.

## 1.14.1

- Add `stemlab lyric-ensemble` to compare saved alignments against the verified
  master clock and retain each selected edge and its alternatives.
- Detect when a lyric boundary follows a shifted decode crop. Retain unstable
  observations for review and exclude them from corroboration and span support.
- Accept native-rate stereo in FireRed AED and retain raw singing activity
  scores on the source clock alongside the original event intervals.

## 1.14.0

- Add bounded English CTC lyric evidence with source-frame letter spans, a free
  decode trace and explicit weak/edge diagnostics.
- Compare observed lyric onsets and releases independently, grouping related
  runs and retaining conflicts and missing boundaries.
- Exclude weak observations from corroboration, preserve observed word spans
  when comparing their edges, and allow occurrence windows in ASR matching.
- Hold backward and overlapping word spans and overlapping line spans in
  single-part acoustic exports; retain the underlying evidence for review.
- Reject merged backend tokens and out-of-crop spans in known-text alignment.
- Let full analysis choose a separate Whisper device and report the actual
  transcription device and compute type.
- Propose display starts and optional holds in a separate draft. Score starts
  and explicit clears against a read-only same-recording artist LRC.
- Let the release coordinator verify and publish an already-prepared commit
  through the existing main and tag checks without requiring a new commit.

## 1.13.0

- Gate canonical LRC export on line-level spans, compressed clusters and rounded onset collisions; retain complete native evidence when a section fails.
- Add repetition-safe batch recognition and an optional local-weight acoustic alignment adapter without interpolating missing lines or overwriting artist edits.
- Export explicit separate-part line selections with original occurrence IDs and simultaneous onsets, retaining review hypotheses without inferring vocal identity or promoting canonical timing.

## 1.12.1 - 2026-11-02

- Refine onset-only LRC carry-forward line ends from explicit Whisper word timings before beat-aligned phrase expansion, preventing a single boundary adjustment from cascading through every later lyric while leaving missing evidence unknown.

## 1.12.0 - 2026-11-02

- Make detected-beat boundaries the default for lyric phrase-loop auditions.
  StemLab now moves the start backward and the end forward to measured beats at
  the same detected bar phase, refuses unknown/changing meter, reports exact
  beat indices and padding, and scores the real aligned seam. Keep
  `--line-boundaries` only as an explicit legacy comparison mode.
- Report every canonical lyric occurrence actually present in an expanded
  beat-aligned slice, while retaining the narrower requested line range for
  provenance, so deduplicated candidates cannot understate their audio content.
- Recursively expand and realign when a beat boundary touches a neighbouring
  timed lyric, preventing a technically beat-locked candidate from cutting that
  overlapping vocal line. Reject candidates that cannot converge inside the
  duration and evidence limits.
- Detect an exact normalized lyric repeated at both audible boundaries, expose
  it as `boundary_lyric_repeat`, add a `duplicated_boundary_lyric` listening
  gate and demote it in phrase ranking. The diagnostic never cuts a timed lyric;
  exact shorter bar alternatives remain an artist-review decision.

## 1.11.1 - 2026-11-02

- Isolate Windows pytest process, fixture and cache paths in a probed unique LocalAppData run root with cleanup.
- Normalize Git text and checked-in analysis fixtures to LF, updating exact Arcadians and source-evidence hashes for stable cross-platform verification.

## 1.11.0 - 2026-10-21

- Synchronize React Timeline Sequence 0.8.0 and its verified registry identity.
- Extend timing-edit zoom to 1,024 times the fitted scale for short word boundaries.
- Add focus-aware Space play/pause and ruler-click seek-and-play to the shared
  master/stem transport, with full-song browser regression coverage.
- Make timing export completion visible: the selected format now reports its
  exact filename and byte count and leaves a reusable download-ready link when
  the browser hides or blocks the automatic download.

## 1.10.0 - 2026-10-21

- Extend the released timeline's source-synchronised cover-art lyric audition
  with a complete all-words timing lane and a focused selected-line mode.
- Synchronize React Timeline Sequence 0.7.0 and highlight the exact active word
  from the complete source-frame word track, including overlapping vocal lines.
- Add clickable warning/severe diagnostics for word-onset transitions below five or
  three DanceMoves ticks. Diagnostics never rewrite artist timing automatically.
- Keep saved source-frame corrections retrievable through the existing API and
  exports while the shared audition remains bound to the one master transport.

## 1.9.0 - 2026-10-21

- Synchronize the published React Timeline Sequence 0.6.0, registry lock and
  genuine compiled viewer while retaining the analysis and transport controls.
- Use released React Timeline Sequence 0.6.0 for live/static cover-art lyric
  auditioning, full edited-line updates and full-duration master/stem selection.
- Bundle source-bound artwork and separate canonical lyric-reference metadata in
  static exports; verify actual subtitle and selected-channel playback over HTTP.
- Extend the complete Arcadians CI/Pages recipe with five genuine pitched-stem
  Basic Pitch transcriptions, painted note lanes and byte-preserved MIDI downloads.
  Validate source hashes, sample clocks, native MIDI and matching note tables.
- Keep static Pages free of unavailable server-editing controls. Preserve all
  existing demos, raw evidence, original recordings and source-adjacent new files.
- Stage bundled Basic Pitch models in the configured project-local model cache;
  preserve originals and reject corrupt copies. Keep numeric MIDI program values
  numeric in JSON and reject cross-platform escaping saved-source paths.

## 1.8.0 - 2026-10-17

- Add fixed and variable BPM matching with source-bound beat maps.
- Add editable per-line and per-word lyric timings.
- Add cue positioning and enforced musical section naming.
- Integrate React Timeline Sequence 0.4.0.
- Improve Windows pytest temporary-directory reliability.

## 1.6.0 - 2026-10-16

- Add a CI-generated full-master Arcadians Fourier page with 4/8/16/32/64/128-channel shared viewers, every-resolution native/bar/audio QA and combined five-page publication. Losslessly compress native recording downloads to preserve the Pages size budget.
- Add `record-rudiment --frequency-bands N`: Fourier frequency buckets map one-to-one to N native DanceRudiments dimensions, with configurable FFT size/range/linear or logarithmic spacing and source selection. Reuse bipolar composition, timing, transactional export and the shared harness; retain RMS/bin/window/source provenance without cancelling antiphase stereo.

## 1.4.2 - 2026-10-13

- Add model-free, hash-bound `match-clip` audio/video-to-source clock recovery with stereo-preserving correlation, independent windows, uniqueness and explicit unresolved states.
- Preserve all inputs and existing reports; document player preroll/selected intervals, measured precision, encoding/fade tolerance and edit/rate limitations with focused tests and a synthetic example.

## 1.4.1 - 2026-10-12

- Add optional detected bar-position filtering to phrase-loop search. Reject half/quarter-bar restart mismatches even when beat phase matches, without assuming 4/4 or changing default rankings and strict acceptance.
- Retain measured bar coordinates, detected beats per bar, explicit rejection counts and unknown coverage/meter-change holds. Add held-out 3-, 4- and 5-beat fixtures, native export regressions and a reproducible half-bar demo.

## 1.4.0 - 2026-10-11

- Add opt-in canonical phrase-loop search with before/after harmonic context, existing RMS-rise rhythmic attacks, measured beat phase and diverse candidate selection.
- Accept explicit native-sample artist feedback bound to the exact master hash; suppress rated near-duplicates and unsuitable passages plus exact canonical-word repeats. Preserve missing evidence, failed gates and listening holds.
- Reuse the verified saved-evidence loader and report indexing without changing strict loop acceptance or overwriting its reports. Exports remain unmodified native-rate slices.
- Include synthetic restart, feedback, privacy/identity, export and reuse regressions and a reproducible demo; no private song fixtures or trained preference model.


## 1.3.4 - 2026-10-08

- Add explicit agent capability, improvement, validation and upstream PR guidance to the README and contributor instructions.

## 1.3.3 - 2026-10-08

- Apply the reviewed capability description and author website to OCI container labels as well as language packages. Preserve previously published versions and original logo bytes.


## 1.3.2 - 2026-10-08

- Keep the MCP Registry description within its 100-character schema limit while retaining timing, loopable Shorts and the author website.
- Reject invalid description lengths during plugin packaging and before registry publication. Preserve all previously published 1.3.1 packages.


## 1.3.1 - 2026-10-08

- Add an original tool-specific vector logo and PNG companion in the shared DanceFlow visual style.
- Clarify package descriptions from reviewed documentation and KeywordMoves literal-source evidence, without claims of measured search demand.
- Link package descriptions and READMEs to Kieran Simkin’s website and retain branding files in installable packages.


## 1.3.0 - 2026-10-08

- Add MIDI transcription and independent evidence-model adapters, with lazy subprocess isolation, saved artifacts and explicit unavailable results.
- Add ordered canonical-word reconciliation and full canonical LRC export without invented timestamps or automatic approval of model output.
- Use the published React Timeline Sequence 0.2.0 package, rebuild the shared web UI and update the source-map-js development dependency to its security fix.
- Verify plugin and Python distribution version agreement without hard-coding the previous release in the identity test.

- Bound only the Matplotlib spectrogram preview to 8,192 time frames while preserving full-resolution compressed NPZ evidence, and add `stemlab repair-spectrograms` to rebuild failed PNG previews from retained analysis without rerunning separation.
- Added `stemlab generate-cues` to export provenance-bearing provisional LRC section cues from full functional-structure analysis and safely align nearby boundaries to detected beats.
- Cache and checksum-verify Beat This!'s official `final0` checkpoint through `STEMLAB_CACHE`, avoiding an implicit Torch user-cache write during analysis and adding `stemlab bootstrap beat-this`.
- Refuse MVSep Mega53 CUDA inference before model loading when the detected GPU has less than the upstream 16 GiB VRAM minimum, preserving the unavailable result without triggering a predictable out-of-memory failure.
- Make the Docker image use Python 3.11 and a compatible NumPy 1.26 lock so it can install and verify Spotify Basic Pitch and MuQ-MuLan alongside every existing StemLab model backend. MuQ model weights remain opt-in under their CC-BY-NC 4.0 licence.
- Restore BeatNet offline/DBN analysis on modern Python with an explicit `madmom-prebuilt` dependency and a SHA-256-verified bootstrap of BeatNet's official 1.1.3 wheel that bypasses its unsatisfiable legacy dependency metadata. Honour `--no-bootstrap`, report cached readiness in `stemlab doctor`, and verify real 120 BPM inference plus JSON/TSV output on Python 3.13.
- Add a clear project synopsis across the README, Python and web package metadata, generated-analysis attribution, and Codex/MCP package descriptions.

## 1.2.0 - 2026-10-01

- Add an explicitly exploratory whole-master cut-point search for new potential loops, with separate waveform and spectral-context rankings, per-candidate failed-gate evidence, and no relaxation of accepted-loop status.
- Add an optional native-sample loop-duration limit to new analyses, rescans, the Python finder and Codex tools, with boundary validation and per-section rejection evidence for short-video planning.
- Add section-level acoustic-versus-timing boundary counts to explain unresolved scans without weakening safety gates, and allow explicitly labelled hook search windows.

## 1.1.2 - 2026-10-01

- Fix the Sonic Annotator CSV invocation to use its supported `--csv-omit-filename` option, restoring Vamp analysis in the pinned 1.7 runtime.
- Make the `beats` and `all` extras installable with the current StemLab core by excluding BeatNet's incompatible legacy NumPy/Numba pin. BeatNet remains an explicitly unavailable adapter unless separately provisioned; Beat This! and the Vamp beat tracker remain usable.

## 1.1.1 - 2026-09-30

- Shorten the official MCP Registry description to satisfy its 100-character schema limit.

## 1.1.0 — 2026-09-30

- Add native, complete-bar loop discovery for eligible verse and chorus occurrences, retaining exact source-sample bounds, beat-grid diagnostics, full-vocal boundary evidence, multichannel waveform seam checks and unresolved-section reasons.
- Add optional exact WAV loop export and loop-only rescanning of saved analyses without rerunning separation or learned models.
- Add loop selection, audition and zoom support to the shared React timeline.
- Add the local StemLab Codex plugin and MCP server for bounded analysis jobs, saved-artifact inspection and private timeline viewing.
- Add release-gated Codex marketplace and opt-in official MCP Registry publication, tied to the matching PyPI version and GitHub OIDC ownership.
- Include the My Songs portfolio in README, Python package and plugin metadata.

## 1.0.1 — 2026-09-28

- Restrict container image builds and publication to the release workflow, after the GitHub Release has been created; ordinary CI no longer has package-write permission.
- Extract the browser audio transport, playhead, zoom, seeking and generic lane renderers into the independent `react-timeline-sequence` React package, then consume the public npm package (`^0.1.3`) from StemLab's web client.
- Add beat-grid tempo-regime analysis for stable sections, gradual ramps, abrupt changes and persistent same-BPM phase skips.
- Report fixed-BPM section precision with residual percentiles, RMSE, interval error, end drift and a documented shorthand grade.
- Make repetition-safe Whisper decoding the default, record the prior-window setting, and flag suspicious repeated-token loops for section-wise recovery.
- Add the `use-and-improve-stemlab` Codex skill for evidence-led analysis and reusable capability improvements.

## 1.0.0 — 2026-09-25

First stable StemLab release.

### Analysis

- Multi-model source separation with BS-RoFormer, SCNet, Demucs and Open-Unmix.
- Independent beat/downbeat estimation and detector consensus.
- Vamp/Sonic Annotator harmony, melody, note and structural analysis.
- All-In-One functional structure analysis.
- Loudness, dynamics, timbre and stereo analysis.
- Groove, meter, swing and timing evidence.
- Functional harmony, progression and cadence summaries.
- Phonetic rhyme, repetition, prosody and lyric semantic analysis.
- Section-level song-map fusion.
- Optional MuQ-MuLan and Basic Pitch analysis routes.

### DanceFlow

- Defines StemLab as the audio-analysis engine in the wider DanceFlow BPM and
  motion-response workflow.
- Documents the relationship to the WordPress DanceMoves plugin while keeping
  StemLab standalone and WordPress-independent.

### Distribution

- Canonical product/project name remains **StemLab**.
- PyPI distribution: `danceflow-stemlab`.
- Python package and CLI: `stemlab`.
- Versioned GitHub Release, PyPI, GHCR and Docker Hub publishing workflows.
- Kieran Simkin attribution, website, My Songs and Arcadians showcase retained
  throughout package/release metadata.

### Repository

- Removed historical patch archives, old build artifacts and environment
  snapshots.
- Clarified sonic-analysis versus Sonic Visualiser module naming.
- Consolidated long-form operational documentation under `docs/`.
- Added repository-hygiene and stable-identity regression tests.
