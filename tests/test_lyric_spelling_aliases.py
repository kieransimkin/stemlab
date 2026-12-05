import pytest

from stemlab.word_alignment import reconcile


def test_explicit_orthographic_alias_retains_original_observation_and_clock():
    observed = [dict(word="gray", start=1.24, end=1.53, probability=.8)]
    assert reconcile("grey", observed, 3)["matched_words"] == 0
    result = reconcile("grey", observed, 3, spelling_aliases={"grey": ["gray"]})
    word = result["words"][0]
    assert (word["word"], word["observed_word"], word["start"], word["end"]) == ("grey", "gray", 1.24, 1.53)
    assert word["match"] == "reviewed_spelling_variant"
    assert "observed_spelling_variant" in word["review_reasons"]
    assert not result["accepted"]
    assert observed[0]["word"] == "gray"


def test_alias_remains_bound_to_the_same_canonical_occurrence():
    result = reconcile("grey\n\ngrey", [dict(word="gray", start=5, end=5.4)], 8,
                       line_windows={1: (0, 2), 3: (4, 7)}, spelling_aliases={"grey": ["gray"]})
    assert result["words"][0]["start"] is None
    assert result["words"][1]["start"] == 5


@pytest.mark.parametrize("aliases", [{"star lights": ["starlights"]}, {"word": ["two words"]}, {"grey": "gray"}])
def test_alias_cannot_split_or_invent_multiword_timing(aliases):
    with pytest.raises(ValueError, match="single-word"):
        reconcile("star lights", [], 3, spelling_aliases=aliases)
