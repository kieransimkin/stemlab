# Coordinated released-viewer workflow

## Checkout layout and command

Use three sibling Git checkouts, with these exact project names:

```text
Projects/
  DanceRudiments/
  react-timeline-sequence/
  stemlab/
```

Run the canonical coordinator from the **Projects** directory:

```powershell
.\stemlab\scripts\Release-DanceFlow.ps1 -ProjectsRoot .
.\stemlab\scripts\Release-DanceFlow.ps1 -ProjectsRoot . -Execute
```

The first command is a preview. It performs read-only prerequisite, repository,
release and tag checks, and creates no commit, release, tag or state file. The
second explicitly authorizes the displayed release sequence: scoped commits,
normal pushes to main, and new version tags. For the initial migration kit use
`.\release-kit\Release-DanceFlow.ps1` instead; keep its Python coordinator and
three `patches/` files beside it. That kit applies the matching repository patches
before preparing each release. Do not manually apply the same patches first.

Requirements: PowerShell 5.1 or later, **Node.js 24** with npm, **Python 3.11 or
later** available as `python`, Git and GitHub CLI (`gh auth login`). All checkouts
must have the expected official origin, be clean, and be on main. Use normal Git
credentials with permission to push the intended commits/tags; workflow-file
changes may require additional token permission. The script refuses unrelated
local work and does not stash, discard, reset, force-push or bypass branch rules.
With protected main, merge the changes through the repository's required review
process rather than disabling protection to make this command succeed.

## Release order and version selection

The order is **react-timeline-sequence → DanceRudiments → StemLab**. Each companion
is published and verified before StemLab tries to consume it. By default the
script proposes the next minor version after the higher of that repository's
source version and latest stable GitHub release. Review the preview; explicit
`-TimelineVersion`, `-DanceRudimentsVersion` and `-StemLabVersion` overrides accept
fresh MAJOR.MINOR.PATCH versions. Prereleases, existing local/remote tags and
attempts to retag published versions are rejected.

For a StemLab-only change, preview with `-ReusePublishedCompanions`. The
coordinator resolves each latest stable GitHub tag to its exact release commit
and verifies the corresponding public registries. Local companion checkouts
must be clean and have the expected origin, but may have advanced beyond those
tags; they are not fetched, merged, built or retagged in reuse mode. The journal
records the observed checkout commit separately from the pinned published
commit. Resume revalidates that published commit and version, not development
HEAD. Moved tags, changed latest versions, stale registries and companion
patches still block reuse. Only the fresh StemLab tag is created.

For each repository the coordinator prepares a version commit, pushes main,
waits for the required workflows for **that exact commit**, and only then pushes
a new annotated `vX.Y.Z` tag. It polls at 15-second intervals, with a configurable
`-TimeoutMinutes` (default 420) for each workflow wait. Cancelled, skipped-required,
missing and failed workflows are not success. It reports failed workflow URLs
and stops before releasing downstream code.

The tag push is the release trigger. The repository's existing GitHub Actions
workflows build and publish packages using its configured credentials or trusted
publishing; the terminal does not run `npm publish`, upload wheels, or create a
second GitHub release. A tag or GitHub release alone does not establish registry
availability. Package/index propagation is checked before proceeding.

Some push workflows have path filters. A metadata-only preparation commit can
therefore have green source checks while its required standalone build is
absent. After a one-minute registration window, an executing coordinator
dispatches only missing required workflows on the planned ref, after checking
that the ref still names the planned SHA. It waits for the real result with the
same SHA and ref. A dispatch request alone is not success. Preview never starts
workflows; failed/skipped runs, missing results and older commits remain holds.

## Latest stable releases, with an auditable build snapshot

**StemLab always targets the latest stable official viewer releases.** Neither a
sibling checkout, an unreleased main commit, a local `file:`/vendor tarball nor an
arbitrary Actions-variable override is an acceptable production dependency.

`python scripts/configure_viewer_build.py` in StemLab resolves both official
GitHub `releases/latest` records, resolves each tag to its immutable commit and
requires corresponding public npm/PyPI versions to agree. It installs the
published `react-timeline-sequence` version from npm, rebuilds the real Vite web
bundle, runs the channel-grouping tests, and records the versions, commits and
registry integrity values in `.github/viewer-releases.json`. The matching build
receipt is `.github/viewer-build.json`. The existing
`.github/dancerudiments-recording-ref` is now derived from the selected **release**
commit; it is not a development-revision selector.

Concrete versions and registry integrity stay in `package-lock.json`. This is a
snapshot of **the latest release at synchronization**, not permission to remain
on an older release. A mutable `latest` alias on every dependency install would
let different jobs in one build use different bytes. Instead, CI checks latest
release freshness before expensive processing, fails clearly on a stale or
incomplete release, and then uses the same immutable snapshot throughout that
build. An old tag rerun after a newer companion release can therefore fail the
freshness gate; prepare a fresh StemLab release instead of moving an old tag.

The native recording package is installed from a published binary wheel for the
selected release and SHA-256 checked against its recorded PyPI metadata. There
is no source-build fallback when a wheel is unavailable. Source checkout of that
same release commit is retained only for companion regression scripts and
licensing. Base StemLab installation still does not require DanceRudiments; its
optional `rudiments` extra has the synchronized release as its minimum, and fresh
pip resolution can select newer stable versions. Existing installed environments
do not silently self-upgrade during application startup.

The daily/manual **Update released viewer dependencies** workflow in StemLab
proposes new registry versions, lockfile, metadata and rebuilt frontend together
in a pull request. It does not auto-merge, publish packages or deploy Pages.
GitHub must permit Actions-created PRs; required review/Actions approval is
retained. A candidate missing the display APIs fails rather than silently falling
back to an older release. Merge a green update and release StemLab through this
same workflow. Until that update is merged, freshness CI deliberately reports
that main is stale rather than falsely claiming it uses the newest release.

## What must be committed together in StemLab

The helper's outputs are `package.json`, `package-lock.json`, `pyproject.toml`,
`.github/viewer-releases.json`, `.github/viewer-build.json`,
`.github/dancerudiments-recording-ref`, `src/stemlab/web/app.js`, and
`src/stemlab/web/timeline.css`. Do not commit only React source changes. The
coordinator stages these explicit files plus the reviewed kit/version/doc changes,
never arbitrary files from the working tree. The old local archive is removed
only when it is named by the old helper's metadata and its checksum still matches.

Frontend build inputs are hashed with normalized LF line endings; generated
JavaScript/CSS retain exact LF bytes under `.gitattributes`. Release/source/hash
metadata are evidence, not a substitute for the genuine npm build. Never add a
capability marker to old JavaScript merely to satisfy a test.

## Publication and Pages verification

StemLab's tagged release invokes the existing combined Arcadians workflow. It
keeps all five examples in one deployment:

- `timeline/arcadians/`: complete analysis with master and drum/percussion beat
  hypotheses, overlaid audio lanes, time/height controls and five pitched-stem
  MIDI note lanes/native downloads (the `arcadians-core-v3` recipe);
- `arcadians/`: the original 48 master-derived recordings;
- `arcadians-stems/`: 60 actual different-stem two-dimensional recordings;
- `arcadians-fourier/`: full master, 4/8/16/32/64/128-band shared viewers with every-resolution native/bar/audio checks.
- `arcadians-averages/`: 180 peak/average/moving-average comparisons.

The four movement galleries use the released shared X–Y/bar harness. Each bar
corresponds to one stored dimension. Native sampling, complete-analysis checks,
audio-clock seeking, browser controls, HTTP range responses and post-deployment
public checks remain required. BeatNet and BeatThis run **after separation**, on
both the master and labelled drums/percussion; the master pass is not replaced.

The coordinator checks that the Pages deployment job actually ran successfully,
downloads the tested site and browser reports, and runs StemLab's existing
artifact and live URL/audio verifiers again. This final verification downloads
hundreds of megabytes of real-song assets. A package-only green run with skipped
Pages cannot be reported as complete. CI browser synchronization evidence is not
a claim of subjective listening QA in the PowerShell terminal.

Do **not** separately start the manual Arcadians workflow while the tagged
release is already running it. Keep Settings → Pages → Source set to GitHub
Actions and `STEMLAB_PAGES_ENABLED=true`. The script checks these and never
changes permissions, environment approvals, secrets or protection rules.
Approvals for `npm`, `pypi`, `nuget` or `github-pages` may require maintainer action.
The configured registry trusted publishers/credentials must already be valid.
Optional Conan, Docker Hub or MCP Registry destinations retain their existing
opt-in conditions and are not falsely reported as having published when skipped.

## Interrupted runs and failures

The session file defaults to `.danceflow-release-<StemLab version>.json` beside the three
checkouts, outside their Git histories. It stores the workspace, versions, source IDs,
phase, workflow IDs and kit hashes—never credentials. Preview prints the selected
journal; keep the same version when executing and resuming. For example:

```powershell
.\stemlab\scripts\Release-DanceFlow.ps1 -ProjectsRoot . -StemLabVersion 1.18.2 -Execute -Resume
```

An existing `.danceflow-release-session.json` is preserved. A matching legacy
journal can be resumed explicitly with `-StateFile`; unrelated historical versions
are reported without blocking a fresh version. If multiple journals exist, specify
`-StemLabVersion` or `-StateFile` rather than guessing. Workspace and version
mismatches stop resume with the recorded details. Keep the original kit and
release policy. Never delete or rewrite a journal to bypass a release gate.

A prepared/tagged release resumes the same source and checks; it does not bump
again, retag, overwrite packages or push a replacement asset. Approve waiting
jobs or resolve a transient infrastructure problem and rerun those **same-commit**
jobs before resuming. The script never automatically reruns failed workflows.

A build failure before its version commit leaves its local edits for inspection.
A code fix, moved checkout, edited kit, unexpected dirty file or changed tag stops
resume: do not edit journal SHAs to bypass this safeguard. Review and commit the
fixes, complete or abandon the partial release deliberately, and start a new
session with a different `-StateFile` and fresh versions for any already-tagged
projects. Existing published tags/assets remain intact. The coordinator is
conservative: it uses the recorded new or reused releases and does not guess how to adopt a
partially edited release or roll it back.

## Source of truth

Use the actual YAML and release-version scripts in each repository. GitHub
workflow-token event restrictions are documented at
https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication
and event triggers at
https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows.
Registry tags/locking: https://docs.npmjs.com/cli/commands/npm-dist-tag and
https://docs.npmjs.com/cli/commands/npm-ci. Never bypass a failed publication gate
because an older artifact or a different commit was green.

## Partial publication and registry storage

`check_viewer_build.py --latest` reports both observed versions when the latest
official GitHub release and its registry disagree. Stop at that gate and inspect
the companion publication job. An uploaded GitHub asset, successful native test,
or merged source commit does not establish registry publication.

The release coordinator reports each required registry independently (including
NuGet membership), with expected and observed versions. A mismatch in preview
stops immediately rather than silently polling for 15 minutes. In execute mode,
index propagation retains the bounded window with visible countdown messages.
When publication is incomplete, the coordinator inspects required workflows for
the exact tag and commit, reports failed job/step links, and prints a suggested
`gh run rerun <run-id> --failed --repo <owner/repo>` command. It stops on a known
failed release workflow; it never retries or modifies releases automatically.
Review the failure and rerun the existing tag workflow after resolving its cause.
For example, a failed Windows ARM64 SDK setup can prevent the six-platform NuGet
package from being built even when GitHub, PyPI and npm already show the new version.

On 2026-11-01, the official APIs reported DanceRudiments GitHub **v0.4.7** while
PyPI still reported **0.4.5**. The v0.4.7
[publish-pypi job](https://github.com/kieransimkin/DanceRudiments/actions/runs/39871770870/job/120154290836)
failed with HTTP 400 because the `dancerudiments` project's total storage had
reached its **10 GB** limit. This is a project-storage failure, not an
authentication failure or a reason to use a different dependency source.

The owner can inspect current usage on
[PyPI project settings](https://pypi.org/manage/project/dancerudiments/settings/)
and follow PyPI's
[project-size increase process](https://docs.pypi.org/project-management/storage-limits/#requesting-a-project-size-limit-increase).
Preserve existing releases and pinned consumers; yanking does not free storage.
DanceRudiments' current source enforces compact wheel, sdist and aggregate upload
budgets, but a smaller future release does not itself increase the account's
remaining quota.

After sufficient quota is available, recover the original publication using its
unchanged, verified artifacts and existing release identity, or publish a fresh
validated version through the coordinator. Never move the old tag or replace its
assets with a rebuilt version. Recheck GitHub/PyPI agreement before synchronizing
StemLab's dependency snapshot and genuinely rebuilding its frontend.

## This repository's role

StemLab owns analysis, input-to-lane adaptation, DSP/batch generation and the
combined Arcadians deployment. The reusable timeline and motion renderer remain
in their companion packages; do not copy their engines into StemLab. The release
version is `src/stemlab/__init__.py` (the distribution is `danceflow-stemlab`).
The coordinator updates both source plugin manifests and MCP registry version
fields in the same commit; bumping only `__init__.py` violates identity CI.
The release coordinator runs the package's existing tag pipeline, including
PyPI, GitHub assets, container and applicable plugin publication. It verifies
PyPI latest and the actual combined Pages deployment before declaring completion.

Developer checks after synchronization:

```powershell
python scripts/check_viewer_build.py --latest
npm ci
npm run build:web
node --test tests/web/audio-channels.test.mjs
python -m pytest tests/test_viewer_releases.py tests/test_release_suite.py tests/test_viewer_controls.py
python -m ruff check src tests scripts
```

No network refresh occurs inside ordinary unit tests; registry metadata and
release orchestration use explicit fixtures/mocks. The CI freshness guard and
release command perform real online checks. The PowerShell parser CI check parses
the wrapper without executing commits, tags or publication.

### HTTPS certificate failures

The viewer resolver logs the official host before its HTTPS request. For an expired certificate, check system UTC time, trusted certificates and HTTPS proxy configuration using the exact Python runtime selected by the release script. Fix the trust failure before resuming the unchanged release session. Never use unverified TLS contexts, disable npm strict SSL, or mark a host trusted to bypass validation.
