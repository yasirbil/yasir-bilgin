"""Exercise the full concept catalog and the reader's native fullscreen control."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright
import os

base='https://yasirbilgin.com/'
def local(route):
    path = Path(unquote(urlsplit(route.request.url).path.lstrip('/')) or 'index.html')
    if urlsplit(route.request.url).hostname=='yasirbilgin.com' and path.is_file() and path.resolve().is_relative_to(Path.cwd()):
        route.fulfill(path=path)
    else:
        route.abort()

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome' if not os.getenv('CHROME') else None, executable_path=os.getenv('CHROME') or None)
    page=browser.new_page(service_workers='block')
    page.set_default_timeout(3500)
    page.route('**/*',local)
    page.on('pageerror',lambda e:print('Error',e))
    page.goto(base+'#concept-feedback')
    page.locator('#concept-feedback').wait_for()
    picker=page.locator('.kg-picker select')
    assert picker.locator('option').count()==50
    for value in picker.locator('option').evaluate_all('opts=>opts.map(o=>o.value)'):
        picker.select_option(value)
        assert page.url.endswith('#'+value)
        paths=page.locator('#'+value+' a').evaluate_all('links=>links.map(a=>a.pathname)')
        assert len(set(paths))==4 and all(Path(unquote(p[1:])).is_file() for p in paths)
        assert page.locator('.kg-node').count()==4
        assert page.locator('.kg-related button').count(),value
    page.locator('.kg-related button').first.click()
    expected=page.url
    page.reload()
    page.locator('.kg-picker select').wait_for()
    assert picker.input_value()==expected.split('#')[-1]
    page.locator('.kg-node').first.click()
    assert page.locator('#km-graph .km-root a').get_attribute('href')==page.locator('.kg-node').first.get_attribute('data-start')
    for width in (375,1280):
        page.set_viewport_size({'width':width,'height':850})
        page.locator('#concepts').scroll_into_view_if_needed()
        assert page.locator('#concepts').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    for path in ('','tech/observability/datadog.html'):
        page.goto(base+path)
        focus=page.locator('#yb-shelf').locator('#quickFocus')
        focus.click()
        page.wait_for_function('!!document.fullscreenElement')
        assert focus.get_attribute('aria-pressed')=='true'
        focus.click()
        page.wait_for_function('!document.fullscreenElement')
        focus.click()
        page.wait_for_function('!!document.fullscreenElement')
        page.keyboard.press('Escape')
        page.wait_for_function('!document.fullscreenElement && !document.documentElement.classList.contains("yb-focus")')
    browser.close()
