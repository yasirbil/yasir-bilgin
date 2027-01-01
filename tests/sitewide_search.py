from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[1]
BASE='https://yasirbilgin.com/'
ARTICLE='spirit/ahlak-and-virtue/noble-character.html'
TURKISH='faith/quran-and-hadith/kuran-ilimleri-atlasi.html'
def local(route):
    name=urlsplit(route.request.url).path.lstrip('/') or 'index.html'
    path=ROOT/name
    if path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()
def results(page, selector):
    return page.locator(selector+' .search-result-item').evaluate_all('(items) => items.map(a => a.href)')
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome')
    page=browser.new_page(viewport={'width':1440,'height':900},service_workers='block')
    page.route('**/*',local)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(BASE+'?q=Gülen')
    page.locator('#searchResults .search-result-item').first.wait_for()
    expected=results(page,'#searchResults')
    page.locator('#yb-shelf #subscribeQuick').wait_for()
    assert page.locator('#yb-shelf #subscribeQuick').get_attribute('href') == '/subscribe.html'
    boxes=[page.locator('#yb-shelf '+selector).bounding_box() for selector in ('#quickFocus','#launch','#subscribeQuick')]
    assert boxes[0]['y'] < boxes[1]['y'] < boxes[2]['y']
    assert max(b['x'] for b in boxes)-min(b['x'] for b in boxes)<2
    assert len(expected)>=4
    page.goto(BASE+ARTICLE)
    page.locator('.ynb-search-btn').wait_for()
    assert page.locator('.ynb-search-btn + .ynb-lang-wrap').count()==1
    page.locator('.ynb-search-btn').click()
    page.locator('#ynb-search-input').fill('Gülen')
    page.locator('#ynb-search-results .search-result-item').first.wait_for()
    assert results(page,'#ynb-search-results')==expected
    assert page.url==BASE+ARTICLE
    page.locator('#ynb-search-input').press('ArrowDown')
    assert page.locator('#ynb-search-results .search-result-item').first.evaluate('(el)=>el===document.activeElement')
    page.locator('.ynb-search-close').click()
    assert page.locator('.ynb-search-btn').evaluate('(el)=>el===document.activeElement')
    # Exact same full-text result set, including ranking.
    query='cognitive'
    page.goto(BASE+'?q='+query+'&full=1')
    page.wait_for_function("document.querySelector('#searchResults .search-status')?.textContent.includes('result') && !document.querySelector('#searchResults .search-status')?.textContent.includes('Searching article text')")
    expected_full=results(page,'#searchResults')
    assert expected_full
    page.goto(BASE+ARTICLE)
    page.locator('.ynb-search-btn').click()
    page.locator('#ynb-search-input').fill(query)
    page.locator('#ynb-search-full').check()
    page.wait_for_function("document.querySelector('#ynb-search-results .search-status')?.textContent.includes('result') && !document.querySelector('#ynb-search-results .search-status')?.textContent.includes('Searching article text')")
    assert results(page,'#ynb-search-results')==expected_full
    page.locator('#ynb-search-input').press('Escape')
    assert not page.locator('#ynb-site-search').is_visible()
    page.wait_for_function("document.activeElement===document.querySelector('.ynb-search-btn')")
    page.locator('.ynb-search-btn').click()
    page.locator('#ynb-search-results .search-result-item').first.wait_for()
    page.locator('#ynb-search-input').press('ArrowDown')
    page.locator('#ynb-search-results .search-result-item').first.press('Escape')
    assert not page.locator('#ynb-site-search').is_visible()
    page.wait_for_function("document.activeElement===document.querySelector('.ynb-search-btn')")
    page.set_viewport_size({'width':390,'height':844})
    page.evaluate("document.documentElement.lang='tr'")
    page.locator('.ynb-hamburger').click()
    assert page.locator('.ynb-drawer').get_attribute('lang')=='en'
    assert page.locator('.ynb-drawer-trigger').first.evaluate("(el) => el.closest('[lang]').lang")=='en'
    page.locator('.ynb-hamburger').click()
    page.locator('.ynb-search-btn').click()
    page.locator('#ynb-search-input').fill('tasavvuf')
    page.locator('#ynb-search-results .search-result-item').first.wait_for()
    assert page.locator('#ynb-site-search').bounding_box()['width']<390
    # The article's own language is the default; translating Turkish to English
    # must use tr as the source and en as the target, not en/en.
    page.set_viewport_size({'width':1440,'height':900})
    page.route('https://translate.google.com/translate_a/element.js?*', lambda route: route.fulfill(
        content_type='application/javascript',
        body='window.google={translate:{TranslateElement:function(options){window.translationOptions=options}}};window.googleTranslateElementInit();'))
    page.goto(BASE+TURKISH)
    page.locator('.ynb-lang-btn').wait_for()
    assert 'Türkçe' in page.locator('.ynb-lang-btn').inner_text()
    assert page.locator('#google_translate_element').count()==0
    page.locator('.ynb-lang-btn').click()
    page.locator('.ynb-lang-option').filter(has_text='English').click()
    page.wait_for_function("window.translationOptions?.pageLanguage==='tr'")
    assert 'English' in page.locator('.ynb-lang-btn').inner_text()
    assert page.evaluate("document.cookie.includes('googtrans=/tr/en')")
    page.locator('.ynb-lang-btn').click()
    page.locator('.ynb-lang-option').filter(has_text='Türkçe').click()
    page.wait_for_function("document.querySelector('.ynb-lang-btn')?.textContent.includes('Türkçe')")
    assert page.locator('#google_translate_element').count()==0
    page.goto(BASE+ARTICLE)
    assert 'English' in page.locator('.ynb-lang-btn').inner_text()
    print('Desktop and mobile search; same metadata and body result order; keyboard and focus; unchanged article URL. Result counts:',len(expected),len(expected_full))
    print('Page errors:',errors)
    assert not any('YBSearch' in e or 'searchGeneration' in e or 'fullToggle' in e for e in errors)
    browser.close()
