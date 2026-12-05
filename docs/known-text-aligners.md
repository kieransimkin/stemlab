# Parakeet CTC and SOFA-SynthGT

These optional adapters use the existing `stemlab evidence` runner, subprocess
isolation and provenance reports. Supply artist-approved **English** text and
an exact vocal recording. They add independent timing candidates, preserve
canonical spelling, contractions, line numbers and repeated-word occurrences,
and leave listening approval pending.

![Independent workers produce source-frame word candidates and native phoneme evidence](known-text-alignment-flow.svg)

*Generated contract illustration, not a capture of inference or a model-quality result.*

For a real bounded integration check, see [the four-model synthetic comparison](../examples/known-text-aligners/README.md).
It retains actual word intervals and pairwise differences, with no singing-accuracy ranking.

| Adapter | Native model path | Bounded input | Terms |
| --- | --- | --- | --- |
| `parakeet_ctc` | Transformers ParakeetForCTC emissions, StemLab ordered CTC decoder | up to 360 seconds, 4096 tokens, 16 million decoder cells | [NVIDIA checkpoint](https://huggingface.co/nvidia/parakeet-ctc-0.6b), CC-BY-4.0 |
| `sofa_synthgt` | SOFA acoustic model and native edge-aware phoneme decoder | up to 30 seconds, 2048 phoneme/silence states | [SynthGT checkpoint](https://huggingface.co/Silasimo/SOFA-SynthGT), CC-BY-NC-SA-4.0; [SOFA code](https://github.com/qiuqiao/SOFA), MIT |

Parakeet is speech-trained. SOFA targets singing, but neither integration nor a
successful inference establishes accuracy on a song. The SOFA checkpoint remains
an explicit non-commercial research choice; keep licence eligibility separate
from whether the worker is installed. Neither adapter is a default model or
part of the `all` extra.

## Install separate workers and pin models

Use Python 3.11 workers. Install the current StemLab release with
`danceflow-stemlab[evidence-parakeet]` in one environment and
`danceflow-stemlab[evidence-sofa]` in another. Pin a compatible official Torch /
TorchAudio pair for the host. CPU qualification used 2.9.1+cpu for both; Parakeet
used Transformers 4.57.6. The SOFA inference frontend uses modern librosa 0.11
and NumPy 1.26, rather than installing the upstream legacy training stack.

Keep every checkpoint, framework cache and worker under the owning project's
ignored `models/` directory. Download only the selected models. Parakeet accepts
a local Hugging Face snapshot directory containing config, tokenizer,
preprocessor and model.safetensors. Explicit `--allow-model-downloads` also
allows its upstream library to resolve the model ID.

SOFA requires an **operator-reviewed local bundle**, even when downloads are
allowed. A flag never clones or executes a remote repository:

```text
models/sofa-synthgt/<checkpoint-revision>/
  SynthGT.ckpt
  vocab.yaml
  global_config.yaml
  stemlab-provenance.json       # retain source/model revisions and file hashes
  pronunciations.json          # optional reviewed word -> phoneme list
  source/
    modules/                   # qiuqiao/SOFA, reviewed revision below
```

The qualified checkpoint revisions are
Parakeet `ad09ba1cc62743fbc9814de5d2016fca9096485a` and
SynthGT `b4e889bcb5c836fc9a0c219eb8c70c609d47ea73`, with SOFA source
`9549c6a86d16019c817eefe4bb8183405da524cc`. Review and retain their upstream
licences. Do not redistribute these weights inside a wheel or Git release.
SOFA uses tensor-only checkpoint loading with `weights_only=True`, strict model
state validation and the bundle vocabulary. Incompatible checkpoints fail;
there is no unrestricted pickle fallback.

## Run the same supplied text through both models

```bash
stemlab evidence vocals-30s.wav -o comparison-new \
  --model parakeet_ctc --model sofa_synthgt \
  --canonical-text lyrics-for-this-excerpt.txt --device cpu \
  --backend-python parakeet_ctc=/project/models/parakeet-worker/bin/python \
  --backend-python sofa_synthgt=/project/models/sofa-worker/bin/python \
  --model-path parakeet_ctc=/project/models/parakeet-snapshot \
  --model-path sofa_synthgt=/project/models/sofa-bundle
```

Use native Windows Python paths where applicable. For a saved StemLab analysis,
the usual vocal-stem routing is retained. `--evidence-model` also selects either
adapter during a new analysis. Provide bounded inputs: a complete song longer
than 30 seconds is rejected by SOFA. When cropping, retain the original master
hash, exact start-inclusive/end-exclusive source frames and matching excerpt
lyrics. Add the crop origin once when comparing against a master; the output
clock is always that of the supplied file, starting at frame zero.

## Preserve and compare outputs

Each worker writes its own `request.json`, `backend.log`, `backend.json`,
`alignment.json`, `alignment.csv` and provenance in the parent `report.json`.
The normalized schema `stemlab.forced-alignment.v1` includes the input SHA-256,
sample rate, frame count, native source-frame word intervals and every canonical
occurrence. Intervals are half open. Non-finite, missing, overlapping or
unrenderable words fail explicitly. Clipped model padding is flagged.

Parakeet retains token IDs, token-to-word ownership, native CTC frame spans and
its 80 ms emission hop. Adjacent repeated labels require a blank. Standalone
whitespace tokens do not become word boundaries. Its token-posterior score is
uncalibrated; it is not a probability that a sung word is correct.
CTC token activations can be brief spikes inside a longer word. These minimal
emission spans do not independently establish complete phonetic duration or an
acoustic release. Every Parakeet word retains the review flag
`ctc_token_occupancy_not_phonetic_duration`; use independent boundary evidence
and listening before adopting word highlights. Blank frames are not silently
expanded into invented word durations.

SOFA retains `phonemes.json`, including native predicted phoneme intervals,
the supplied phone-to-word occurrence mapping and the exact dictionary
pronunciation selected for each word. CMU dictionary stress suffixes are removed
to match the checkpoint's phone vocabulary. Unknown words fail explicitly.
Add a reviewed `pronunciations.json`, for example `{"qxz": ["k", "s"]}`, when
a canonical word is absent. Lowercase normalized word keys map to non-silence
phone lists from `vocab.yaml`; spelling is never silently changed. Only the
native global score is reported; per-word confidence is not invented.

Compare source-frame starts and releases separately, on the same input hash and
canonical occurrences. Retain Qwen and the existing wav2vec2 CTC results as
separate families where available. Use [the ensemble request format](lyric-boundaries.md#combine-saved-model-observations)
for reviewed observations; map crops to the master explicitly and preserve
weakness/crop flags. Disagreement measures model spread. It does not identify a
winner without independent listening annotations. Keep artist-approved LRCs and
word tracks read-only until review.

## Share trusted worker bindings with CLI, Python and MCP

An operator can set `STEMLAB_PROJECT_BACKENDS` to an absolute local JSON inventory
with schema `stemlab.local-backend-inventory.v1` and an `evidence` object:

```json
{
  "schema": "stemlab.local-backend-inventory.v1",
  "evidence": {
    "parakeet_ctc": {
      "python": "/project/models/parakeet-worker/bin/python",
      "model_path": "/project/models/parakeet-snapshot",
      "dependency_status": "import_and_closure_verified"
    }
  }
}
```

Set this in the **trusted host environment before starting the server**.
`EvidenceConfig` fills missing bindings for selected models on every new request,
so the CLI, Python API and MCP evidence job use the same operator-provisioned
worker. Explicit CLI/API mappings win. No model, device or download is enabled
by the inventory. Unavailable workers fail explicitly. Inventory and checkpoint
paths must exist; keep this configuration and its executable paths private.
MCP clients still cannot supply arbitrary backend executables, model paths or
an inventory path. An already running service needs its ordinary controlled
restart before it can inherit a changed host environment.
