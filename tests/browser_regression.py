from pathlib import Path
import json
from navigation_targets import topics
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

base = 'https://yasirbilgin.com/'
atlas = 'faith/quran-and-hadith/kuran-ilimleri-atlasi.html'
nursi = 'atlas/big-questions/nursi-big-questions.html'
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page()
    def local(route):
        path = urlsplit(route.request.url).path.lstrip('/') or 'index.html'
        if path.startswith('assets/parts/') or path in ('life/family/family-therapy.html','spirit/spiritual-therapy/spiritual-guidance.html','index.html', 'assets/search-index.json', 'assets/site-search.js', 'nav.js', 'assets/reader.js', 'spirit/ahlak-and-virtue/noble-character.html', 'spirit/spiritual-growth/prophetic-cognitive-balance.html', 'spirit/moral-psychology/worship-ego-nearness.html', atlas, nursi):
            route.fulfill(path=Path(path))
        else:
            route.abort()
    page.route('**/*', local)
    page.set_default_timeout(3500)
    page.on('pageerror', lambda error: print('Page error:', error))
    page.goto(base)
    page.check('#remember-reading')
    page.goto(base+'spirit/moral-psychology/worship-ego-nearness.html')
    page.locator('.yb-reading').wait_for()
    assert 'Noble Character' in page.locator('.yb-reading a').first.inner_text()
    page.evaluate('window.scrollTo(0,document.documentElement.scrollHeight/2)')
    page.wait_for_function("localStorage.getItem('yb.reading.last') !== null")
    page.goto(base)
    page.locator('#resume-reading a').click()
    page.wait_for_function('scrollY > 0')
    page.goto(base)
    page.uncheck('#remember-reading')
    assert page.evaluate("localStorage.getItem('yb.reading.last')") is None
    for query in ('gulen','Gülen','Kuran ilimleri atlası','islam'):
        page.goto(base+'?q='+query)
        page.wait_for_selector('.search-result-item')
        print(query,page.locator('.search-status').first.inner_text())
        if query in ('gulen','Gülen'):
            assert page.locator('.search-result-item').count() >= 4
    page.goto(base)
    page.fill('#searchInput','a')
    page.locator('.search-result-item').nth(12).wait_for(state='attached')
    assert urlsplit(page.url).query == 'q=a'
    page.close()
    page=browser.new_page(service_workers="block")
    page.route('**/*',local)
    page.set_default_timeout(6000)
    page.on('pageerror',lambda error: print('Page error:',error))
    page.on("request",lambda req: print('Pack request',req.url) if '/assets/parts/' in req.url else None)
    for guide,last in [('life/family/family-therapy.html',13),('spirit/spiritual-therapy/spiritual-guidance.html',15)]:
        page.goto(base+guide)
        page.locator('#part-1').wait_for()
        print(guide,page.url,page.title(),page.locator('article.part-section').count(),page.locator('template[data-pack]').count())
        assert page.locator('article.part-section').count()==1
        assert page.locator('template[data-pack]').count()==last-1
        toggle=page.locator('.part-section.visible .sec-toggle').first
        toggle.wait_for()
        assert toggle.evaluate('b=>b.tagName===\"BUTTON\" && /^H[1-6]$/.test(b.parentElement.tagName)')
        target=toggle.get_attribute('aria-controls')
        assert target and page.evaluate('(id)=>!!document.getElementById(id)',target)
        original=toggle.get_attribute('aria-expanded')
        toggle.press('Space')
        assert toggle.get_attribute('aria-expanded')!=original
        toggle.press('Enter')
        assert toggle.get_attribute('aria-expanded')==original
        page.goto(base+guide+'#part-'+str(last))
        page.locator('#part-'+str(last)).wait_for()
        assert 1 < page.locator('article.part-section').count() < last
        page.fill('#search-input','therapy')
        page.wait_for_function("document.querySelectorAll('template[data-pack]').length===0")
        assert page.locator('article.part-section').count()==last
        if guide == 'life/family/family-therapy.html':
            expected=set(json.loads(Path('tests/guide_heading_review.json').read_text())[guide])
            pending=page.locator('.section[data-source-review=pending]')
            assert set(pending.evaluate_all('sections=>sections.map(s=>s.id)'))==expected
            assert pending.count()==len(expected)
            assert page.locator('.source-review-status').count()==len(expected)
            assert not pending.locator('.sec-toggle').count()
        else:
            assert not page.locator('.source-review-status').count()
        assert not page.locator('.sec-heading[role=button]').count()
        assert page.locator('.sec-toggle').evaluate_all('buttons=>buttons.every(b=>!!document.getElementById(b.getAttribute(\"aria-controls\")))')
        page.fill('#search-input','')
        page.wait_for_function("document.getElementById('search-input').value===''")
        page.goto(base+guide)
        page.reload()
        page.evaluate("document.querySelector('.nav-tag-cb').click()")
        page.wait_for_function("document.querySelector('.section.filter-match')!==null")
        assert page.locator('article.part-section').count()==last
    page.goto(base+atlas)
    labels=page.locator('input[name=surah][type=radio]').evaluate_all("""radios=>radios.filter(r=>r.id!=='k').map(r=>[r.id,r.getAttribute('aria-label')])""")
    options=page.locator('#surepick option').evaluate_all('opts=>opts.filter(o=>o.value).map(o=>[o.value,o.textContent.trim()])')
    assert len(labels)==len(options)==49 and dict(labels)==dict(options)
    assert page.locator('template[data-pack]').count()==48
    assert page.locator('.view').count()==1
    assert page.locator('.panel').count()==40
    page.locator('#atlas-search summary').click()
    page.fill('#atlas-term','mulk mekki')
    page.press('#atlas-term','Enter')
    page.locator('#atlas-hits a[href="#s67-0"]').click()
    assert page.input_value('#surepick')=='s67'
    page.locator('.src-tab').click()
    page.locator('#vk').wait_for()
    page.select_option('#surepick','s67')
    assert page.locator('.view').count()==1
    assert page.url.endswith('#sure-s67')
    page.locator('#vs67 a[href="#s67-0"]').click()
    page.locator('#s67-0').wait_for()
    page.go_back()
    page.locator('#s67-0').wait_for(state='hidden')
    page.go_forward()
    page.locator('#s67-0').wait_for()
    for panel, surah in [('s67-0','s67'),('f0','f'),('i0','i')]:
        page.goto(base+atlas+'#'+panel)
        page.reload()
        assert page.input_value('#surepick') == surah
        assert page.locator('#'+panel).is_visible()
        print(panel,'OK')
    assert page.locator('.ynb-nav').get_attribute('lang') == 'en'
    page.goto(base+'spirit/ahlak-and-virtue/noble-character.html#yb-read-10000')
    page.locator('.virtue-card').last.wait_for()
    assert page.locator('.virtue-card').count()==45
    page.locator('.section-toggle').first.click()
    page.locator('.section-content.open').first.wait_for()
    page.goto(base+'spirit/spiritual-growth/prophetic-cognitive-balance.html')
    for section in ('perceiving','distortions','conclusion'):
        page.locator('#'+section).wait_for()
    shelf=page.locator('#yb-shelf')
    shelf.locator('#launch').click()
    shelf.locator('#save').click()
    shelf.locator('[data-value="night"]').click()
    shelf.locator('[data-value="21"]').click()
    shelf.locator('#focus').click()
    assert page.locator('.ynb-nav').is_visible()
    page.keyboard.press('Escape')
    page.locator('.ynb-nav').wait_for()
    page.goto(base)
    shelf.locator('#launch').click()
    assert shelf.locator('li a').count()==1
    shelf.locator('li a').click()
    shelf.locator('#launch').wait_for()
    assert page.locator('html').get_attribute('data-yb-color')=='night'
    assert page.locator('html').get_attribute('data-yb-size')=='21'
    shelf.locator('#launch').click()
    shelf.locator('#save').click()
    assert shelf.locator('li a').count()==0
    shelf.locator('#close').click()
    page.locator('#conclusion').evaluate("""el => {
      const r=document.createRange();
      r.selectNodeContents(el.querySelector('h2'));
      const s=getSelection(); s.removeAllRanges(); s.addRange(r);
    }""")
    shelf.locator('#annotate').click()
    shelf.locator('textarea').fill('A reader note')
    shelf.locator('#commitNote').click()
    page.reload()
    page.wait_for_function("CSS.highlights.has('yb-passage')")
    page.goto(base)
    shelf.locator('#launch').click()
    shelf.locator('#notebook').click()
    shelf.locator('#noteQuery').fill('reader note')
    assert shelf.locator('#entries section').count()==1
    shelf.locator('#entries a').click()
    page.wait_for_function('scrollY > 0')
    shelf.locator('#launch').click()
    shelf.locator('#notebook').click()
    shelf.get_by_text('Delete',exact=True).click()
    shelf.get_by_text('Confirm deletion',exact=True).click()
    assert shelf.locator('#entries section').count()==0
    page.goto(base)
    page.locator('#knowledge-map').wait_for()
    picker=page.locator('#concepts .kg-picker select')
    picker.wait_for()
    assert not page.locator('#concepts .concept-list button:visible').count()
    for topic in ('balance','resilience','discernment','listening','feedback'):
        picker.select_option('concept-'+topic)
        panel=page.locator('#concept-'+topic)
        assert panel.is_visible()
        name=next(row[0] for row in topics if row[0].lower()==topic)
        expected={p for p,_ in next(row[2:] for row in topics if row[0]==name)}
        approved=json.loads(Path('scripts/knowledge-editorial.json').read_text())['approved']
        expected.update(p for p,item in approved.items() if name in item['concepts'])
        assert set(panel.locator('a').evaluate_all('links=>links.map(a=>a.pathname)'))==expected
        for edge in panel.locator('button[data-start]').all():
            edge.click()
            assert page.locator('#km-graph .km-root a').get_attribute('href')==edge.get_attribute('data-start')
    article='/atlas/global-history/global-awakening-enlightenment-movements.html'
    assert page.locator(f'#questions a.inquiry[href="{article}"]').count()==1
    assert page.locator(f'#weekly ol a[href="{article}"]').count()==1
    for topic in ('change','identity','learning','power'):
        picker.select_option('concept-'+topic)
        assert page.locator(f'#concept-{topic} a[href="{article}"]').is_visible()
        assert page.locator(f'.kg-node[data-start="{article}"]').is_visible()
    picker.select_option('concept-feedback')
    page.reload()
    page.locator('#concept-feedback').wait_for()
    # Deferred navigation must reserve space even if its script is unavailable.
    pilot=browser.new_page(viewport={'width':390,'height':844},service_workers="block")
    pilot.route('**/*',local)
    pilot.route('**/nav.js',lambda route: route.abort())
    for path in (atlas,nursi):
        pilot.goto(base+path)
        assert pilot.locator('script[src$="/nav.js"][defer]').count()==1
        assert pilot.locator('#ynb-nav-space').count()==1
        assert pilot.evaluate("getComputedStyle(document.body).paddingTop")=='62px'
        assert pilot.locator('h1').first.is_visible()
    pilot.unroute('**/nav.js')
    for path in (atlas,nursi):
        pilot.goto(base+path)
        pilot.locator('.ynb-nav').wait_for()
        assert pilot.locator('#ynb-nav-space').count()==1
        assert pilot.evaluate("getComputedStyle(document.body).paddingTop")=='62px'
        hamburger=pilot.locator('.ynb-hamburger')
        hamburger.click()
        assert hamburger.get_attribute('aria-expanded')=='true'
        pilot.keyboard.press('Escape')
        assert hamburger.get_attribute('aria-expanded')=='false'
    pilot.close()
    browser.close()

# Run the graph, responsive layout and fullscreen checks in a fresh browser.
import runpy
runpy.run_path('tests/knowledge_graph.py')

runpy.run_path('tests/error_page.py')

# Shared engine and sitewide menu search must match the homepage.
import runpy
runpy.run_path(str(Path(__file__).with_name("sitewide_search.py")))
