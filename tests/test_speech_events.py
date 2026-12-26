import math

import pytest

from stemlab.speech_events import clean_speech, summarize, window_bounds, SpeechEventClassifier


def test_windows_cover_whole_source():
    bounds = window_bounds(11 * 16000, 5)
    assert bounds[0][0] == 0 and bounds[-1][1] == 11 * 16000
    assert all(b == c for (_, b), (c, _) in zip(bounds, bounds[1:]))
    assert max(b-a for a,b in bounds) <= 5 * 16000
    with pytest.raises(ValueError):
        window_bounds(0, 5)


def test_independent_scores_and_weighted_clean_duration():
    clean = {"Speech": .9, "Music": .1, "Singing": .1}
    music = {**clean, "Music": .9}
    singing = {**clean, "Singing": .8}
    assert clean_speech(clean, speech_threshold=.5, music_threshold=.25)
    for events in (music, singing):
        assert not clean_speech(events, speech_threshold=.5, music_threshold=.25)
    windows = [{"frames": 90, "events": clean}, {"frames": 10, "events": music}]
    settings = dict(speech_threshold=.5, music_threshold=.25, min_clean_fraction=.8)
    assert summarize(windows, 100, **settings) == {
        "clean_fraction": .9, "passes": True, "windows": 2, "frames": 100}
    with pytest.raises(ValueError, match="coverage"):
        summarize(windows, 101, **settings)
    with pytest.raises(ValueError, match="score"):
        clean_speech({**clean, "Speech": math.nan}, speech_threshold=.5, music_threshold=.25)


def test_score_windows_preserves_source_samples():
    scorer = SpeechEventClassifier.__new__(SpeechEventClassifier)
    lengths = []
    def predict(signal):
        lengths.append(len(signal))
        return {"Speech": .9, "Music": .1, "Singing": .1}
    scorer.predict = predict
    rows = scorer.score_windows(range(11*16000), window_seconds=5)
    assert sum(lengths) == 11*16000
    assert [r["frames"] for r in rows] == lengths
    assert rows[0]["start_sample"] == 0 and rows[-1]["end_sample"] == 11*16000


def test_constructor_requires_local_snapshot_before_loading_runtime(tmp_path):
    with pytest.raises(ValueError, match="absolute local"):
        SpeechEventClassifier("not-a-local-snapshot")
    with pytest.raises(ValueError, match="explicit CPU"):
        SpeechEventClassifier(tmp_path, device="auto")
