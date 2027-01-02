"""Check error recovery on the actual checkout in both color schemes."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

BASE = 'https://yasirbilgin.com/'
ROOT = Path.cwd()
def local(route):
    u = urlsplit(route.request.url)
    f = ROOT / (u.path.lstrip('/') or 'index.html')
    if u.hostname == 'yasirbilgin.com' and f.is_file() and f.resolve().is_relative_to(ROOT):
        route.fulfill(path=f)
    else:
        route.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    for theme in ('light', 'dark'):
        page = browser.new_page(color_scheme=theme, viewport={'width':390,'height':844}, service_workers='block')
        page.route('**/*',local)
        page.goto(BASE+'404.html')
        page.locator('.ref-btn').last.wait_for()
        assert page.get_by_role('textbox',name='Search all content').count()==1
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        # Check composited colours against the nearest opaque background.
        ratios=page.evaluate(r"""() => {
          function rgb(v) { return v.match(/[\d.]+/g).map(Number); }
          function lum(x) { return x.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
            .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0); }
          return [...document.querySelectorAll('.error-code,.hero h1,.hero p,.search-label,.search-btn,.ref-btn,.footer')]
            .map(el=>{
              const fg=rgb(getComputedStyle(el).color);
              let bg,node=el;
              while(node){
                bg=rgb(getComputedStyle(node).backgroundColor);
                if(bg.length===3||bg[3]===1)break;
                node=node.parentElement;
              }
              const a=lum(fg),b=lum(bg);
              return {selector:el.className||el.tagName,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),
                opacity:getComputedStyle(el).opacity};
            });
        }""")
        for row in ratios:
            assert row['ratio'] >= 4.5 and row['opacity']=='1', (theme,row)
        assert page.locator('.hero').evaluate("el=>getComputedStyle(el).animationName")=='none'
        search=page.get_by_role('textbox',name='Search all content')
        search.fill('gulen')
        page.locator('.search-result-item').first.wait_for()
        assert page.locator('.search-result-item').count()>=4
        search.fill('a')
        page.wait_for_function("document.querySelectorAll('.search-result-item').length>12")
        search.press('ArrowDown')
        assert page.locator('.search-result-item').first.evaluate('el=>document.activeElement===el')
        page.keyboard.press('Escape')
        assert search.evaluate('el=>document.activeElement===el')
        assert not page.locator('#searchResults').is_visible()
        print(theme, '404: contrast, mobile layout, uncapped search and keyboard recovery passed')
        page.goto(BASE)
        assert page.locator('.hero').first.is_visible()
        assert page.locator('.hero,.search-wrap,.section-wrap').evaluate_all(
            "els=>els.every(el=>getComputedStyle(el).animationName==='none' && getComputedStyle(el).opacity==='1')")
        print(theme, 'homepage: initial text is immediately visible')
        page.close()
    browser.close()
