"""Exercise real generated navigation, including failures and full-text search."""
import gzip, json, time
from pathlib import Path
from urllib.parse import unquote, urlsplit
from playwright.sync_api import sync_playwright
from navigation_targets import ARTICLES, CATALOG, CONCEPTS, topics, assert_links

ROOT=Path.cwd().resolve()
BASE='https://yasirbilgin.com/'
OCI='/tech/devops/ocient.html'
approved=json.loads((ROOT/'scripts/knowledge-editorial.json').read_text())['approved']
expected_graph={'concept-'+name.lower(): sorted({p for p,_ in links} | {p for p,item in approved.items() if name in item['concepts']}) for name,_,*links in topics}
# The full-text shards may intentionally omit protected/non-indexable articles.
body_urls=set()
for n in range(4):
    shard=json.loads(gzip.decompress((ROOT/f'assets/body-{n}.json.gz').read_bytes()))
    assert isinstance(shard,dict) and shard,n
    assert not body_urls.intersection(shard),f'Duplicate full-text URLs in shard {n}'
    assert all(isinstance(text,str) and text.strip() for text in shard.values()),n
    assert all(url.startswith(BASE) and unquote(urlsplit(url).path) in ARTICLES for url in shard),n
    assert_links(shard)
    body_urls.update(shard)
assert BASE.rstrip('/')+OCI in body_urls
print('Full-text URL coverage:',len(body_urls),'of',len(ARTICLES))

def run():
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        for width in (1440,390):
            page=browser.new_page(viewport={'width':width,'height':900}, service_workers='block',
                                  is_mobile=width<500,has_touch=width<500)
            page.set_default_timeout(10000)
            errors=[]
            page.on('pageerror',lambda err:errors.append(str(err)))
            fail=set()
            def local(route):
                u=urlsplit(route.request.url)
                path=(ROOT/unquote(u.path).lstrip('/')).resolve()
                if path.is_dir():path=path/'index.html'
                if u.hostname=='yasirbilgin.com' and path.is_relative_to(ROOT) and path.is_file() and u.path not in fail:
                    if width==1440 and path.name in {'playfair-display-latin-wght-normal.woff2','cinzel-latin-wght-normal.woff2'}:
                        time.sleep(0.35) # Deliberately miss the optional-font swap deadline.
                    route.fulfill(path=path)
                else:route.abort()
            page.route('**/*',local)
            page.goto(BASE)
            page.locator('#recentStrip a').first.wait_for()
            assert page.locator('link[rel=alternate][type="application/rss+xml"]').get_attribute('href')=='/feed.xml'
            assert page.locator('.subscribe-invite a').get_attribute('href')=='/subscribe.html'
            page.locator('.subscribe-invite a').click()
            assert page.url==BASE+'subscribe.html'
            for scheme in ('light','dark'):
                page.emulate_media(color_scheme=scheme)
                assert page.locator('main').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
                assert page.locator('a[href="/feed.xml"]').is_visible()
                assert page.locator('form.email-form').get_attribute('method')=='post'
                assert page.locator('form.email-form').get_attribute('action').startswith('https://api.follow.it/subscription-form/')
                assert page.get_by_label('Email address').get_attribute('required') is not None
                assert page.get_by_role('button',name='Subscribe by email').is_visible()
            page.emulate_media(color_scheme='light')
            page.goto(BASE)
            page.locator('#recentStrip a').first.wait_for()
            signature=page.locator('#signature-rotation')
            featured=signature.locator(':scope > .shelf > a.work')
            collection=signature.locator('details a.work')
            assert featured.count()==3
            assert collection.count()==21
            selected=featured.evaluate_all('links=>links.map(a=>a.href)')
            archive=collection.evaluate_all('links=>links.map(a=>a.href)')
            assert len(set(selected+archive))==24
            assert_links(selected+archive)
            signature.locator('summary').click()
            assert collection.first.is_visible()
            signature.locator('summary').click()
            assert not collection.first.is_visible()
            page.locator('.kg-picker select').wait_for()
            page.locator('.ynb-dropdown a').first.wait_for(state='attached')
            # Check fonts actually used for rendered glyphs, not just fonts.load(),
            # which can make optional fonts appear loaded even if fallback is painted.
            if width==1440:
                cdp=page.context.new_cdp_session(page)
                cdp.send('DOM.enable')
                cdp.send('CSS.enable')
                for attempt in range(2):
                    if attempt: page.reload()
                    page.locator('.ynb-brand').wait_for()
                    page.evaluate("""async () => {
                      await document.fonts.ready;
                      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
                    }""")
                    root=cdp.send('DOM.getDocument')['root']['nodeId']
                    for selector,family in [('h1','playfairdisplay'),('.ynb-brand','cinzel')]:
                        node=cdp.send('DOM.querySelector',{'nodeId':root,'selector':selector})['nodeId']
                        fonts=cdp.send('CSS.getPlatformFontsForNode',{'nodeId':node})['fonts']
                        assert any(x['isCustomFont'] and family in x['familyName'].lower().replace(' ','') and x['glyphCount']>0 for x in fonts),(attempt,selector,fonts)
                        print('Actual rendered font',attempt,selector,fonts)
                cdp.detach()
            # Force actual font loading while third-party requests are blocked.
            # Cover both basic Latin and Turkish Latin Extended glyphs.
            loaded=page.evaluate("""async () => {
              const samples=[
                ['400 18px "Source Serif 4"','Test İğş'],
                ['italic 400 18px "Source Serif 4"','Test İğş'],
                ['700 18px "Playfair Display"','Test İğş'],
                ['italic 400 18px "Playfair Display"','Test İğş'],
                ['400 18px Lato','Test İğş'],
                ['600 18px Lora','Test İğş'],
                ['600 18px Cinzel','Test İğş']
              ];
              return Promise.all(samples.map(async ([font,text])=>{
                const faces=await document.fonts.load(font,text);
                return [font,faces.length,faces.every(f=>f.status==='loaded')];
              }));
            }""")
            assert all(count>=2 and ok for _,count,ok in loaded),loaded
            print(width,'local Latin/Turkish font faces loaded',loaded)
            nav=page.locator('.ynb-dropdown a[href],.ynb-drawer a[href],.ynb-list a[href],.ynb-brand,#recentStrip a[href]').evaluate_all('links=>links.map(a=>a.href)')
            assert len(nav)>=len(CATALOG),('Navigation inventory',len(nav))
            assert_links(nav)
            # Every article can be found by its exact title, including punctuation and diacritics.
            # Search is now encapsulated in YBSearch, rather than global variables.
            # Exercise the actual mounted UI for every exact title, not a private ranker.
            page.fill('#searchInput','Ocient')
            page.click('#searchBtn')
            page.locator('#searchResults .search-result-item').first.wait_for()
            title_misses=page.evaluate("""async () => {
                const catalog=await YBSearch.readIndex();
                if(!catalog?.length) throw Error('Missing search catalog');
                const input=document.getElementById('searchInput');
                const button=document.getElementById('searchBtn');
                const results=document.getElementById('searchResults');
                const misses=[];
                for(const p of catalog){
                    input.value=String(p.title||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
                    button.click();
                    if(![...results.querySelectorAll('.search-result-item')].some(a=>a.href===new URL(p.url).href)) misses.push(p.url);
                }
                return misses;
            }""")
            assert not title_misses,title_misses
            for q in ('Gülen','Kuran ilimleri atlası','a','Ocient'):
                page.fill('#searchInput',q)
                page.click('#searchBtn')
                page.locator('.search-result-item').first.wait_for()
                hrefs=page.locator('.search-result-item').evaluate_all('links=>links.map(a=>a.href)')
                assert hrefs and len(hrefs)==len(set(hrefs)),q
                assert_links(hrefs)
                if q=='a':assert len(hrefs)>12
                if q=='Ocient':assert BASE.rstrip('/')+OCI in hrefs
            # Verify the real full-text UI and every shard actually delivered to its loader.
            body_responses={}
            def capture_body(response):
                path=urlsplit(response.url).path
                if path in {f'/assets/body-{n}.json.gz' for n in range(4)}:
                    body_responses[path]=response
            page.on('response',capture_body)
            page.fill('#searchInput','compute adjacent storage')
            page.check('#fullText')
            page.wait_for_function("""() => {
                const status=document.querySelector('#searchResults .search-status')?.textContent||'';
                return status.includes('result') && !status.includes('Searching article text') &&
                    !!document.querySelector('#searchResults .search-result-item[href="https://yasirbilgin.com/tech/devops/ocient.html"]');
            }""",timeout=30000)
            hrefs=page.locator('.search-result-item').evaluate_all('links=>links.map(a=>a.href)')
            assert_links(hrefs)
            assert len(body_responses)==4,body_responses.keys()
            delivered_urls=set()
            for response in body_responses.values():
                assert response.ok
                data=response.body()
                if data[:2]==bytes((31,139)): data=gzip.decompress(data)
                shard=json.loads(data)
                assert not delivered_urls.intersection(shard)
                delivered_urls.update(shard)
            assert delivered_urls==body_urls
            page.remove_listener('response',capture_body)
            page.locator('.search-result-item[href="'+BASE.rstrip('/')+OCI+'"]').click()
            assert urlsplit(page.url).path==OCI
            page.goto(BASE)
            page.locator('.kg-picker select').wait_for()
            # Exercise every rendered concept branch, not just the source data.
            graph=page.evaluate("""expected => {
              const select=document.querySelector('.kg-picker select');
              const rows=[], errors=[];
              for(const option of select.options){
                select.value=option.value; select.dispatchEvent(new Event('change'));
                const panel=document.getElementById(option.value);
                if(!panel || panel.hidden || location.hash!=='#'+option.value){errors.push(option.value);continue}
                const links=[...panel.querySelectorAll('a')].map(a=>a.href);
                const branches=[...document.querySelectorAll('.kg-node')];
                for(const branch of branches){
                  branch.click();
                  const root=document.querySelector('#km-graph .km-root a');
                  if(root?.pathname!==branch.dataset.start)errors.push([option.value,branch.dataset.start]);
                  const connections=[...document.querySelectorAll('#km-graph [data-map-action="follow_connection"]')].map(b=>b.dataset.mapPath);
                  if(!connections.length || connections.includes(branch.dataset.start) || new Set(connections).size!==connections.length)
                    errors.push([option.value,branch.dataset.start,'connections']);
                  rows.push({concept:option.value,root:root?.href,links,connections});
                }
                const want=expected[option.value];
                const actual=branches.map(b=>b.dataset.start).sort();
                if(!want || JSON.stringify(actual)!==JSON.stringify(want) || JSON.stringify(links.map(h=>new URL(h).pathname).sort())!==JSON.stringify(want))errors.push([option.value,actual,want]);
              }
              return {rows,errors};
            }""",expected_graph)
            assert not graph['errors'],graph['errors']
            assert len(graph['rows'])==sum(map(len,expected_graph.values()))
            assert {r['concept'] for r in graph['rows']}==CONCEPTS
            assert_links([r['root'] for r in graph['rows']]+[href for r in graph['rows'] for href in r['links']])
            assert all(p in ARTICLES for r in graph['rows'] for p in r['connections'])
            # Check all indexed article roots, including ones outside the curated concepts.
            all_roots=page.evaluate("""() => {
              const sel=document.getElementById('km-article');
              return [...sel.options].map(option=>{
                sel.value=option.value;sel.dispatchEvent(new Event('change'));
                return [option.value,document.querySelector('#km-graph .km-root a')?.pathname];
              });
            }""")
            assert len(all_roots)==len(ARTICLES)
            assert {a for a,b in all_roots if a==b}==ARTICLES
            old=page.locator('#km-graph .km-root a').get_attribute('href')
            page.locator('#km-graph [data-map-action="follow_connection"]').first.click()
            assert page.locator('#km-graph .km-root a').get_attribute('href')!=old
            page.click('#km-back')
            assert page.locator('#km-graph .km-root a').get_attribute('href')==old
            # The catalog uses an apostrophe; external links may percent-encode it.
            page.goto(BASE+'faith/islamic-intellectual-history/mujtahid%27s-path.html')
            page.locator('.yb-reading a').first.wait_for()
            assert_links(page.locator('.yb-reading a').evaluate_all('links=>links.map(a=>a.href)'))
            # The shared end-of-article discovery panel is responsive and preserves its targets.
            page.goto(BASE+'faith/islamic-intellectual-history/critiques-of-tradition.html')
            panel=page.locator('.yb-reading')
            panel.wait_for()
            assert panel.locator('.yb-discovery-title').inner_text()=='Continue exploring'
            assert panel.locator('.yb-route-progress span').count()>=1
            assert panel.locator('.yb-question-link').get_attribute('href')=='/#inquiries'
            assert set(panel.locator('.yb-chip[data-map-concept]').evaluate_all('links=>links.map(a=>a.dataset.mapConcept)'))=={'Interpretation','Power','Renewal','Tradition'}
            assert panel.locator('.yb-related-card[data-related-kind]').count()==3
            assert panel.locator('.yb-share-button').is_visible()
            assert panel.locator('.yb-subscribe-link').get_attribute('href')=='/subscribe.html'
            assert_links(panel.locator('a').evaluate_all('links=>links.map(a=>a.href)'))
            for scheme in ('light','dark'):
                page.emulate_media(color_scheme=scheme)
                assert panel.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
                assert panel.locator('.yb-related-card').evaluate_all('cards=>cards.every(c=>c.scrollWidth<=c.clientWidth+1)')
                assert panel.locator('.yb-chip').evaluate_all('chips=>chips.every(c=>c.getBoundingClientRect().height>=44)')
                assert panel.locator('.yb-related-card').evaluate_all('cards=>cards.every(c=>c.innerText.trim())')
            page.emulate_media(color_scheme='light')
            # Older editorial boxes and known question/concept assignments are unified.
            page.goto(BASE+'arts/aesthetics/home-design-philosophies.html')
            panel=page.locator('.yb-reading')
            panel.wait_for()
            assert 'What does the layout of a home say about a good life?' in panel.locator('.yb-question-link').inner_text()
            assert set(panel.locator('.yb-chip[data-map-concept]').evaluate_all('links=>links.map(a=>a.dataset.mapConcept)'))=={'Beauty','Hospitality'}
            static=page.locator('.yb-reading-links[data-editorial-links="true"]')
            assert not static.is_visible()
            assert static.get_attribute('data-yb-integrated')=='true'
            assert set(static.locator('a').evaluate_all('links=>links.map(a=>a.href)'))==set(panel.locator('.yb-editorial-group a').evaluate_all('links=>links.map(a=>a.href)'))
            assert panel.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            assert_links(panel.locator('a').evaluate_all('links=>links.map(a=>a.href)'))
            # Real concept deep link after navigation and reload.
            page.goto(BASE+'#concept-guidance')
            page.locator('#concept-guidance').wait_for()
            assert page.locator('.kg-picker select').input_value()=='concept-guidance'
            page.reload()
            page.locator('#concept-guidance').wait_for()
            assert page.locator('.kg-picker select').input_value()=='concept-guidance'
            assert not errors,errors
            print(width,'search,',len(nav),'menu/recent links,',len(all_roots),'article roots,',len(graph['rows']),'concept branches')
            page.close()

        # Simulate both fallback and complete failure, then retry on the same page.
        page=browser.new_page(service_workers='block')
        page.set_default_timeout(10000)
        fail={'/assets/search-index.json'}
        page.route('**/*',local)
        page.goto(BASE+'?q=ocient')
        page.locator('.search-result-item[href="'+BASE.rstrip('/')+OCI+'"]').wait_for()
        assert_links(page.locator('.search-result-item').evaluate_all('links=>links.map(a=>a.href)'))
        fail.add('/sitemap.xml')
        page.goto(BASE+'?q=ocient')
        page.get_by_text('Could not load pages.',exact=False).wait_for()
        fail.clear()
        page.click('#searchBtn')
        page.locator('.search-result-item[href="'+BASE.rstrip('/')+OCI+'"]').wait_for()
        print('Search sitemap fallback and retry passed')
        browser.close()

if __name__=='__main__':
    run()

