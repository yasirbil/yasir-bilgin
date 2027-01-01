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
    # Atlas data bundle is large; navigation must allow time to load it on shared CI runners.
    page.set_default_navigation_timeout(15000)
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
        assert len(set(paths))>=4 and all(Path(unquote(p[1:])).is_file() for p in paths)
        assert page.locator('.kg-node').count()==len(paths)
        assert page.locator('.kg-node').evaluate_all('nodes=>nodes.every(b=>!b.hasAttribute(\"aria-label\") && b.textContent.trim() && b.title.startsWith(\"Map connections from \"))')
        assert page.locator('#'+value+' [data-start]').evaluate_all('buttons=>buttons.every(b=>b.getAttribute(\"aria-label\").includes(b.textContent.trim()))')
        assert page.locator('.kg-related button').count(),value
    pilot='/atlas/global-history/global-awakening-enlightenment-movements.html'
    assert page.locator(f'#questions a.inquiry[href="{pilot}"]').count()==1
    assert page.locator(f'#weekly ol a[href="{pilot}"]').count()==1
    for concept in ('change','identity','learning','power'):
        picker.select_option('concept-'+concept)
        assert page.locator(f'#concept-{concept} a[href="{pilot}"]').is_visible()
        assert page.locator(f'.kg-node[data-start="{pilot}"]').is_visible()
    picker.select_option('concept-feedback')
    assert not page.locator(f'#concept-feedback a[href="{pilot}"]').count()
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
    # Reading paths are generated and grow when approved articles are added.
    # Compare the reader's exact step and total against the homepage's ordered links.
    route = page.locator('.reading-grid > div').filter(
        has=page.get_by_role('heading', name='Reading a civilization', exact=True, include_hidden=True))
    civilization_links = route.locator('ol a').evaluate_all('links=>links.map(a=>a.pathname)')
    assert len(civilization_links) >= 5 and len(civilization_links) == len(set(civilization_links))
    assert pilot in civilization_links
    expected_step = civilization_links.index(pilot) + 1
    page.goto(base+pilot.lstrip('/'))
    page.locator('.yb-reading a[href="/#concept-change"]').wait_for()
    assert f'Reading a civilization · {expected_step} / {len(civilization_links)}' in page.locator('.yb-reading').inner_text()
    assert page.locator('.yb-reading a[href="/#reading-paths"]').is_visible()
    assert page.locator('.yb-reading a[href="/#inquiries"]').is_visible()
    # All sixteen modules are reachable from four named groups, including
    # the data-driven modules and the static evidence-based research guides.
    atlas = '/faith/islamic-studies/anadolu-irfan-atlasi.html'
    prefix = '/faith/islamic-studies/anadolu-irfan-atlasi-'
    dynamic_slugs = {
        'insan-tasavvuru', 'manevi-gelisim', 'terbiye-sistemleri', 'metot-rehberi',
        'tarikat-metot-matrisi', 'meziyetler', 'engeller', 'butuncul-gelisim'
    }
    static_slugs = {
        'varlik-alem-yaratilis', 'bilgi-marifet-hakikat', 'allah-insan-iliskisi',
        'ask-ve-muhabbet', 'kulluk-ahlak-insan-i-kamil', 'mursid-murid-rehberlik',
        'tekke-tarikat-toplum', 'ekoller-karsilastirma'
    }
    page.set_viewport_size({'width':375,'height':850})
    page.goto(base+atlas.lstrip('/'))
    page.wait_for_function("window.ATLAS && window.ATLAS.meta && window.ATLAS.meta.version && Array.isArray(window.ATLAS.r)")
    module_links = page.locator('#inceleme-modulleri .irfan-modules a').evaluate_all('links=>links.map(a=>a.pathname)')
    assert len(module_links) == 16 and set(module_links) == {prefix+s+'.html' for s in dynamic_slugs|static_slugs}
    assert page.locator('#inceleme-modulleri .irfan-module-group').count() == 4
    assert page.locator('#inceleme-modulleri .irfan-module-group').evaluate_all(
        'groups=>groups.every(g=>g.querySelectorAll(".irfan-modules a").length===4)')
    assert page.locator('#inceleme-modulleri').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    assert page.locator('#main-content').count() == 1
    for module in module_links:
        page.goto(base+module.lstrip('/'))
        assert page.locator('main#main-content').count() == 1
        assert page.locator('main h1').count() == 1
        assert page.locator('main a[href="anadolu-irfan-atlasi.html"]').count() >= 1
        slug = module[len(prefix):-5]
        if slug in dynamic_slugs:
            page.wait_for_function("window.ATLAS && window.ATLAS.meta && window.ATLAS.meta.version && Array.isArray(window.ATLAS.r)")
        else:
            # Static guides intentionally carry their source-linked evidence in HTML.
            assert page.locator('main a[href^="https://"]').count() > 0
            if slug == 'ekoller-karsilastirma':
                rows = page.locator('#matrix tbody tr')
                assert rows.count() > 1
                page.fill('#search','__no_atlas_result__')
                assert page.locator('#matrix tbody tr:visible').count() == 0
                page.fill('#search','')
                assert page.locator('#matrix tbody tr:visible').count() == rows.count()
                page.locator('#a').select_option(index=1)
                assert page.locator('#compare-body tr').count() == 8
            else:
                entries = page.locator('main .entry')
                assert entries.count() > 1
                page.fill('#search','__no_atlas_result__')
                assert page.locator('main .entry:visible').count() == 0
                page.fill('#search','')
                assert page.locator('main .entry:visible').count() == entries.count()
    print('Anadolu İrfan Atlası: all sixteen modules, search and return links passed')
    for path in ('','tech/observability/datadog.html'):
        page.goto(base+path)
        page.set_viewport_size({'width':390,'height':844})
        shelf=page.locator('#yb-shelf')
        shelf.wait_for()
        assert shelf.bounding_box()['width']<=105
        for button in ('#quickFocus','#launch'):
            control=shelf.locator(button)
            assert control.get_attribute('aria-label') and control.bounding_box()['width']>=44
        shelf.locator('#launch').click()
        assert shelf.locator('dialog[aria-labelledby="title"]').is_visible()
        page.keyboard.press('Escape')
        page.set_viewport_size({'width':1280,'height':850})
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
    # Navigation stays visible, and a native-fullscreen session survives two
    # successive article selections from the actual site menu.
    page.goto(base+'tech/observability/datadog.html')
    page.set_viewport_size({'width':1280,'height':850})
    page.locator('#yb-shelf').wait_for()
    page.locator('.ynb-trigger[aria-haspopup=true]').first.wait_for()
    page.locator('#yb-shelf').locator('#quickFocus').click()
    page.wait_for_function('!!document.fullscreenElement')
    assert page.locator('.ynb-nav').is_visible()
    page.locator('.ynb-trigger[aria-haspopup=true]').first.click()
    first=page.locator('.ynb-dropdown.ynb-visible a.ynb-link[href$=".html"]').first
    expected=first.get_attribute('href')
    first.click()
    frame=page.frame_locator('#yb-focus-frame')
    frame.locator('#yb-shelf').wait_for()
    assert page.evaluate('!!document.fullscreenElement')
    assert frame.locator('.ynb-nav').is_visible()
    assert frame.locator('#yb-shelf').locator('#quickFocus').get_attribute('aria-pressed')=='true'
    assert frame.locator('html').evaluate('()=>location.href')==expected
    frame.locator('.ynb-trigger[aria-haspopup=true]').first.click()
    second=frame.locator('.ynb-dropdown.ynb-visible a.ynb-link[href$=".html"]').nth(1)
    expected=second.get_attribute('href')
    second.click()
    frame.locator('#yb-shelf').wait_for()
    page.wait_for_function('(url)=>document.querySelector("#yb-focus-frame").contentWindow.location.href===url',arg=expected)
    assert page.evaluate('!!document.fullscreenElement')
    frame.locator('#yb-shelf').locator('#quickFocus').click()
    page.wait_for_url(expected)
    page.locator('#yb-shelf').wait_for()
    assert not page.evaluate('!!document.fullscreenElement')
    assert page.locator('#yb-shelf').locator('#quickFocus').get_attribute('aria-pressed')=='false'

    print('Native fullscreen navigation: two article transitions and explicit exit passed')

    # If native fullscreen is denied, reading focus still persists across a normal
    # navigation and is explicitly cleared by the exit button.
    page.goto(base+'tech/observability/datadog.html')
    page.locator('#yb-shelf').wait_for()
    page.evaluate("() => { document.documentElement.requestFullscreen=()=>Promise.reject(new Error('not allowed')); }")
    page.locator('#yb-shelf').locator('#quickFocus').click()
    page.locator('.ynb-trigger[aria-haspopup=true]').first.click()
    first=page.locator('.ynb-dropdown.ynb-visible a.ynb-link[href$=".html"]').first
    expected=first.get_attribute('href')
    first.click()
    page.wait_for_url(expected)
    page.locator('#yb-shelf').wait_for()
    assert page.locator('#yb-shelf').locator('#quickFocus').get_attribute('aria-pressed')=='true'
    assert page.locator('.ynb-nav').is_visible()
    page.locator('#yb-shelf').locator('#quickFocus').click()
    assert page.locator('#yb-shelf').locator('#quickFocus').get_attribute('aria-pressed')=='false'
    print('Focus preference persists when native fullscreen is denied')
    browser.close()

# The studio must work with third party requests blocked.
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome' if not os.getenv('CHROME') else None, executable_path=os.getenv('CHROME') or None)
    page=browser.new_page(service_workers='block')
    page.route('**/*',local)
    page.set_default_timeout(8000)
    page.on('pageerror',lambda e:print('Studio error',e))
    page.goto(base+'arts/islamic-arts/calligraphy-generator.html')
    page.wait_for_selector('#lv-art svg')
    for i,font in enumerate(['amiri','arefruqaa','reemkufi']):
        page.set_viewport_size({'width':[375,768,1280][i],'height':900})
        card=page.locator('[data-design="'+['blue','ivory','wine'][i]+'"]')
        card.click()
        assert card.get_attribute('aria-pressed')=='true'
        page.select_option('#lv-format',['1500','800','1000'][i])
        page.select_option('#lv-font',font)
        page.fill('#text-input','بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ\nالحمد لله')
        page.wait_for_selector('#lv-art text[font-family^="lv'+font+'"]')
        assert page.locator('#lv-art text').count()==2
        assert page.locator('.lv-designs svg text').count()==24
        assert page.locator('.lv-designs [aria-pressed=true] svg').inner_html()==page.locator('#lv-art svg').inner_html()
        assert page.locator('#levha').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        assert page.locator('#lv-art svg').evaluate("""s=>[...s.querySelectorAll('text')].every(t=>{
            const b=t.getBBox();return b.width>0&&b.x>0&&b.x+b.width<s.viewBox.baseVal.width&&b.y>0&&b.y+b.height<1000
        })""")
        for kind in ('png','svg','pdf'):
            with page.expect_download() as ev:
                page.click('[data-kind="'+kind+'"]')
            d=ev.value
            data=d.path().read_bytes()
            assert len(data)>5000 and d.suggested_filename.endswith(font+'.'+kind)
            if kind=='svg':
                import xml.etree.ElementTree as ET
                ET.fromstring(data)
                assert b'data:font/ttf;base64,' in data and 'الحمد لله'.encode() in data
            elif kind=='png':
                assert data.startswith(b'\x89PNG') and int.from_bytes(data[20:24],'big')==2000
            else:
                assert data.startswith(b'%PDF') and data.endswith(b'%%EOF\n')
                pos=int(data.split(b'startxref\n')[-1].splitlines()[0])
                assert data[pos:pos+4]==b'xref'
    page.set_viewport_size({'width':375,'height':850})
    assert page.locator('[data-design]').count()==12
    for card in page.locator('[data-design]').all():
        card.click()
        assert card.locator('svg').inner_html()==page.locator('#lv-art svg').inner_html()
        assert page.locator('#levha').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        with page.expect_download() as ev:
            page.click('[data-kind="png"]')
        assert ev.value.path().stat().st_size>5000
    original=page.input_value('#text-input')
    page.click('#open-texts')
    page.locator('#text-groups button').nth(1).click()
    assert page.locator('#text-options button').count()==99
    page.fill('#text-search','94:6')
    page.locator('#text-options button').click()
    assert page.input_value('#text-input')=='إن مع العسر يسرا'
    assert page.locator('#lv-art text').first.text_content()=='إن مع العسر يسرا'
    assert 'hardship' in page.inner_text('#lv-translation')
    page.check('#lv-english')
    page.check('#lv-source')
    page.wait_for_selector('#lv-art text:has-text("94:6")')
    assert 'hardship' in page.text_content('#lv-art')
    assert page.locator('#lv-font option').count()==9
    for font in ['lateef','scheherazade','mirza','lalezar','changa','katibeh']:
        page.select_option('#lv-font',font)
        page.wait_for_selector('#lv-art text[font-family^="lv'+font+'"]')
        with page.expect_download() as ev:
            page.click('[data-kind="svg"]')
        data=ev.value.path().read_bytes()
        assert b'94:6' in data and b'hardship' in data and b'data:font/ttf' in data
        ET.fromstring(data)
    page.uncheck('#lv-english')
    assert 'hardship' not in page.text_content('#lv-art')
    assert '94:6' in page.text_content('#lv-art')
    page.click('#text-undo')
    assert page.is_disabled('#lv-source')
    assert '94:6' not in page.text_content('#lv-art')
    assert page.input_value('#text-input')==original
    page.locator('#style-chips .chip').first.click()
    page.click('#gen-btn')
    assert 'الحمد لله' in page.inner_text('#result-body')
    browser.close()
