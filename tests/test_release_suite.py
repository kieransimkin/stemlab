"""Release coordinator safety/ordering tests. No registry writes or real releases."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import subprocess
import sys

import pytest
import yaml

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import release_suite as rs


def options(root, **values):
    data = dict(projects_root=root, state_file=None, patch_dir=None, timeout_minutes=1,
                execute=True, resume=False, reuse_published_companions=False,
                dancerudiments_version='', timeline_version='', stemlab_version='')
    data.update(values)
    return argparse.Namespace(**data)


def fake_run(name='ci.yml', *, number=1, sha='a' * 40, branch='main', event='push', status='completed', conclusion='success'):
    return dict(id=number, path='.github/workflows/' + name, head_sha=sha, head_branch=branch,
                event=event, status=status, conclusion=conclusion, html_url='https://github.com/example/actions/runs/' + str(number))


def test_version_selection_uses_higher_source_or_release():
    assert rs.next_minor('0.2.2', '0.2.2') == '0.3.0'
    assert rs.next_minor('0.2.4', '0.2.4') == '0.3.0'
    assert rs.next_minor('1.4.2', '1.4.2') == '1.5.0'
    assert rs.next_minor('1.8.0', '2.1.0') == '2.2.0'


def test_release_python_gate_is_explicit_and_independent_of_project_support():
    assert rs.release_python_supported((3, 11, 0))
    assert rs.release_python_supported((3, 14, 0))
    assert not rs.release_python_supported((3, 10, 99))


@pytest.mark.parametrize('bad', ['main', 'latest', 'v1.2.3', '1.2.3-rc.1', '1.2', '01.2.3', '1.2.3\n'])
def test_release_version_is_strict(bad):
    with pytest.raises(ValueError):
        rs.semver(bad)


def test_runs_filter_sha_branch_event_and_choose_newest():
    good = fake_run(number=2)
    data = [fake_run(), good, fake_run(number=3, sha='b' * 40),
            fake_run(number=4, branch='v0.3.0'), fake_run(number=5, event='pull_request')]
    assert rs.select_runs(data, 'a' * 40, 'main') == {'ci.yml': good}
    assert rs.select_runs(data, 'a' * 40, 'v0.3.0')['ci.yml']['id'] == 4


def test_existing_success_does_not_hide_failed_newer_run():
    good, bad = fake_run(), fake_run(number=2, conclusion='failure')
    assert rs.select_runs([good, bad], 'a' * 40, 'main')['ci.yml'] == bad


def test_dispatched_runs_still_require_the_exact_sha_and_ref():
    good = fake_run('binary.yml', number=7, event='workflow_dispatch')
    assert rs.select_runs([good, fake_run('binary.yml', number=8, event='workflow_dispatch', sha='b'*40),
                           fake_run('binary.yml', number=9, event='workflow_dispatch', branch='other'),
                           fake_run('binary.yml', number=10, event='pull_request')], 'a'*40, 'main') == {'binary.yml': good}


def test_path_filtered_required_build_is_dispatched_and_awaited(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, timeout_minutes=2))
    calls = []
    polls = 0
    def api(name, path):
        nonlocal polls
        if path.startswith('commits/'):
            return {'sha': 'a'*40}
        polls += 1
        rows = [fake_run()]
        if polls > 1:
            rows.append(fake_run('binary.yml', number=2, event='workflow_dispatch'))
        return {'workflow_runs': rows, 'total_count': len(rows)}
    monkeypatch.setattr(suite, 'api', api)
    monkeypatch.setattr(rs, 'command', lambda args, cwd, **kw: calls.append(args))
    times = iter([0, 61, 62])
    monkeypatch.setattr(rs.time, 'monotonic', lambda: next(times))
    monkeypatch.setattr(rs.time, 'sleep', lambda value: None)
    result = suite.wait_runs('stemlab', 'a'*40, 'main', {'ci.yml', 'binary.yml'})
    assert set(result) == {'ci.yml', 'binary.yml'}
    assert calls == [['gh', 'workflow', 'run', 'binary.yml', '--repo', 'kieransimkin/stemlab', '--ref', 'main']]


@pytest.mark.parametrize('execute,moved', [(False, False), (True, True)])
def test_missing_build_never_dispatches_in_preview_or_after_ref_moves(tmp_path, monkeypatch, execute, moved):
    suite = rs.ReleaseSuite(options(tmp_path, execute=execute, timeout_minutes=2))
    monkeypatch.setattr(suite, 'api', lambda name, path: {'sha': 'b'*40} if path.startswith('commits/') else
                        {'workflow_runs': [fake_run()], 'total_count': 1})
    calls = []
    monkeypatch.setattr(rs, 'command', lambda args, cwd, **kw: calls.append(args))
    times = iter([0, 61, 200])
    monkeypatch.setattr(rs.time, 'monotonic', lambda: next(times))
    monkeypatch.setattr(rs.time, 'sleep', lambda value: None)
    with pytest.raises(ValueError if moved else TimeoutError):
        suite.wait_runs('stemlab', 'a'*40, 'main', {'ci.yml', 'binary.yml'})
    assert calls == []


def test_missing_build_dispatches_once_and_never_counts_as_success_until_observed(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, timeout_minutes=2))
    monkeypatch.setattr(suite, 'api', lambda name, path: {'sha': 'a'*40} if path.startswith('commits/') else
                        {'workflow_runs': [fake_run()], 'total_count': 1})
    calls = []
    monkeypatch.setattr(rs, 'command', lambda args, cwd, **kw: calls.append(args))
    times = iter([0, 61, 62, 200])
    monkeypatch.setattr(rs.time, 'monotonic', lambda: next(times))
    monkeypatch.setattr(rs.time, 'sleep', lambda value: None)
    with pytest.raises(TimeoutError):
        suite.wait_runs('stemlab', 'a'*40, 'main', {'ci.yml', 'binary.yml'})
    assert len(calls) == 1


@pytest.mark.parametrize('path', ['../outside', '/absolute', 'C:/absolute',
                                  r'..\\outside', 'with space', 'one\nnew'])
def test_patch_paths_are_scoped(tmp_path, path):
    patch = tmp_path / 'p.patch'
    patch.write_text(f'diff --git a/{path} b/{path}\n')
    with pytest.raises(ValueError):
        rs.patch_files(patch)


def test_patch_paths_support_regular_new_and_deleted_files(tmp_path):
    patch = tmp_path / 'p.patch'
    patch.write_text('diff --git a/README.md b/README.md\n--- a/README.md\n+++ b/README.md\n'
                     'diff --git a/scripts/a.py b/scripts/a.py\nnew file mode 100644\n')
    assert rs.patch_files(patch) == {'README.md', 'scripts/a.py'}


def test_session_must_remain_outside_repository(tmp_path):
    with pytest.raises(ValueError, match='outside'):
        rs.ReleaseSuite(options(tmp_path, state_file=tmp_path / 'stemlab/state.json'))


def test_session_atomic_save_contains_no_credentials(tmp_path):
    suite = rs.ReleaseSuite(options(tmp_path))
    suite.save()
    data = json.loads(suite.state_path.read_text())
    assert data['root'] == str(tmp_path)
    assert data['complete'] is False
    assert not suite.state_path.with_suffix('.tmp').exists()
    assert 'token' not in str(data).lower()


def test_failed_workflow_prevents_tag_creation(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    suite.state['projects']['stemlab'] = {'version': '1.5.0', 'phase': 'prepared', 'sha': 'a' * 40}
    calls = []
    monkeypatch.setattr(rs, 'command', lambda args, cwd, **kw: calls.append(args))
    monkeypatch.setattr(suite, 'api', lambda *a: {'workflow_runs': [fake_run(conclusion='failure')], 'total_count': 1})
    with pytest.raises(RuntimeError, match='CI/CD failed'):
        suite.publish('stemlab')
    assert calls == [['git', 'push', 'origin', 'HEAD:refs/heads/main']]
    assert suite.state['projects']['stemlab']['phase'] == 'prepared'


def test_missing_required_workflow_times_out_not_success(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    monkeypatch.setattr(suite, 'api', lambda *a: {'workflow_runs': [fake_run()], 'total_count': 1})
    times = iter([0, 1, 100])
    monkeypatch.setattr(rs.time, 'monotonic', lambda: next(times))
    monkeypatch.setattr(rs.time, 'sleep', lambda value: None)
    with pytest.raises(TimeoutError, match='not all required'):
        suite.wait_runs('stemlab', 'a' * 40, 'main', {'ci.yml', 'recordings.yml'})


def test_all_required_green_and_paginated_runs(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    requests = []
    def api(name, path):
        requests.append(path)
        return {'workflow_runs': [fake_run('ci.yml' if path.endswith('&page=1') else 'recordings.yml')], 'total_count': 101}
    monkeypatch.setattr(suite, 'api', api)
    result = suite.wait_runs('stemlab', 'a' * 40, 'main', {'ci.yml', 'recordings.yml'})
    assert set(result) == {'ci.yml', 'recordings.yml'}
    assert len(requests) == 2


def test_tagged_resume_refuses_changed_tag(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    suite.state['projects']['stemlab'] = {'version': '1.5.0', 'phase': 'tagged', 'sha': 'a' * 40}
    calls = []
    def command(args, cwd, **kw):
        calls.append(args)
        return 'b' * 40
    monkeypatch.setattr(rs, 'command', command)
    with pytest.raises(ValueError, match='tag changed'):
        suite.publish('stemlab')
    assert len(calls) == 1
    assert 'push' not in calls[0]


def test_execute_is_dependency_ordered_and_ends_with_live_verification(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    calls = []
    monkeypatch.setattr(suite, 'save', lambda: calls.append('save'))
    monkeypatch.setattr(suite, 'prepare', lambda name: calls.append(('prepare', name)))
    monkeypatch.setattr(suite, 'publish', lambda name: calls.append(('publish', name)))
    monkeypatch.setattr(suite, 'verify_pages', lambda: calls.append('live'))
    suite.execute()
    assert calls == ['save', ('prepare', 'react-timeline-sequence'), ('publish', 'react-timeline-sequence'),
                     ('prepare', 'DanceRudiments'), ('publish', 'DanceRudiments'),
                     ('prepare', 'stemlab'), ('publish', 'stemlab'), 'live']


def test_dependency_publication_failure_stops_before_stemlab(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    seen = []
    monkeypatch.setattr(suite, 'save', lambda: None)
    monkeypatch.setattr(suite, 'prepare', lambda name: seen.append(name))
    def fail(name):
        raise RuntimeError('publication failed')
    monkeypatch.setattr(suite, 'publish', fail)
    with pytest.raises(RuntimeError):
        suite.execute()
    assert seen == ['react-timeline-sequence']


def test_preparation_keeps_a_verified_existing_release_commit(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    repo = tmp_path / 'stemlab'
    repo.mkdir()
    make_version_fixture(repo)
    rs.prepare_stemlab_version(repo, '1.4.2')
    sha = 'a' * 40
    item = dict(initial_sha=sha, version='1.4.2', phase='planned')
    suite.state['projects']['stemlab'] = item
    monkeypatch.setattr(suite, 'sha', lambda name: sha)
    monkeypatch.setattr(rs, 'dirty_files', lambda repo: set())
    calls = []

    def command(args, cwd, **kwargs):
        calls.append(args)

    monkeypatch.setattr(rs, 'command', command)
    suite.prepare('stemlab')
    assert any('scripts/check_viewer_build.py' in call and '--latest' in call for call in calls)
    assert not any(call[0] == 'git' for call in calls)
    assert item == dict(initial_sha=sha, version='1.4.2', phase='prepared', sha=sha)
    assert json.loads(suite.state_path.read_text())['projects']['stemlab'] == item


def test_completed_resume_creates_nothing(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, resume=True))
    suite.state['complete'] = True
    def forbidden(*args, **kwargs):
        raise AssertionError('completed session should not modify anything')
    monkeypatch.setattr(suite, 'prepare', forbidden)
    monkeypatch.setattr(suite, 'save', forbidden)
    suite.execute()


def test_preview_does_not_call_execute(monkeypatch, tmp_path):
    calls = []
    monkeypatch.setattr(rs.ReleaseSuite, 'preflight', lambda s: calls.append('check'))
    monkeypatch.setattr(rs.ReleaseSuite, 'plan', lambda s: calls.append('plan'))
    monkeypatch.setattr(rs.ReleaseSuite, 'execute', lambda s: calls.append('WRITE'))
    assert rs.main(['--projects-root', str(tmp_path)]) == 0
    assert calls == ['check', 'plan']


def test_skipped_pages_is_not_success(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    suite.state['projects']['stemlab'] = {'sha': 'a' * 40, 'release_runs': {'release.yml': 1}}
    monkeypatch.setattr(suite, 'api', lambda *a: {'jobs': [dict(name='Publish Arcadians timeline and movement comparison to Pages', conclusion='skipped')]})
    with pytest.raises(RuntimeError, match='skipped or failed'):
        suite.verify_pages()
    assert suite.state['complete'] is False


def test_release_tag_sha_must_match_tested_commit(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path))
    suite.state['projects']['stemlab'] = {'sha': 'a' * 40, 'version': '1.5.0'}
    monkeypatch.setattr(suite, 'api', lambda name, p: {'sha': 'b' * 40} if p.startswith('commits') else {'draft': False, 'prerelease': False})
    with pytest.raises(ValueError, match='tested stable source'):
        suite.verify_publication('stemlab')


def test_real_git_scoped_dirty_detection(tmp_path):
    subprocess.run(['git', 'init', '-q', str(tmp_path)], check=True)
    for key, value in [('user.email', 'test@example.invalid'), ('user.name', 'Test')]:
        subprocess.run(['git', 'config', key, value], cwd=tmp_path, check=True)
    (tmp_path / 'README.md').write_text('one')
    subprocess.run(['git', 'add', 'README.md'], cwd=tmp_path, check=True)
    subprocess.run(['git', 'commit', '-qm', 'fixture'], cwd=tmp_path, check=True)
    (tmp_path / 'README.md').write_text('two')
    (tmp_path / 'unrelated.txt').write_text('do not commit')
    assert rs.dirty_files(tmp_path) == {'README.md', 'unrelated.txt'}


def test_workflows_retain_http_and_native_gates():
    root = Path(__file__).parents[1]
    def load(name):
        return yaml.load((root / '.github/workflows' / name).read_text(encoding='utf-8'), Loader=yaml.BaseLoader)
    ci, recording, arcadians = load('ci.yml'), load('recordings.yml'), load('arcadians-demo.yml')
    assert '--latest' in str(ci) and '--latest' in str(recording) and '--latest' in str(arcadians)
    assert 'ParseFile' in str(ci)
    assert 'viewer_releases.py install' in str(recording)
    assert 'pip install ./.recording-dancerudiments' not in str(recording)
    assert 'DANCERUDIMENTS_RECORDING_REF' not in str(recording)
    assert 'recording_ref' not in str(recording['on'])
    assert 'shell' in recording['jobs']['recordings']['defaults']['run']
    assert 'check_arcadians_audio.py' in str(arcadians)
    assert 'arcadians-stems' in str(arcadians) and 'arcadians-averages' in str(arcadians)
    release = load('release.yml')
    assert {'codex-package', 'arcadians-demo'} <= set(release['jobs']['release-build']['needs'])
    assert release['jobs']['arcadians-demo']['uses'] == './.github/workflows/arcadians-demo.yml'


def test_release_update_workflow_only_proposes_reviewed_changes():
    root = Path(__file__).parents[1]
    text = (root / '.github/workflows/viewer-releases.yml').read_text(encoding='utf-8')
    assert 'schedule:' in text and 'workflow_dispatch:' in text
    assert 'sync --if-needed' in text
    assert 'gh pr create' in text
    assert 'gh pr merge' not in text and 'git push --force' not in text and 'npm publish' not in text


def test_readme_and_agents_cover_release_policy():
    root = Path(__file__).parents[1]
    for name in ('README.md', 'AGENTS.md'):
        text = (root / name).read_text(encoding='utf-8')
        assert 'latest stable official releases' in text
        assert 'Release-DanceFlow.ps1' in text
        assert 'released-viewers.md' in text
    assert 'No package release is required' not in (root / 'docs/viewer-controls.md').read_text(encoding='utf-8')


def setup_preflight(suite, monkeypatch):
    seen = []
    for name in rs.NAMES:
        (suite.root / name).mkdir()
    def command(args, cwd, **kwargs):
        seen.append(args)
        if args[0] == 'node':
            return '24'
        if args[:2] == ['git', 'rev-parse']:
            return 'a' * 40
        return ''
    monkeypatch.setattr(rs, 'command', command)
    monkeypatch.setattr(rs.shutil, 'which', lambda tool: '/fixture/' + tool)
    monkeypatch.setattr(rs, 'release_python_supported', lambda: True)
    monkeypatch.setattr(rs, 'require_origin', lambda *args: None)
    monkeypatch.setattr(rs, 'current_version', lambda repo, name: '1.4.2' if name == 'stemlab' else ('0.2.4' if name == 'DanceRudiments' else '0.2.2'))
    def api(name, endpoint):
        if endpoint == 'pages':
            return {'build_type': 'workflow'}
        if endpoint.startswith('actions/variables'):
            return {'value': 'true'}
        return {'tag_name': 'v' + rs.current_version(None, name), 'draft': False, 'prerelease': False}
    monkeypatch.setattr(suite, 'api', api)
    return seen


def test_real_preflight_preview_performs_no_writes(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, execute=False))
    seen = setup_preflight(suite, monkeypatch)
    suite.preflight()
    assert {k: v['version'] for k, v in suite.state['projects'].items()} == {
        'react-timeline-sequence': '0.3.0', 'DanceRudiments': '0.3.0', 'stemlab': '1.5.0'}
    assert not any(cmd[0] == 'git' and cmd[1] in {'fetch', 'merge', 'commit', 'push', 'apply'} for cmd in seen)
    assert not suite.state_path.exists()


def test_existing_remote_tag_aborts_preflight(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, execute=False))
    setup_preflight(suite, monkeypatch)
    original = rs.command
    def command(args, cwd, **kw):
        return 'a' * 40 + '\trefs/tags/v0.3.0' if args[:2] == ['git', 'ls-remote'] else original(args, cwd, **kw)
    monkeypatch.setattr(rs, 'command', command)
    with pytest.raises(ValueError, match='already exists'):
        suite.preflight()
    assert not suite.state_path.exists()


def test_resume_rejects_checkout_movement(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, resume=True))
    setup_preflight(suite, monkeypatch)
    suite.state['projects'] = {name: dict(initial_sha='b' * 40, sha='b' * 40, version='1.0.0', phase='prepared') for name in rs.NAMES}
    suite.save()
    with pytest.raises(ValueError, match='checkout moved'):
        suite.preflight()


def test_prepared_stemlab_resume_can_adopt_scoped_descendant_repair(tmp_path, monkeypatch):
    repo = tmp_path / 'stemlab'
    repo.mkdir()
    suite = rs.ReleaseSuite(options(tmp_path, resume=True))
    old, new = 'a' * 40, 'b' * 40
    item = dict(initial_sha='0' * 40, sha=old, version='1.5.0', phase='prepared')
    suite.state['projects']['stemlab'] = item
    monkeypatch.setattr(rs, 'current_version', lambda repo, name: '1.5.0')
    def command(args, cwd, **kwargs):
        if args[:2] == ['git', 'merge-base']:
            return old
        if args[:3] == ['git', 'diff', '--name-only']:
            return 'scripts/release_suite.py\ntests/test_release_suite.py'
        if args[:3] == ['git', 'ls-remote', 'origin'] and args[-1] == 'refs/heads/main':
            return new + '\trefs/heads/main'
        if args[:2] == ['git', 'tag'] or args[:3] == ['git', 'ls-remote', '--tags']:
            return ''
        raise AssertionError(args)
    monkeypatch.setattr(rs, 'command', command)
    assert suite._adopt_prepared_repair('stemlab', item, new) is True
    assert item['sha'] == new
    assert item['repairs'] == [{'from': old, 'to': new,
                                'files': ['scripts/release_suite.py', 'tests/test_release_suite.py']}]


def test_prepared_repair_rejects_unrelated_file(tmp_path, monkeypatch):
    repo = tmp_path / 'stemlab'
    repo.mkdir()
    suite = rs.ReleaseSuite(options(tmp_path, resume=True))
    old, new = 'a' * 40, 'b' * 40
    item = dict(initial_sha='0' * 40, sha=old, version='1.5.0', phase='prepared')
    monkeypatch.setattr(rs, 'current_version', lambda repo, name: '1.5.0')
    def command(args, cwd, **kwargs):
        if args[:2] == ['git', 'merge-base']:
            return old
        if args[:3] == ['git', 'diff', '--name-only']:
            return 'README.md'
        raise AssertionError(args)
    monkeypatch.setattr(rs, 'command', command)
    assert suite._adopt_prepared_repair('stemlab', item, new) is False
    assert item['sha'] == old


def make_version_fixture(root):
    init = root / 'src/stemlab/__init__.py'
    init.parent.mkdir(parents=True)
    init.write_text('__version__ = "1.4.2"\n')
    for rel in ('plugins/stemlab/plugin.json', 'plugins/stemlab/.codex-plugin/plugin.json'):
        path = root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps({'name': 'stemlab', 'version': '1.4.2'}))
    registry = root / 'mcp-registry/server.json'
    registry.parent.mkdir()
    registry.write_text(json.dumps({'name': 'io.github.kieransimkin/stemlab', 'version': '1.4.1',
                                   'packages': [{'registryType': 'pypi', 'identifier': 'danceflow-stemlab', 'version': '1.4.1'}]}))


def test_stemlab_bump_keeps_plugin_and_registry_identities_consistent(tmp_path):
    make_version_fixture(tmp_path)
    rs.prepare_stemlab_version(tmp_path, '1.5.0')
    assert rs.current_version(tmp_path, 'stemlab') == '1.5.0'
    for rel in rs.VERSION_FILES['stemlab'] - {'src/stemlab/__init__.py'}:
        data = json.loads((tmp_path / rel).read_text())
        assert data['version'] == '1.5.0'
        for package in data.get('packages', []):
            assert package['version'] == '1.5.0'


def test_identity_error_causes_no_partial_version_writes(tmp_path):
    make_version_fixture(tmp_path)
    path = tmp_path / 'mcp-registry/server.json'
    data = json.loads(path.read_text())
    data['name'] = 'other'
    path.write_text(json.dumps(data))
    with pytest.raises(ValueError, match='registry identity'):
        rs.prepare_stemlab_version(tmp_path, '1.5.0')
    assert rs.current_version(tmp_path, 'stemlab') == '1.4.2'


def test_preview_reuses_verified_companions_without_planning_new_tags(tmp_path, monkeypatch):
    versions = {'react-timeline-sequence': '0.8.1', 'DanceRudiments': '0.4.10', 'stemlab': '1.12.1'}
    for name in versions:
        (tmp_path / name).mkdir()
    suite = rs.ReleaseSuite(options(tmp_path, execute=False, reuse_published_companions=True))
    monkeypatch.setattr(rs, 'release_python_supported', lambda: True)
    monkeypatch.setattr(rs, 'require_origin', lambda *args: None)
    monkeypatch.setattr(rs, 'dirty_files', lambda *args: set())
    monkeypatch.setattr(rs, 'current_version', lambda repo, name: versions[name])
    monkeypatch.setattr(rs, 'command', lambda args, *a, **kw: '24' if args[0] == 'node' else '')
    monkeypatch.setattr(suite, 'sha', lambda name: 'a' * 40)

    def api(name, path):
        if path == 'pages':
            return {'build_type': 'workflow'}
        if path.startswith('actions/variables/'):
            return {'value': 'true'}
        if path.startswith('commits/'):
            return {'sha': 'b' * 40}
        assert path == 'releases/latest'
        return {'tag_name': 'v' + versions[name]}

    verified = []
    monkeypatch.setattr(suite, 'api', api)
    monkeypatch.setattr(suite, 'verify_publication', lambda name: verified.append(name))
    suite.preflight()
    assert verified == ['react-timeline-sequence', 'DanceRudiments']
    assert all(suite.state['projects'][name]['sha'] == 'b' * 40 for name in verified)
    assert all(suite.state['projects'][name]['initial_sha'] == 'a' * 40 for name in verified)
    assert all(suite.state['projects'][name]['phase'] == 'released' for name in verified)
    assert suite.state['projects']['stemlab']['version'] == '1.13.0'
    assert suite.state['projects']['stemlab']['phase'] == 'planned'
    assert not suite.state_path.exists()


def publication_fixture(tmp_path, monkeypatch, *, execute=False, runs=(), jobs=()):
    suite = rs.ReleaseSuite(options(tmp_path, execute=execute))
    suite.state['projects']['DanceRudiments'] = {'sha': 'a' * 40, 'version': '0.5.0'}
    def api(name, path):
        assert name == 'DanceRudiments'
        if path.startswith('commits/'):
            return {'sha': 'a' * 40}
        if path.startswith('releases/'):
            return {'tag_name': 'v0.5.0', 'draft': False, 'prerelease': False}
        if '/jobs?' in path:
            return {'jobs': jobs, 'total_count': len(jobs)}
        if path.startswith('actions/runs?'):
            return {'workflow_runs': runs, 'total_count': len(runs)}
        raise AssertionError(path)
    monkeypatch.setattr(suite, 'api', api)
    return suite


def test_partial_publication_preview_reports_every_registry_and_failed_job(tmp_path, monkeypatch, capsys):
    run = fake_run('csharp.yml', number=100, branch='v0.5.0', conclusion='failure')
    unrelated = fake_run('release.yml', number=101, branch='main', conclusion='failure')
    job = {'id': 200, 'name': 'C# / native (win-arm64)', 'conclusion': 'failure',
           'steps': [{'name': 'Run actions/setup-dotnet@v5', 'conclusion': 'failure'}]}
    suite = publication_fixture(tmp_path, monkeypatch, runs=[run, unrelated], jobs=[job])
    observed = []
    def registry(url):
        observed.append(url)
        if 'pypi.org' in url:
            return {'info': {'version': '0.5.0'}}
        if 'npmjs.org' in url:
            return {'version': '0.5.0'}
        return {'versions': ['0.4.11']}
    monkeypatch.setattr(rs, 'registry', registry)
    monkeypatch.setattr(rs.time, 'sleep', lambda _: pytest.fail('known failure must not poll'))
    with pytest.raises(RuntimeError, match='required release workflow failed'):
        suite.verify_publication('DanceRudiments')
    output = capsys.readouterr().out
    assert len(observed) == 3
    assert 'PyPI: expected 0.5.0; observed 0.5.0 [OK]' in output
    assert 'npm: expected 0.5.0; observed 0.5.0 [OK]' in output
    assert 'NuGet: expected 0.5.0; observed 0.5.0 absent; last listed: 0.4.11 [BLOCKED]' in output
    assert 'Run actions/setup-dotnet@v5' in output
    assert '/actions/runs/100/job/200' in output
    assert 'gh run rerun 100 --failed --repo kieransimkin/DanceRudiments' in output
    assert '/actions/runs/101' not in output


def test_preview_stops_without_waiting_even_if_no_failed_run(tmp_path, monkeypatch, capsys):
    suite = publication_fixture(tmp_path, monkeypatch)
    def registry(url):
        if 'pypi.org' in url:
            raise OSError('fixture error')
        if 'npmjs.org' in url:
            return {'version': '0.4.11'}
        return {'versions': ['0.5.0']}
    monkeypatch.setattr(rs, 'registry', registry)
    monkeypatch.setattr(rs.time, 'sleep', lambda _: pytest.fail('preview must not poll'))
    with pytest.raises(RuntimeError, match='preview stopped'):
        suite.verify_publication('DanceRudiments')
    output = capsys.readouterr().out
    assert 'PyPI: expected 0.5.0; observed lookup failed (OSError) [BLOCKED]' in output
    assert 'npm: expected 0.5.0; observed 0.4.11 [BLOCKED]' in output
    assert 'NuGet: expected 0.5.0; observed 0.5.0 present [OK]' in output
    assert not suite.state_path.exists()


def test_execution_reports_wait_and_accepts_later_registry_propagation(tmp_path, monkeypatch, capsys):
    suite = publication_fixture(tmp_path, monkeypatch, execute=True)
    attempts = iter([False, True])
    def status(name, target):
        return [('NuGet', next(attempts), 'fixture')]
    monkeypatch.setattr(suite, 'publication_status', status)
    sleeps = []
    monkeypatch.setattr(rs.time, 'sleep', sleeps.append)
    suite.verify_publication('DanceRudiments')
    assert sleeps == [15]
    assert 'waiting for registry publication' in capsys.readouterr().out


def test_execution_known_failed_tag_stops_without_sleep(tmp_path, monkeypatch):
    run = fake_run('csharp.yml', number=100, branch='v0.5.0', conclusion='failure')
    suite = publication_fixture(tmp_path, monkeypatch, execute=True, runs=[run])
    monkeypatch.setattr(suite, 'publication_status', lambda *a: [('NuGet', False, 'missing')])
    monkeypatch.setattr(rs.time, 'sleep', lambda _: pytest.fail('known failure must not poll'))
    with pytest.raises(RuntimeError, match='required release workflow failed'):
        suite.verify_publication('DanceRudiments')


def test_registry_diagnostics_preserve_timeout_gate(tmp_path, monkeypatch):
    suite = publication_fixture(tmp_path, monkeypatch, execute=True)
    monkeypatch.setattr(suite, 'publication_status', lambda *a: [('NuGet', False, 'missing')])
    times = iter([0, 901])
    monkeypatch.setattr(rs.time, 'monotonic', lambda: next(times))
    monkeypatch.setattr(rs.time, 'sleep', lambda _: pytest.fail('deadline elapsed'))
    with pytest.raises(TimeoutError, match='NuGet: missing'):
        suite.verify_publication('DanceRudiments')


def write_session(path, root, version, *, complete=False):
    data = {'schema': 'danceflow.release-session.v1', 'root': str(root),
            'complete': complete, 'projects': {
                'stemlab': {'version': version, 'phase': 'tagged'}}}
    path.write_text(json.dumps(data), encoding='utf-8')
    return path.read_bytes()


def test_explicit_release_ignores_old_workspace_journal(tmp_path, capsys):
    suite = rs.ReleaseSuite(options(tmp_path, stemlab_version='1.18.2'))
    old = write_session(suite.legacy_state_path, tmp_path / 'old-workspace', '1.5.0')
    suite.check_new_session('1.18.2')
    assert suite.state_path.name == '.danceflow-release-1.18.2.json'
    assert not suite.state_path.exists()
    assert suite.legacy_state_path.read_bytes() == old
    output = capsys.readouterr().out
    assert 'Historical session retained' in output
    assert 'v1.5.0 (tagged)' in output
    assert 'old-workspace' in output


def test_automatic_version_selects_journal_without_writes(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, execute=False))
    setup_preflight(suite, monkeypatch)
    suite.preflight()
    assert suite.state_path.name == '.danceflow-release-1.5.0.json'
    assert not suite.state_path.exists()


def test_existing_versioned_session_requires_resume(tmp_path):
    suite = rs.ReleaseSuite(options(tmp_path, stemlab_version='1.18.2'))
    saved = write_session(suite.state_path, tmp_path, '1.18.2')
    with pytest.raises(ValueError, match='-Execute -Resume'):
        suite.check_new_session('1.18.2')
    assert suite.state_path.read_bytes() == saved


def test_resume_selects_requested_version_not_historical_file(tmp_path):
    suite = rs.ReleaseSuite(options(tmp_path, resume=True, stemlab_version='1.18.2'))
    write_session(suite.legacy_state_path, tmp_path / 'old', '1.5.0')
    saved = write_session(suite.state_path, tmp_path, '1.18.2')
    suite.select_resume_session()
    assert suite.state['projects']['stemlab']['version'] == '1.18.2'
    assert suite.state_path.read_bytes() == saved


def test_ambiguous_resume_requires_version_or_path(tmp_path):
    suite = rs.ReleaseSuite(options(tmp_path, resume=True))
    write_session(suite.version_state_path('1.18.2'), tmp_path, '1.18.2')
    write_session(suite.version_state_path('1.19.0'), tmp_path, '1.19.0')
    with pytest.raises(ValueError, match='Choose the exact release session'):
        suite.select_resume_session()


def test_legacy_same_version_must_not_create_second_session(tmp_path):
    suite = rs.ReleaseSuite(options(tmp_path, stemlab_version='1.18.2'))
    write_session(suite.legacy_state_path, tmp_path, '1.18.2')
    with pytest.raises(ValueError, match='Legacy session already targets'):
        suite.check_new_session('1.18.2')
    assert not suite.state_path.exists()
    resume = rs.ReleaseSuite(options(tmp_path, stemlab_version='1.18.2', resume=True))
    resume.select_resume_session()
    assert resume.state_path == suite.legacy_state_path


def test_resume_reports_both_workspaces_and_requested_version(tmp_path):
    suite = rs.ReleaseSuite(options(tmp_path, stemlab_version='1.18.2', resume=True))
    write_session(suite.state_path, tmp_path / 'other', '1.18.2')
    with pytest.raises(ValueError, match='different workspace') as err:
        suite.select_resume_session()
    assert 'other' in str(err.value)
    assert 'current workspace' in str(err.value)
    assert 'v1.18.2' in str(err.value)


def test_resume_refuses_explicit_version_disagreement(tmp_path):
    path = tmp_path / 'custom.json'
    write_session(path, tmp_path, '1.5.0')
    suite = rs.ReleaseSuite(options(tmp_path, state_file=path, stemlab_version='1.18.2', resume=True))
    with pytest.raises(ValueError, match='requested v1.18.2, but saved session targets v1.5.0'):
        suite.select_resume_session()


def test_invalid_version_cannot_choose_arbitrary_session_path(tmp_path):
    with pytest.raises(ValueError, match='stable MAJOR.MINOR.PATCH'):
        rs.ReleaseSuite(options(tmp_path, stemlab_version='../other'))


def test_execute_reuse_does_not_update_companion_checkouts(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, stemlab_version='1.5.0',
                                   reuse_published_companions=True))
    setup_preflight(suite, monkeypatch)
    monkeypatch.setattr(rs, 'dirty_files', lambda repo: set())
    original = suite.api
    def api(name, path):
        if path.startswith('commits/'):
            return {'sha': 'b' * 40}
        if path.startswith('releases/tags/'):
            return {'tag_name': path.rsplit('/', 1)[-1], 'draft': False, 'prerelease': False}
        return original(name, path)
    monkeypatch.setattr(suite, 'api', api)
    monkeypatch.setattr(suite, 'publication_status', lambda *a: [('registry', True, 'fixture')])
    original_command = rs.command
    commands = []
    def command(args, cwd, **kw):
        commands.append((cwd.name, args))
        return original_command(args, cwd, **kw)
    monkeypatch.setattr(rs, 'command', command)
    suite.preflight()
    for name in rs.NAMES[:-1]:
        item = suite.state['projects'][name]
        assert item['sha'] == 'b' * 40
        assert item['initial_sha'] == 'a' * 40
        assert item['reused'] and item['phase'] == 'released'
        assert not any(cwd == name and args[:2] in (['git', 'fetch'], ['git', 'merge'])
                       for cwd, args in commands)
    assert not suite.state_path.exists()


def test_resume_reused_tag_is_independent_of_checkout_head(tmp_path, monkeypatch):
    suite = rs.ReleaseSuite(options(tmp_path, resume=True, stemlab_version='1.5.0'))
    setup_preflight(suite, monkeypatch)
    monkeypatch.setattr(rs, 'dirty_files', lambda repo: set())
    suite.state['projects'] = {
        name: dict(version='0.5.0', phase='released', reused=True, initial_sha='c' * 40, sha='b' * 40)
        for name in rs.NAMES[:-1]}
    suite.state['projects']['stemlab'] = dict(version='1.5.0', phase='planned', initial_sha='a' * 40)
    suite.save()
    verified = []
    monkeypatch.setattr(suite, 'verify_publication', lambda name: verified.append((name, suite.state['projects'][name]['sha'])))
    suite.preflight()
    assert verified == [(name, 'b' * 40) for name in rs.NAMES[:-1]]


def test_reused_tag_movement_reports_both_commits_before_registry_lookup(tmp_path, monkeypatch):
    suite = publication_fixture(tmp_path, monkeypatch)
    suite.state['projects']['DanceRudiments']['reused'] = True
    original = suite.api
    monkeypatch.setattr(suite, 'api', lambda name, path: {'sha': 'c' * 40}
                        if path.startswith('commits/') else original(name, path))
    monkeypatch.setattr(suite, 'publication_status', lambda *a: pytest.fail('moved tag must stop before registry checks'))
    with pytest.raises(ValueError, match='DanceRudiments v0.5.0: published release') as err:
        suite.verify_publication('DanceRudiments')
    assert 'a' * 40 in str(err.value)
    assert 'c' * 40 in str(err.value)
