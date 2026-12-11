"""Exercise the packaged timing editor with a synthetic recording and local API responses."""
from pathlib import Path
from urllib.parse import urlsplit
import argparse
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/stemlab/web'


def check(page, screenshot=None):
    document = dict(sample_rate=8000, num_frames=48000, fixed_clock=dict(bpm=120, first_beat_frame=0),
                    clock_mode='fixed', review_status='draft', words=[], cues=[],
                    lines=[dict(id='line-1', text='Hello', start_frame=800, end_frame=8000)])

    def respond(route):
        path = urlsplit(route.request.url).path
        if urlsplit(route.request.url).hostname != 'stemedit.test':
            return route.abort()
        if path == '/':
            return route.fulfill(path=ASSETS/'index.html')
        if path.startswith('/assets/') and (ASSETS / Path(path).name).is_file():
            return route.fulfill(path=ASSETS / Path(path).name)
        if path.endswith('/song-timing'):
            return route.fulfill(json=dict(available=True, saved=False, document=document, revision=None))
        return route.fulfill(json={})

    page.route('**/*', respond)
    page.goto('http://stemedit.test/?hash=' + 'a'*64)
    bpm = page.get_by_label('Fixed BPM')
    bpm.fill('125')
    bpm.fill('130')
    draft_text = page.get_by_placeholder('Lyrics line')
    draft_text.press_sequentially('Draft')
    page.keyboard.press('Control+z')
    assert bpm.input_value() == '130' and draft_text.input_value() == ''
    undo = page.get_by_role('button', name='Undo timing edit')
    redo = page.get_by_role('button', name='Redo timing edit')
    undo.click()
    assert bpm.input_value() == '125'
    page.get_by_role('button', name='Show edit history').focus()
    page.keyboard.press('Control+z')
    assert bpm.input_value() == '120' and undo.is_disabled()
    page.keyboard.press('Control+y')
    assert bpm.input_value() == '125'
    page.keyboard.press('Control+Shift+z')
    assert bpm.input_value() == '130'
    page.keyboard.press('Meta+z')
    assert bpm.input_value() == '125'
    page.keyboard.press('Meta+Shift+z')
    assert bpm.input_value() == '130' and redo.is_disabled()
    page.get_by_role('button', name='Show edit history').click()
    dialog = page.get_by_role('dialog', name='Timing edit history')
    assert dialog.locator('[aria-current=step]').inner_text().startswith('fixed_clock · bpm: 125 → 130')
    dialog.locator('summary').last.click()
    assert '125 → 130' in dialog.locator('details[open] ul').inner_text()
    if screenshot:
        dialog.screenshot(path=screenshot)
    page.keyboard.press('Escape')
    assert not dialog.is_visible()
    undo.click()
    bpm.fill('135')
    assert redo.is_disabled()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser')
    parser.add_argument('--screenshot')
    options = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=options.browser)
        try:
            check(browser.new_page(), options.screenshot)
        finally:
            browser.close()
