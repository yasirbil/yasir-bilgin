"""Check the standalone incident worksheet and keyboard navigation in the checked-out article."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

ROOT=Path.cwd().resolve()
URL='https://yasirbilgin.com/tech/devops/incident-hypothesis-tree.html'

def local(route):
    url=urlsplit(route.request.url)
    path=(ROOT/unquote(url.path).lstrip('/')).resolve()
    if url.hostname=='yasirbilgin.com' and path.is_relative_to(ROOT) and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    for width in (1280,375):
        page=browser.new_page(viewport={'width':width,'height':900},service_workers='block')
        page.route('**/*',local)
        page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('Test denied clipboard'))},configurable:true})")
        page.goto(URL,wait_until='domcontentloaded')
        page.locator('#boardRows .board-row').first.wait_for()
        assert page.locator('#boardRows .board-row').count()==14
        assert page.locator('#boardStatus').inner_text().startswith('14 open')
        page.fill('#boardSymptom','Checkout returns 503')
        row=page.locator('.board-row').first
        row.locator('select').select_option('Suspect')
        row.locator('input').fill('CPU evidence')
        assert row.get_attribute('data-state')=='Suspect'
        assert '1 suspect' in page.locator('#boardStatus').inner_text()
        page.click('#boardCopy')
        page.locator('#boardOut').wait_for()
        text=page.locator('#boardOut').input_value()
        assert '**Symptom:** Checkout returns 503' in text
        assert '**Suspect** 1.1 Compute: CPU evidence' in text
        page.click('#boardReset')
        assert page.locator('#boardOut').count()==0
        assert page.locator('#boardSymptom').input_value()==''
        assert row.locator('input').input_value()==''
        assert row.locator('select').input_value()=='Open'
        assert page.locator('#boardStatus').inner_text().startswith('14 open')
        btn=page.locator('#tocBtn')
        btn.click()
        assert btn.get_attribute('aria-expanded')=='true'
        page.keyboard.press('Escape')
        assert btn.get_attribute('aria-expanded')=='false'
        assert btn.evaluate('b=>document.activeElement===b')
        btn.click()
        page.locator('#tocPanel a[href="#visual"]').click()
        page.wait_for_function("location.hash==='#visual' && document.activeElement.id==='visual'")
        assert btn.get_attribute('aria-expanded')=='false'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        page.close()
    browser.close()
print('Incident board: state, export fallback, reset, TOC and responsive layout passed')
