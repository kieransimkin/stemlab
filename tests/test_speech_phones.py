import json

import numpy as np
import pytest

from stemlab.speech_phones import compare_words, PhoneCTC, snapshot, vocabulary

LABELS = ('<pad>', 'a', 'ɑː', 't')


def emissions(ids):
    p = np.full((len(ids), len(LABELS)), .01)
    p[np.arange(len(ids)), ids] = .97
    return np.log(p), 400 + (len(ids)-1)*320


def test_variants_are_compared_not_inferred():
    values, frames = emissions([0, 2, 2, 0, 3, 0])
    result = compare_words(values, LABELS, 0, frames, [
        {'start': 0, 'end': frames, 'variants': [['a', 't'], ['ɑː', 't'], ['z']]}])[0]
    assert result['greedy_phones'] == ['ɑː', 't']
    assert result['best_hypothesis'] == ['ɑː', 't'] and result['margin'] > 0
    assert result['variants'][0]['status'] == 'unsupported'
    best = next(v for v in result['variants'] if v['phones'] == ['ɑː', 't'])
    assert best['intervals'] == [{'phone': 'ɑː', 'start': 360, 'end': 1000},
                                 {'phone': 't', 'start': 1320, 'end': 1640}]


def test_repeated_phones_require_blank_and_unknown_is_not_guessed():
    values, frames = emissions([1, 0, 1])
    word = {'start': 0, 'end': frames, 'variants': [['a', 'a']]}
    result = compare_words(values, LABELS, 0, frames, [word])[0]
    assert result['greedy_phones'] == ['a', 'a']
    assert result['variants'][0]['intervals'][0]['end'] < result['variants'][0]['intervals'][1]['start']
    assert compare_words(values, LABELS, 0, frames, [{**word, 'variants': []}])[0]['status'] == 'unknown'
    assert compare_words(values, LABELS, 0, frames, [{**word, 'variants': [['a']*4]}])[0]['variants'][0]['status'] == 'insufficient-frames'


@pytest.mark.parametrize('change', ['nan', 'unnormalized', 'clock', 'overlap', 'duplicate'])
def test_invalid_evidence(change):
    values, frames = emissions([0, 1, 0, 3, 0])
    words = [{'start': 0, 'end': frames, 'variants': [['a', 't']]}]
    if change == 'nan':
        values[0, 0] = np.nan
    elif change == 'unnormalized':
        values[0] = -1
    elif change == 'clock':
        frames += 400
    elif change == 'overlap':
        words += words
    elif change == 'duplicate':
        words[0]['variants'] *= 2
    with pytest.raises(ValueError):
        compare_words(values, LABELS, 0, frames, words)


def test_pin_validation_before_runtime_load(tmp_path):
    for name in ('config.json', 'preprocessor_config.json', 'model.safetensors'):
        (tmp_path / name).write_bytes(b'fixture')
    (tmp_path / 'vocab.json').write_text(json.dumps(dict(zip(LABELS, range(4)))), encoding='utf-8')
    fingerprint = snapshot(tmp_path)
    assert vocabulary(tmp_path) == (LABELS, 0)
    (tmp_path / 'model.safetensors').write_bytes(b'changed')
    with pytest.raises(ValueError, match='fingerprint'):
        PhoneCTC(tmp_path, expected_fingerprint=fingerprint, transformers_version='fixture', torch_version='fixture')
