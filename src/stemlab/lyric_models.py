"""Pinned, local-only English CTC acoustic views for lyric boundary evidence."""

from __future__ import annotations

from dataclasses import asdict, dataclass


@dataclass(frozen=True)
class LyricCTCModel:
    bundle: str
    checkpoint: str
    sha256: str
    family: str
    license: str = "MIT"


CTC_MODELS = {
    "wav2vec2_base_960h": LyricCTCModel(
        "WAV2VEC2_ASR_BASE_960H",
        "wav2vec2_fairseq_base_ls960_asr_ls960.pth",
        "488fd4f16de84438ffc945334278c1b9fb9b7159a806c1080b16111a958c945d",
        "wav2vec2_ctc",
    ),
    "wav2vec2_large_lv60k_960h": LyricCTCModel(
        "WAV2VEC2_ASR_LARGE_LV60K_960H",
        "wav2vec2_fairseq_large_lv60k_asr_ls960.pth",
        "7a88965716fbd598a595209bf45c1210a18a6935cfb0cf53527fc986c5543ac7",
        "wav2vec2_ctc",
    ),
    "hubert_large_960h": LyricCTCModel(
        "HUBERT_ASR_LARGE",
        "hubert_fairseq_large_ll60k_asr_ls960.pth",
        "6bb42b9561e77d6180bedd03258d69a1f1eecd21fd13bf74827d2c05ab56ae76",
        "hubert_ctc",
    ),
}
DEFAULT_CTC_MODEL = "wav2vec2_base_960h"


def ctc_model(name: str) -> LyricCTCModel:
    if name not in CTC_MODELS:
        raise ValueError("Unknown lyric CTC model: " + str(name))
    return CTC_MODELS[name]


def model_catalogue() -> list[dict]:
    return [
        dict(
            id=name,
            **asdict(model),
            sample_rate=16000,
            source_url="https://download.pytorch.org/torchaudio/models/" + model.checkpoint,
            documentation="https://docs.pytorch.org/audio/stable/generated/torchaudio.pipelines."
            + model.bundle
            + ".html",
            policy="Explicit local checkpoint only; speech-trained estimates, not singing accuracy. "
            "Views in the same family never gain extra independent votes.",
        )
        for name, model in CTC_MODELS.items()
    ]
