"""Check real project navigation, catalog separation, downloads and responsive layout."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json, zipfile
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright

ROOT=Path.cwd()
ORIGIN='https://yasirbilgin.com'
project_pages=json.loads((ROOT/'assets/projects-index.json').read_text())
assert len(project_pages)==4
urls={x['url'] for x in project_pages}
assert urls=={ORIGIN+'/projects/',ORIGIN+'/projects/books/',ORIGIN+'/projects/books/peygamberimiz.html',ORIGIN+'/projects/nur-art-studio/'}
sitemap={x.text for x in ET.parse(ROOT/'sitemap.xml').findall('.//{*}loc')}
assert urls<=sitemap
article_urls={x['url'] for x in json.loads((ROOT/'assets/search-index.json').read_text())}
assert not urls&article_urls
assert all('/projects/' not in x.text for x in ET.parse(ROOT/'feed.xml').findall('.//item/link'))
book=ROOT/'projects/books/downloads'
published=(book/'peygamberimiz.pdf').is_file()
assert published==(book/'peygamberimiz.epub').is_file()
if published:
    assert (book/'peygamberimiz.pdf').read_bytes().startswith(b'%PDF-')
    with zipfile.ZipFile(book/'peygamberimiz.epub') as z:
        assert z.read('mimetype')==b'application/epub+zip' and z.testzip() is None
def route_local(route):
    u=urlsplit(route.request.url);p=(ROOT/unquote(u.path).lstrip('/')).resolve()
    if p.is_dir():p=p/'index.html'
    if u.hostname=='yasirbilgin.com' and p.is_relative_to(ROOT) and p.is_file():route.fulfill(path=p)
    else:route.abort()
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    for width in (1440,390):
        p=browser.new_page(viewport={'width':width,'height':900},service_workers='block',is_mobile=width<500,has_touch=width<500)
        errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.route('**/*',route_local)
        p.goto(ORIGIN+'/');p.locator('#creative-projects .project-card').first.wait_for()
        assert p.locator('#creative-projects .project-card').count()==2
        p.locator('.ynb-list button').filter(has_text='Projects').wait_for(state='attached')
        if width==1440:
            p.locator('.ynb-list button').filter(has_text='Projects').click()
            assert p.locator('.ynb-dropdown.ynb-visible').get_by_text('Books & Manuscripts',exact=True).is_visible()
            assert p.locator('.ynb-dropdown.ynb-visible').get_by_text('Nur Art Studio',exact=True).is_visible()
            p.locator('.ynb-dropdown.ynb-visible').get_by_text('Books & Manuscripts',exact=True).click()
        else:
            p.locator('.ynb-hamburger').click()
            p.locator('.ynb-drawer button').filter(has_text='Projects').click()
            p.locator('.ynb-drawer').get_by_text('Books & Manuscripts',exact=True).click()
        assert p.url==ORIGIN+'/projects/books/'
        p.get_by_role('link',name='View book & reading formats').click()
        assert p.url.endswith('/projects/books/peygamberimiz.html')
        assert p.get_by_role('heading',name='Peygamberimiz',exact=True).is_visible()
        if published:
            assert p.locator('a[download][href$=".pdf"]').count()==1
            assert p.locator('a[download][href$=".epub"]').count()==1
        else:
            assert p.locator('#reading-editions').is_visible()
            assert not p.locator('a[href*="/downloads/"]').count()
        assert p.locator('img.project-detail-cover').evaluate('i=>i.complete&&i.naturalWidth>0')
        for theme in ('light','dark'):
            p.emulate_media(color_scheme=theme)
            assert p.locator('main').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        p.goto(ORIGIN+'/projects/nur-art-studio/')
        assert p.get_by_role('link',name='Enter the Studio').get_attribute('href')=='https://nur-art-studio.yasirbilgin.chatgpt.site'
        assert p.locator('.project-feature').count()==4
        # The shared navbar stays ivory in both color schemes. Project text colors
        # must not leak into the brand or the shared desktop/mobile navigation.
        for project_page in ('/projects/','/projects/books/','/projects/books/peygamberimiz.html','/projects/nur-art-studio/'):
            p.goto(ORIGIN+project_page)
            brand=p.locator('.ynb-brand')
            brand.wait_for()
            for theme in ('light','dark'):
                p.emulate_media(color_scheme=theme)
                contrast=brand.evaluate("""e=>{
                  function luminance(color) {
                    const rgb=color.match(/[0-9.]+/g).slice(0,3).map(Number)
                    const linear=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})
                    return .2126*linear[0]+.7152*linear[1]+.0722*linear[2]
                  }
                  const fg=luminance(getComputedStyle(e).color),bg=luminance(getComputedStyle(e.closest('.ynb-nav')).backgroundColor)
                  return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)
                }""")
                assert contrast>=4.5,(project_page,width,theme,contrast)
        p.goto(ORIGIN+'/projects/nur-art-studio/')
        assert p.locator('img').first.evaluate('i=>i.complete&&i.naturalWidth>0')
        p.goto(ORIGIN+'/')
        p.fill('#searchInput','Peygamberimiz');p.click('#searchBtn')
        p.locator('#searchResults a[href$="/projects/books/peygamberimiz.html"]').wait_for()
        p.fill('#searchInput','Nur Art Studio');p.click('#searchBtn')
        p.locator('#searchResults a[href$="/projects/nur-art-studio/"]').wait_for()
        assert not errors,errors
        p.close()
    browser.close()
print('Projects: desktop and mobile navigation, book formats, studio, search and catalog separation passed')
