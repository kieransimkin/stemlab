# Gobshite–SonicMoves speech synthesis pipeline

**StemLab implementation scope:** M0/M1/M3/M7 in the shared design below are the relevant analysis milestones. Reuse existing speech-event, diarization, DNSMOS, PhoneCTC, ASR/alignment and recording-fingerprint APIs. Add generic VAD/native-clock mapping and independently validated analysis adapters only; Gobshite owns consent, collection, review, export and admission. SonicMoves exclusively owns synthesis training, checkpointing and inference. Do not implement corpus admission or training here. This is a coordinated design snapshot, not a claim of shipped functionality.

Canonical cross-project plan: [Gobshite technical design](https://github.com/kieransimkin/Gobshite/blob/main/docs/speech-synthesis-pipeline.md) (pending corresponding PR merge).

**Technical design · v1.0 draft · 28 December 2026**

Decision record for the regional speech-synthesis pipeline. The goal is to turn permissioned local speech recordings into a high-fidelity, context-rich, independently reviewed corpus for regional voices, while preserving the original accent and avoiding accidental speaker imitation, mislabelling or rights leakage.

> [!IMPORTANT]
>
> **Non-negotiable ownership boundary:** Gobshite collects, qualifies, reviews and exports speech data. StemLab supplies reusable audio-analysis observations. SonicMoves alone imports approved corpora, prepares model-specific training inputs, trains or fine-tunes speech-synthesis models, manages checkpoints and performs synthesis inference. Gobshite's existing text style-transfer and acoustic recognition training are outside this prohibition; no speech-synthesis training is added there.

# 1. Repository baseline and evidence

Baseline: Gobshite merge commit `6ecea9becd5c767f4f59dd5e54a54b0d2c0c473b` (PR #31 merged 28 December 2026 at 21:09 UTC). The project ownership decision requires context-rich export and reserves synthesis-model training for SonicMoves. [PR #31](https://github.com/kieransimkin/Gobshite/pull/31) reports 47 targeted passing tests in a partial tree and a skipped PyAV test; the combined commit-status endpoint returned no statuses, so full CI, released-package compatibility and live-stream execution are not verified.

| Area | Verified existing functionality | Proposed improvement / remaining evidence |
|---|---|---|
| Gobshite native reception | Permission-pinned bounded HTTPS/PyAV streaming, native PCM16 mono/stereo 8–96 kHz, clock epochs, owned cores/context, capture receipts | Real codec and throughput qualification; authorized non-radio adapters; resumable enrichment |
| Gobshite discovery | Counts-only default scheduler; opt-in private SQLite queue of passing 3–25 s native regions ≥24 kHz, caps/TTL/inspection/discard (PR #31) | True utterance extraction, review UI, traceable queue-to-corpus promotion; systematic vocal flourishes |
| Gobshite selector | `synthesis_acoustics.observe`, strict reviewed/qualified selector; exact digest and group gates | Integrate independently checked VAD/word/quality evidence; calibrate on real accents |
| Gobshite corpus | `Corpus` private SQLite registry, exact PCM dedup, separate retention/synthesis/consent grant, pending review, native WAV + manifest v1, live revalidation | Mandatory screened handoff, expiry/deletion and downstream revocation lifecycle; robust promotion |
| Recording reuse | Optional cohort/holdout screening delegated to StemLab, suspected reuse blocks screened export | Scalable periodic index and required screening policy; validate false matches |
| StemLab | Local speech/music/singing classifier; SherpaDiarizer overlap; DNSMOS P.835; PhoneCTC pronunciation hypotheses; recording fingerprint; local ASR/word evidence | Calibrated VAD, true speaker-isolation adapter if needed, shared bandwidth/quality and verified speech-alignment adapter |
| SonicMoves | Project ownership established; consumer implementation not verified | Build import/revalidation, model-specific transforms, split enforcement, training/checkpoint/inference lifecycle |

Sources: [Gobshite native stream](https://github.com/kieransimkin/Gobshite/blob/6ecea9becd5c767f4f59dd5e54a54b0d2c0c473b/docs/synthesis-continuous-stream.md), [schedule](https://github.com/kieransimkin/Gobshite/blob/6ecea9becd5c767f4f59dd5e54a54b0d2c0c473b/docs/synthesis-schedule.md), [pending queue](https://github.com/kieransimkin/Gobshite/blob/6ecea9becd5c767f4f59dd5e54a54b0d2c0c473b/docs/synthesis-pending.md), [corpus contract](https://github.com/kieransimkin/Gobshite/blob/6ecea9becd5c767f4f59dd5e54a54b0d2c0c473b/docs/synthesis-corpus.md), [qualification](https://github.com/kieransimkin/Gobshite/blob/6ecea9becd5c767f4f59dd5e54a54b0d2c0c473b/docs/synthesis-qualification.md), [StemLab README](https://github.com/kieransimkin/StemLab). Existing means source/documentation observed, not proven deployment.

# 2. Architecture and trust boundaries

```mermaid
flowchart TD
  subgraph G[ Gobshite - corpus owner ]
    A[Source catalogue and rights gate] --> B[Native stream capture and receipts]
    B --> C[Bounded discovery queue]
    C --> D[Candidate selector and enrichment]
    D --> E[Independent human review and rights gate]
    E --> F[Private qualified corpus registry]
    F --> H[Versioned screened export]
  end
  subgraph L[ StemLab - analysis only ]
    S[Speech events / VAD / diarization] --> T[ASR / phones / quality / fingerprint]
  end
  D --> S
  T --> D
  subgraph M[ SonicMoves - synthesis owner ]
    I[Import and live revalidation] --> J[Group splits and derived model inputs]
    J --> K[Training and evaluation]
    K --> N[Checkpoint registry and inference]
  end
  H --> I
  I -. rights and revocation check .-> F
```

Data travels as immutable native audio and source-bound observations; the analysis path may use resampled working copies, never replace native evidence. Model training cannot be triggered by the capture scheduler or approval action. The only cross-project handoff is an explicitly selected, screened, versioned corpus and a scoped validation interface; no direct database writes from SonicMoves.

# 3. What makes training audio useful?

Speech synthesis needs paired intelligible speech and accurate text, but accent quality is not the same as generic ASR cleanliness. LibriTTS demonstrates 24 kHz audio, sentence breaks, text variants and context [R1]; LibriTTS-R shows that restoration can improve perceived quality, while Emilia demonstrates the value of varied spontaneous speech [R2–R3]. Adopt native originals and diverse speaking styles, not a blanket restoration or audiobook-only policy.

| Dimension | Proposed operating target (pilot; not a universal standard) |
|---|---|
| Duration | 3–20 s complete utterances, preferred 4–12 s; discovery may retain 3–25 s. Separate 0.5–3 s idioms/flourishes as research/review, not v1 train candidates. |
| Rate and bandwidth | Native ≥24 kHz for primary corpus; 44.1/48 kHz useful when genuinely wideband. Measure spectral bandwidth; reject upsampled telephone audio from high-fidelity tier. Start at effective bandwidth ≥8 kHz, calibrate on codecs and speakers. |
| Speech purity | One consented speaker, complete words, natural breaths and pauses, no audible competing voice/music/singing or abrupt cuts. |
| Acoustic quality | Minimal clipping, stable gain, low reverberation and background noise; aim SNR ≥20 dB, review 10–20 dB. Speech is audible without harsh restoration. |
| Text | Verbatim, including lexical dialect, repetitions and fillers as spoken. Aligned word intervals with explicit unknowns; pronunciation annotations when independently justified. |
| Coverage | Multiple consented speakers per region, different sessions/genres/topics, phonetic contrasts, local expressions and natural prosody; avoid overrepresenting broadcasters or stereotypes. |
| Rights | Exact-source collection, retention, synthesis-use rights and speaker consent verified separately; permitted purpose and expiry documented. |

Prefer opt-in local interviews, contributor recordings, community radio archives with negotiated permissions, and purpose-recorded spontaneous or prompted sentences. Local news, podcasts and YouTube interviews are leads only: public accessibility does not establish recording, redistribution, model-training or speaker-consent rights. Existing Common Voice intake is a potential accent/ASR reference; independently check the particular release terms and consent scope before synthesis use. Do not collect private conversations, unconsented background speakers or unnecessary personal details.

# 4. Extraction algorithm

```mermaid
flowchart TD
 A[Authorized native core and context] --> B[Speech event screen and VAD]
 B --> C[Speaker turns and overlap mask]
 C --> D[ASR and independent alignment]
 D --> E[Enumerate complete native intervals]
 E --> F{Hard veto or missing evidence?}
 F -->|Yes| G[Reject or pending review]
 F -->|No| H[Quality and coverage ranking]
 H --> I[Fingerprint and group check]
 I --> J{Human review and live grants pass?}
 J -->|No| G
 J -->|Yes| K[Approved registry candidate]
 K --> L[Screened manifest export]
```

## 4.1 Capture, clocks and voice activity

Retain the existing bounded stream design: default 20 s disjoint owned cores, 2 s context on either side, bounded ring buffer, epoch resets at reconnect/format changes/PTS discontinuity; never join across epochs. Gate before connection, every read, persistence and review; preserve actual receipt times, not invented on-air times. Capture source sample offsets as half-open frame ranges `[start,end)`, frames are sample positions per channel. Use pinned decoder/model/runtime and configuration digests. Keep compressed-prefix digest distinct from exact PCM digest.

StemLab should expose a streaming VAD observation adapter (pilot Silero VAD [R4]; compare against existing speech-event and diarization evidence). Analyze a mono 16 kHz view with a rational sample-clock map back to the native core. Initial VAD policy: onset probability ≥0.60, offset <0.35, minimum speech 200 ms, bridge gaps ≤250 ms only inside the same turn, padding 100–200 ms when context is clean. Preserve short weak consonants, breaths and pauses; threshold and padding are pilot parameters. Speech/music/singing event scores are corroboration, not calibrated VAD. Intersect candidates with owned cores; defer boundary-straddling utterances for a lawful context-aware re-cut, or reject, never double-count or clip phones.

## 4.2 Speaker diarization and separation

Reuse StemLab's existing SherpaDiarizer anonymous activity segments and overlap partition. Benchmark against pyannote [R5]. Diarization answers who spoke when within a recording; source separation estimates waveforms, not identity. Prefer isolated clean single-speaker turns or a verified single-speaker native channel; trim only at independently observed word/pause boundaries. Primary corpus vetoes overlap even when diarization confidence is high; preserve unknown intervals as unknown, never silence. Map recording-local cluster IDs to consented pseudonyms only through independent reviewer evidence. No cross-source voiceprint library, identity inference or automatic enrolment.

For difficult authorized clips, evaluate a StemLab optional separation adapter (SepFormer [R6]) against source mixtures. Keep each derivative linked to its immutable native mixture, model/checkpoint, channel, time map and transformation hash. Re-run overlap, alignment, leakage and acoustic checks; compare pronunciation/formants and have humans listen to both. Residual speech or artifacts reject the derivative. Separated audio is an experimental tier, excluded by default from v1 training; do not silently promote or replace native audio. If original rights do not cover every voice or derivative, discard.

## 4.3 Regional accent preservation and annotation

Regional labels are evidence-backed metadata, not deductions from station location or a single classifier. Record source region, separately reviewed speaker dialect, geographic granularity, dialect taxonomy version, alternative labels, confidence/evidence, and unknown/mixed cases. Use consenting contributors' self-description plus trained regional listeners; do not infer ethnicity or other sensitive traits. Regional identity and locality are not identical. Research on regional accent identification and ASR bias [R7–R8] supports calibrated subgroup evaluation rather than a universal confidence cutoff.

Preserve sound: no pitch shifting, time stretching, formant alteration, accent conversion, aggressive denoising or generative restoration in the reference tier. Distinguish orthographic verbatim text (e.g. local lexical forms) from phonetic evidence: alternative phone sequences, uncertainty, local pronunciations, rhythm, intonation, vowel contrasts and idiom/flourish tags. Do not force written caricatures or a standard southern English dictionary pronunciation. Use PhoneCTC hypotheses as evidence, not verified phonetic truth. Use local-accent listeners for difficult clips and measure acceptance and ASR error by dialect, source, speaker and delivery. Maintain a per-region phonetic coverage inventory (e.g. rhoticity, BATH/TRAP, FOOT/STRUT, glottalization where appropriate), without assuming every speaker exhibits a feature.

## 4.4 Transcription and independent alignment

Use pinned StemLab ASR; a WhisperX-style VAD plus CTC alignment architecture [R9] and Montreal Forced Aligner pronunciation alternatives [R10] are reference designs, not a requirement to duplicate StemLab. Keep raw ASR hypotheses, alternative decodes and timestamps separate from corrected verbatim text, optional normalized text and phonetic annotation. Correct against audio; re-align after edits. ASR confidence and cross-model agreement are triage, not truth; use an independent aligner/annotator and dialect-aware lexicon, with out-of-vocabulary words reviewed. Preserve fillers, contractions, code-switching and local vocabulary. No fabricated timing, phoneme or text substitutions.

Store absolute native frames for each word and optional phones; intervals must be in range and monotonic, with matching transcript tokens and explicit unaligned status. A complete candidate has independently confirmed first/last lexical edges, no truncation, no unexplained speech gap and no conflicting speaker interval. Candidate boundaries are pause-aware and may include natural breath/padding without encroaching on another voice. For the existing strict selector, only independently checked `Turn`, `Word`, `Quality` objects and reviewed evidence can satisfy `propose_reviewed` / `propose_qualified`; raw ASR and DNSMOS cannot be cast into those fields.

## 4.5 Audio quality, candidate scoring and selection

Compute native duration, channels/codec, effective bandwidth, peak/true peak where supported, clipping fraction, DC offset, RMS/LUFS with documented method, speech/non-speech SNR estimate, noise floor, music/singing/overlap, reverberation proxy, discontinuities and alignment coverage. StemLab's DNSMOS SIG/BAK/OVRL estimates [R11] use measurement windows; existing scorer leaves <9.01 s contexts unscored. Measure on permissible surrounding context when available and store the window range; never imply a context score measured only a short clip. Missing metrics are null, not zero or pass. Loudness can be adjusted in a derivative, but dynamics and native PCM remain intact.

| Metric | Pilot gate / review band |
|---|---|
| Effective bandwidth | Primary ≥8 kHz and native rate ≥24 kHz; measure roll-off and reject known artificial upsampling; lower-bandwidth reference only. |
| Clipping | Target ≤0.01% clipped samples, no audible hard clipping; review any suspicious flat tops or codec clipping. |
| Noise | SNR estimate ≥20 dB preferred; 10–20 dB review; below 10 dB primary reject unless policy requalified. |
| DNSMOS P.835 | SIG ≥3.5, BAK ≥3.3, OVRL ≥3.3 exploratory prioritization, calibrated to listener scores; unknown context routes review. |
| Music/singing/overlap | Existing raw music/singing >0.05 veto and detected overlap veto under strict qualification; never equate model score with probability. |
| Alignment | Complete reviewed token coverage, first/last boundaries independently supported; unresolved disagreement routes review. |

Apply hard gates first: permissions, epoch continuity, duration, speaker attribution/overlap, completeness, required independent quality evidence, approved provenance and holdout exclusion. For remaining candidates, rank with normalized calibrated features in [0,1]: Q = 0.30 acoustic quality + 0.25 alignment reliability + 0.20 speaker purity + 0.15 accent/phonetic coverage gain + 0.10 natural delivery. Missing required evidence prevents automatic ranking into eligible status; no aggregate score overrides a hard gate. Weights and SNR/MOS thresholds are proposed engineering defaults, not research-derived universal values. Rare dialects may receive review priority without relaxing rights or fidelity.

Enumerate full utterance intervals within each eligible turn using independently checked word boundaries and punctuation/pause cues. Use weighted interval scheduling with deterministic tie-breaks and duration budget (existing selector 60 s per block, not 60 s of fabricated candidates). Enforce nonoverlap and diversity cap by source/speaker/session; reserve quota for underrepresented features and spontaneous register. Existing strict selector vetoes after ranking and does not backfill rejected proposals; keep that behavior until a changed algorithm is independently requalified. Store accepted and rejected candidates with reason codes, only retain permitted metadata/audio.

```python
# Proposed orchestration (pseudocode, not existing API signatures)
for block, receipt, context in authorized_native_blocks():
    verify_live_collection_grant(receipt)
    obs = stemlab_observe_pinned(block)  # analysis only
    turns = intersect_vad_diarization(obs, block.core)
    for turn in clean_single_speaker_turns(turns):
        asr = transcribe_and_align(turn, obs)
        candidates = enumerate_complete_intervals(turn, asr)
        for c in candidates:
            c.evidence = collect_scoped_metrics(c, obs, context)
            if hard_veto(c):
                record_reason(c); continue
            if not independently_verified(c):
                queue_for_review(c); continue
            rank_for_review(c, calibrated_quality(c), coverage_gain(c))
    reviewed = obtain_independent_turns_and_quality(block, obs)
    proposed = qualified_selector(block, obs, reviewed, pinned_policy)
    for c in deduplicate_and_group(proposed):
        stage_pending_if_exact_synthesis_grant(c)
# Human approval + cohort reuse audit + live revalidation precede export.
# SonicMoves alone consumes and trains.
```

## 4.6 Deduplication and leakage prevention

Tier 1: SHA-256 of exact native PCM plus rate/channel metadata and stable record ID (capture receipt, epoch, frame bounds, policy); unchanged repeats idempotent, conflicts explicit. Tier 2: existing StemLab recording-fingerprint comparison for gain, trim and transcode reuse; consider a candidate-search index inspired by audio fingerprinting [R12], then verify each candidate match with aligned overlapping ranges. Do not use speaker embeddings to decide audio duplication. Tier 3: normalized transcript n-gram/MinHash for possible repeated material; same words by different speakers are not duplicates. Review suspected audio reuse and inconclusive pairs, choose highest-quality rights-compatible original, retain aliases and provenance as permitted.

Build connected components of same consented pseudonym, recording/programme/session lineage, near-duplicate audio and original/derived relationships. All members belong to one split. Unknown cross-session speaker identity stays unverified; obtain evidence or keep grouped conservatively. Audit every proposed training cohort against frozen holdouts; exact and confirmed near-duplicate matches block export. The currently optional screened-export path becomes mandatory for SonicMoves ingestion (new policy). No false claim of independence from hash mismatch alone.

# 5. Context-rich metadata and review state

```mermaid
stateDiagram-v2
 [*] --> Discovered
 Discovered --> PendingDiscovery: retention grant and caps
 Discovered --> Discarded: counts only or reject
 PendingDiscovery --> Expired: TTL or retention expiry
 PendingDiscovery --> QualifiedPending: independent evidence and exact grant
 QualifiedPending --> Rejected: review fails
 QualifiedPending --> Approved: human checklist and consent
 Approved --> Exported: screened cohort and live revalidation
 Approved --> Revoked: rights withdrawn
 Exported --> Revoked: rights withdrawn or expiry
 Revoked --> Quarantined: consumer blocks use
```

Existing queue and Corpus are separate; the PendingDiscovery → QualifiedPending promotion is proposed and must never treat raw event regions as verified utterances. Expiry/discard applies to the discovery queue; registry correction, purge and downstream revocation orchestration are proposed. A reviewer must explicitly listen to the whole clip, confirm speaker/consent, transcript, complete boundaries, audio quality, contextual facts, privacy and split independence. A second reviewer adjudicates uncertain dialect, conflicting provenance or any separation-derived clip. Audit review identities via pseudonymous IDs, timestamp and evidence hashes. Unknowns remain unknown. No automatic corpus approval.

| Metadata family | Required / useful fields |
|---|---|
| Origin & content | Source ID/kind, public reference, publisher/station, programme/episode, receipt UTC, permitted schedule, geographic leads, topic, scene/context, previous/following text where licensed and necessary. |
| Speaker & language | Consented pseudonym, recording-local cluster, speaker role, BCP-47 language, reviewed dialect with taxonomy version and alternatives, code switches, register/delivery and local idioms. |
| Native audio | Capture/session/epoch/core/clip frames, rate, channels, codec, decoder pin, PCM and WAV SHA-256, compressed-prefix hash scope; original/derivative relationship. |
| Acoustic/text evidence | VAD and turn/overlap intervals; raw ASR, reviewed verbatim text, optional normalized text, word/phone intervals, pronunciation alternatives, pitch/prosody, music/singing, quality values and measurement scopes. |
| Review & provenance | Claims with field, value, status, evidence reference/hash and interval; independent review, source-group/policy/qualification/observation hashes, reviewer decision, rejection reason. |
| Rights & retention | Separate collection/retention/synthesis/consent evidence hashes, exact source/clip/group/pseudonym binding, permitted purpose, grant ID, expiry, revocation and deletion status; private originals of documents stay on collection host. |

Existing context status vocabulary: `publisher-reported`, `operator-reported`, `human-reviewed`, `model-hypothesis`, `unknown` (null value). Contradictory claims coexist with evidence; timed claims are retained only if fully inside clip; measurement windows retain original scope. Do not export credentials, private URLs, embeddings, raw adjacent speech or personal details without necessity and authorization. Reassess access on review, export and consumption; encrypted storage, restricted roles and audit logs; no raw metadata in daemon telemetry.

# 6. Gobshite → SonicMoves export contract

Preserve the existing `gobshite.sonicmoves-corpus.v1` schema and exact implementation; new fields/enforcement requiring schema changes should use an explicit compatible extension or v2 after both repos agree. Existing exporter writes native WAV files and `manifest.json` last, no overwrite, max 500 explicit approved IDs per export and bounded manifest size. `train-candidate` is not a training authorization; `training_authorized` remains false. Multiple bounded manifests may be referenced by a separately versioned cohort index, proposed, with hashes and no duplication.

```text
export-directory/
  manifest.json       # existing authoritative v1 manifest; written last
  <native WAVs>       # paths exactly as listed by manifest
# independently held manifest SHA-256 + qualification SHA-256
# proposed: detached reuse-audit receipt and cohort index, versioned
```

| Contract obligation | Producer / consumer |
|---|---|
| Schema and integrity | Gobshite exports actual v1 entries; SonicMoves validates exact supported version, required keys, file paths, native format, lengths and hashes. Reject unknown major versions, corrupt files, traversal, symlink and duplicate IDs. |
| Original evidence | Native lossless WAV of decoded PCM16, exact native ranges, source receipt, reviewed speaker/dialect/transcript, observations and claims, review, permission and policy/qualification records. Preserve verbatim text and scoped evidence. |
| Publication | Fresh directory; manifest last. Treat absent manifest, unexpected files or mismatched hashes as incomplete; pin manifest digest out-of-band. Proposed atomic cohort publication on same filesystem. |
| Live authorization | Existing `Corpus.revalidate` checks origin registry, exact manifest, current qualification/review/grant and WAV. SonicMoves requires scoped read-only validator access; deny on unavailable, revoked, expired or changed grant, never trust offline copy. |
| Screened cohort | Require exact cohort and holdout reuse-audit receipt; verify all component/group memberships; no v1 holdout derived from training export. |
| Model-specific processing | SonicMoves derives sample rate, channel mapping, normalized text, tokenizer/phonemizer, features, model inputs and batches with transform/config/code hashes. Never modify source WAV or reviewed transcript. |
| Audit & lifecycle | SonicMoves records corpus digest, clip IDs, splits, transforms and checkpoint dependencies; proposed revocation notification and local revalidation lease, quarantine and retraining policy. |

Proposed consumer API semantics (adapter, not existing wire format): `validate(manifest_path, expected_manifest_sha256, qualification_sha256, purpose, cohort_audit_sha256) -> {status, valid_until_utc, manifest_sha256, policy_sha256, grant_ids, reasons}`. Gobshite exposes only a trusted local wrapper around the existing revalidation or an authenticated read-only broker, never raw grants or registry writes. Valid-until is min(grant expiries, explicit short lease, qualification validity). SonicMoves fails closed on no validator, timeout, revocation or manifest drift; check on import, before each run, resume, and at configurable short intervals while running. Snapshot input digests atomically, stop and quarantine on invalidation, trace affected checkpoints and derived data, block inference/deployment as required by permission terms, and coordinate deletion/retraining; do not promise retroactive unlearning.

```json
{
  "example": "conceptual consumer receipt; not literal existing v1 fields",
  "manifest_schema": "gobshite.sonicmoves-corpus.v1",
  "manifest_sha256": "<pinned SHA-256>",
  "qualification_sha256": "<pinned SHA-256>",
  "reuse_audit_sha256": "<proposed pinned SHA-256>",
  "purpose": "regional-speech-synthesis",
  "status": "valid",
  "valid_until_utc": "<earliest expiry or lease>",
  "training_authorized_by_manifest": false
}
```

Consumer workflow: verify bundle → verify live grant and purpose → validate screened cohort and group-disjoint split → freeze immutable dataset version → generate model-specific derivatives and training manifest → independently authorize a run → train/evaluate/checkpoint in SonicMoves. Checkpoint metadata must reference the dataset version, exact input clip IDs, transforms, seed, model revision, code/environment, training recipe and evaluation receipts. Default to regional multi-speaker voices with explicit consent and avoid reproducing identifiable individual voices outside their agreed scope.

# 7. Implementation milestones

| Milestone / owner | Deliverable and exit gate |
|---|---|
| M0 · Gobshite + StemLab | Verify PR #31 full CI, released compatible StemLab APIs, real PyAV codec fixture; pin source and runtime versions. No live collection without rights. |
| M1 · StemLab | Generic streaming VAD and native-frame mapping; diarization/overlap, quality, ASR, pronunciation and fingerprint adapter contract; synthetic and human-labelled fixture tests. Reuse existing APIs. |
| M2 · Gobshite | Pending queue enrichment and exact-source promotion, private review UI, contextual claims, consent and retention gates; preserve existing v1 behavior. |
| M3 · Gobshite + StemLab | Calibrated quality/bandwidth, independent word/phone alignment, dialect-stratified extraction, optional separation experiment; freeze policy and held-out qualification. |
| M4 · Gobshite | Mandatory screened export for new consumer, stable cohort index, grouped split exclusion, privacy and deletion lifecycle, manifest conformance fixtures. |
| M5 · SonicMoves | Strict importer, read-only revalidation adapter, group splits, derivatives, audit and revocation controls; validate with synthetic and consented fixtures. No training outside SonicMoves. |
| M6 · SonicMoves | Authorized pilot training and regional evaluation; reproducible checkpoint and inference controls, listening panel, model/data cards. |
| M7 · All | Permissioned operational trial, throughput/cost/retention telemetry, regional parity report and regression gates; promote only on evidence. |

Parallelize M1 and M2 on pinned interfaces; M5 can begin with synthetic fixture exports while M3–M4 qualify real data. Do not advance real training before M3–M5 exit gates. CPU-first resident inference where supported, explicit local model provisioning, bounded jobs and disk quotas; on an 8 GB GPU, benchmark optional GPU workers separately and avoid competing model residency. Use FlowProviders only for an explicitly authorized external analysis path with suitable data terms; default local processing. This document proposes implementation work; it does not claim a live recording or qualification run.

# 8. Acceptance tests and qualification

Existing qualification gates (not newly invented): at least 30 cases and 10 independent groups per class across usable, music, overlap, poor-quality, incomplete and non-speech (≥180 total); precision ≥95%, recall ≥60%, and negative-block acceptance ≤5% per negative class, both pooled and group-balanced. One-to-one matching uses both edges within 150 ms and case/punctuation-normalized WER ≤10%. Freeze independently annotated references and policy, report exact false positives/misses, and never reuse holdout data in training. These are engineering thresholds already documented, not population-level guarantees.

| Test | Proposed measurable acceptance |
|---|---|
| Native clock | Synthetic 44.1/48 kHz mono/stereo, known cuts, overlap context, reconnect/PTS reset: exact frames and WAV round-trip; no cross-epoch or duplicated core; no word truncation. |
| VAD | Independently labelled quiet speech, breaths, noise, local accents: ≥95% speech recall on labelled speech frames, ≤5% false speech frames, boundary p95 ≤150 ms; report by region/source. |
| Speaker purity | Clean dialogues, overlap, unknown gap, wrong cluster: no wrong speaker in deterministic fixtures; ≥98% audited primary clips single-speaker, zero known unconsented speakers; report diarization DER including overlap. |
| Separation | Authorized synthetic mixtures and paired originals: measure SI-SDR improvement, residual competing speech, listener pronunciation and artifact ratings. No derivative enters primary tier by default. |
| Alignment | Reviewed text incl. contractions, local terms and fillers: exact corrected tokens, no invented timings, 100% structural monotonicity; ≥95% observed word edges within 150 ms vs independent labels; unresolved evidence held. |
| Quality | Calibrated clean/noisy/clipped/reverb/upsampled fixtures: reject corrupted and low-bandwidth examples, preserve context scopes and nulls; listener agreement measured by region. |
| Accent retention | Regional listeners compare native and model-prepared derivative, blind paired test; ≥90% judged no material accent change, report sample sizes/intervals; no region with >10 percentage-point acceptance disparity without investigation and recalibration. |
| Dedup and split | Trim/gain/transcode duplicates, same transcript/different speakers and related programmes: ≥95% seeded reuse recall, ≥99% precision on labelled pairs; zero confirmed cross-split reuse or shared group IDs. |
| Rights & privacy | Missing/expired/revoked grant, unauthorized derivative, public URL only, credentials or private metadata: fail closed; zero successful unauthorized reads/exports/training starts in adversarial fixtures. |
| Lifecycle & durability | Restart, quota, expiry, cancellation, tamper, partial export, unknown version, path traversal, unavailable validator: reject or recover idempotently; no raw logs or orphaned promotion. |
| SonicMoves pilot | Deterministic import and run lineage; independent regional listeners assess intelligibility, naturalness, regional authenticity, unwanted identity resemblance; holdout ASR WER and region-specific error, MOS/CI; no release until agreed baseline and consent conditions pass. |

Pilot thresholds beyond the existing selector are proposals: calibrate on a consented representative development set and freeze before qualification. Use confidence intervals, speaker/source-group bootstrap and per-dialect distributions; no declaration of parity from small samples. Initially target at least 10 independent consenting speaker/session groups per priority dialect for pilot analysis, expanding before generalization claims. Track accepted hours, unique speakers, phonetic coverage, rejection reasons, overlap and reuse rates, review effort, capture/analysis real-time factor, expiry events and export/revalidation failures. A real run must demonstrate bounded memory, disk, queue growth and stop behavior, not just synthetic correctness.

# 9. Open decisions and risks

- Confirm the SonicMoves repository location and implementation state. The consumer is a design, not existing code.

- Select first consented regional cohorts and settle actual license and voice-consent terms, including derivative use, model distribution, inference purpose, withdrawal and retention obligations.

- Pin a StemLab version supporting all observed analysis APIs and choose benchmark providers for VAD/alignment, with explicit licenses and local device tests.

- Decide whether to keep the existing 3–20 s train-candidate range or qualify a separate short-flourish profile. Do not silently merge profiles.

- Decide validation broker transport and lease duration, and how checkpoint withdrawal and deletion are enforced when SonicMoves runs on a separate machine.

- Address selection bias: high technical scores may favor studios and standard accents; use stratified review and documented quality exceptions only via requalification, not weaker consent.

# 10. Research references

Research register dated 28 December 2026. References support design rationale and candidate technologies, not the numerical pilot thresholds above. Papers/model repositories must also be checked for current checkpoint and dataset licensing before adoption.

[R1] Zen, H. et al. (2019). *LibriTTS: A Corpus Derived from LibriSpeech for Text-to-Speech.* Interspeech. DOI [10.21437/Interspeech.2019-2441](https://doi.org/10.21437/Interspeech.2019-2441); [arXiv:1904.02882](https://arxiv.org/abs/1904.02882); [dataset](https://openslr.org/60/). Supports 24 kHz corpus, sentence segmentation and context.

[R2] Koizumi, Y. et al. (2023). *LibriTTS-R: A Restored Multi-Speaker Text-to-Speech Corpus.* Interspeech. [arXiv:2305.18802](https://arxiv.org/abs/2305.18802). Supports quality-restoration research; preservation of native audio and accent-specific validation remain project decisions.

[R3] *Emilia: A Large-Scale, Extensive, Multilingual, and Diverse Dataset for Speech Generation* (2025). [arXiv:2501.15907](https://arxiv.org/abs/2501.15907); [Emilia-Pipe](https://github.com/open-mmlab/Amphion/blob/main/preprocessors/Emilia/README.md). Supports in-the-wild spontaneous speech pipeline, segmentation and diversity.

[R4] Silero Team. *Silero VAD* (software). [Repository and documentation](https://github.com/snakers4/silero-vad). Candidate VAD implementation; compare pinned version with labelled regional speech.

[R5] Bredin, H. et al. (2020). *pyannote.audio: Neural Building Blocks for Speaker Diarization.* ICASSP. [arXiv:1911.01255](https://arxiv.org/abs/1911.01255); [3.1 model card](https://huggingface.co/pyannote/speaker-diarization-3.1). Supports speech activity, speaker turns and overlap evaluation.

[R6] Subakan, C. et al. (2021). *Attention Is All You Need in Speech Separation.* ICASSP. [arXiv:2010.13154](https://arxiv.org/abs/2010.13154); [SpeechBrain SepFormer WHAMR 16 kHz](https://huggingface.co/speechbrain/sepformer-whamr16k). Candidate separation benchmark, not proof of accent fidelity.

[R7] *Automatic accent identification as an analytical tool for accent robust automatic speech recognition.* Speech Communication. [Publisher record](https://www.sciencedirect.com/science/article/pii/S0167639317300043). British Isles accent diversity and relation between accent modelling and ASR.

[R8] Feng, S., Halpern, B. M., Kudina, O., Scharenborg, O. (2024). *Towards inclusive automatic speech recognition.* Computer Speech & Language 84, 101567. DOI [10.1016/j.csl.2023.101567](https://doi.org/10.1016/j.csl.2023.101567). Supports subgroup bias measurement; study languages are Dutch and Mandarin, not direct UK validation.

[R9] Bain, M., Huh, J., Han, T., Zisserman, A. (2023). *WhisperX: Time-Accurate Speech Transcription of Long-Form Audio.* Interspeech. [arXiv:2303.00747](https://arxiv.org/abs/2303.00747). Supports VAD cut/merge and forced alignment for word timestamps.

[R10] McAuliffe, M., Socolof, M., Mihuc, S., Wagner, M., Sonderegger, M. (2017). *Montreal Forced Aligner: Trainable Text-Speech Alignment Using Kaldi.* Interspeech, 498–502. DOI [10.21437/Interspeech.2017-1386](https://doi.org/10.21437/Interspeech.2017-1386). Supports independent word/phone alignment and pronunciation dictionaries.

[R11] Reddy, C. K. A. et al. (2022). *DNSMOS P.835: A Non-Intrusive Perceptual Objective Speech Quality Metric to Evaluate Noise Suppressors.* ICASSP. [arXiv:2110.01763](https://arxiv.org/abs/2110.01763). Separate speech, background and overall estimates; needs local calibration.

[R12] AcoustID. *Chromaprint* (software). [Repository and documentation](https://github.com/acoustid/chromaprint). Supports near-identical recording fingerprinting as a candidate indexing technique; short speech needs independent benchmarking. Existing StemLab fingerprint remains first choice.
