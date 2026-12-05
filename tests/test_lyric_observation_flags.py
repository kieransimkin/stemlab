import pytest

from stemlab.lyric_ensemble import _observation


def test_json_adapter_preserves_acoustic_flags_alongside_crop_diagnostics():
    row = dict(source="ctc", family="wav2vec2", frame=1000, strength=.9,
               review_reasons=["weak_letter_evidence", "weak_letter_evidence"],
               crop_repeat=dict(original_crop_frames=[1000, 5000], repeat_crop_frames=[500, 5000], frame=500))
    observation, check = _observation(row, "onset", 1000, 10000)
    assert observation.review_reasons == ("weak_letter_evidence", "follows_decode_crop_edge")
    assert not check["stable"]


@pytest.mark.parametrize("flags", ["weak_letter_evidence", [""], [False]])
def test_malformed_acoustic_flags_are_not_silently_ignored(flags):
    with pytest.raises(ValueError, match="review reasons"):
        _observation(dict(source="ctc", family="wav2vec2", frame=1000, strength=.9,
                          review_reasons=flags), "onset", 1000, 10000)
