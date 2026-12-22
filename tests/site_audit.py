"""Exercise every published HTML source in Chrome using only the checked-out site."""
import json, subprocess, sys
from collections import Counter
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from playwright.sync_api import sync_playwright
from navigation_targets import ARTICLES, check_link

root = Path.cwd()
site = 'https://yasirbilgin.com/'
out = Path('audit-results')
out.mkdir(exist_ok=True)
files = [p for p in subprocess.check_output(['git','ls-files','*.html'],text=True).splitlines()
         if not p.startswith(('_','.','tests/','node_modules/'))]
assert files and 'index.html' in files
reviewed_leaves = json.loads(Path('tests/guide_heading_review.json').read_text(encoding='utf8'))

def local(route):
    url = urlsplit(route.request.url)
    path = (root / unquote(url.path).lstrip('/')).resolve()
    if path.is_dir():
        path = path / 'index.html'
    if url.hostname == 'yasirbilgin.com' and path.is_relative_to(root) and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

inspect = r"""() => {
 const main = document.querySelector('main') || document.body;
 const visible = el => el && el.getClientRects().length && el.offsetHeight && getComputedStyle(el).visibility !== 'hidden';
 const problems = {};
 const guide_structure = {structural: [], unfilled: []};
 const add = (key,value) => (problems[key] ||= []).push(value);
 const label = el => (el.id || el.innerText || el.textContent).trim().slice(0,90);
 const frame=main.querySelector('iframe[title][src]');
 if ((!visible(main) || main.innerText.trim().length < 60) && !visible(frame)) add('short-or-hidden',main.innerText.length);
 if(document.documentElement.scrollWidth > innerWidth+4) add('overflow',document.documentElement.scrollWidth-innerWidth);
 for(const h of main.querySelectorAll('h1,h2,h3,h4,h5,h6')){
   if(!h.textContent.trim() && !h.querySelector('img,svg')) add('empty-heading',h.outerHTML.slice(0,100));
 }
 for(const body of main.querySelectorAll('.sec-body,.section-content,details')){
   if(body.querySelector('img,video,audio,iframe,canvas,svg') ||
      body.textContent.replace(body.querySelector(':scope > summary')?.textContent || '', '').trim()) continue;
   const section = body.parentElement;
   const level = el => Number([...el.classList].find(c=>/^level-\d+$/.test(c))?.slice(6));
   if(body.matches('.sec-body') && section.matches('.section') && section.closest('article.part-section') &&
      section.querySelector(':scope > .sec-heading') && level(section)){
     // Guides use a flat outline: the next sibling at a deeper level starts a subsection.
     const next = section.nextElementSibling;
     if(next && next.matches('.section') && level(next)>level(section)){
       guide_structure.structural.push(section.id);
     } else {
       guide_structure.unfilled.push(section.id);
     }
   } else {
     add(section.querySelector('.sec-heading:not([role])') ? 'heading-only' : 'empty-body',label(section));
   }
 }
 for(const el of main.querySelectorAll('[aria-controls]')){
   for(const id of el.getAttribute('aria-controls').split(/\s+/))
     if(id && !document.getElementById(id)) add('missing-target',id);
 }
 const area=document.querySelector('#content-area');
 const select=document.querySelector('#part-select,#session-select');
 if(area && area.querySelector('.part-section')){
   const related=document.querySelector('.yb-reading');
   if(!related || !area.contains(related)) add('guide-layout','recommendations outside pane');
   for(const el of document.querySelectorAll('footer,#yb-metrics'))
     if(!area.contains(el)) add('guide-layout',label(el));
   if (!visible(area) || area.clientHeight<80 || !area.querySelector('.part-section.visible')) add('guide-layout','pane unavailable');
   if(select){
   for(const opt of select.options){
     select.value=opt.value;
     select.dispatchEvent(new Event('change',{bubbles:true}));
     const part=document.getElementById('part-'+opt.value);
     if(!visible(part) || area.clientHeight<80 || area.getBoundingClientRect().top>=innerHeight ||
        part.querySelector('.sec-body[hidden]')) add('guide-layout',opt.value);
     if(related && part && related.getBoundingClientRect().top < part.getBoundingClientRect().bottom-1)
        add('guide-layout','overlap '+opt.value);
   }
   select.selectedIndex=0;
   select.dispatchEvent(new Event('change',{bubbles:true}));
   } else {
     for(const link of document.querySelectorAll('.top-menu-item[data-part]')){
       link.click();
       const part=document.getElementById('part-'+link.dataset.part);
       if(!visible(part) || (related && related.getBoundingClientRect().top<part.getBoundingClientRect().bottom-1)) add('guide-layout',link.dataset.part);
     }
     document.querySelector('.top-menu-item[data-part]')?.click();
   }
 }
 const last=[...main.querySelectorAll('article,p,li')].reverse().find(e=>visible(e)&&!e.closest('.yb-reading,footer,nav,aside'));
 const rec=main.querySelector('.yb-reading');
 if(last && rec && visible(rec) && last.getBoundingClientRect().bottom>rec.getBoundingClientRect().top+5)
    add('possible-overlap',label(last));
 for(const el of main.querySelectorAll('p,h1,h2,h3')){
   if(!visible(el) || el.innerText.length<25) continue;
   const r=el.getBoundingClientRect(), x=(r.left+r.right)/2,y=r.top+10;
   if(y<65 || y>=innerHeight || x<0 || x>=innerWidth) continue;
   const top=document.elementFromPoint(x,y);
   if(top && !el.contains(top) && !top.contains(el)) add('possible-obstruction',[label(el),top.tagName,top.id,top.className?.toString()]);
 }
 return {issues: problems, guide_structure};
}"""

reports=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    # Exercise the exact browser classifier independently of the site's current content.
    fixture=browser.new_page()
    fixture.set_content("""
        <main><article class="part-section">
          <div class="section level-1" id="parent"><h1 class="sec-heading">Parent</h1><div class="sec-body"></div></div>
          <div class="section level-2" id="leaf"><h2 class="sec-heading">Leaf</h2><div class="sec-body"></div></div>
          <div class="section level-2" id="body"><h2 class="sec-heading">Body</h2><div class="sec-body"><p>Text</p></div></div>
          <div class="section level-1" id="last"><h1 class="sec-heading">Last</h1><div class="sec-body"></div></div>
        </article><article class="part-section">
          <div class="section level-2" id="other"><h2 class="sec-heading">Other</h2><div class="sec-body"><p>Text</p></div></div>
        </article></main>
    """)
    assert fixture.evaluate(inspect)['guide_structure'] == {'structural':['parent'],'unfilled':['leaf','last']}
    fixture.close()
    for width,height in [(1440,900),(390,844)]:
        context=browser.new_context(viewport=dict(width=width,height=height),service_workers='block',
                                    is_mobile=width<500,has_touch=width<500)
        context.route('**/*',local)
        for i,path in enumerate(files):
            page=context.new_page()
            page.set_default_timeout(8000)
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)[:180]))
            issues={}
            structure={'structural': [], 'unfilled': []}
            dynamic_links=[]
            try:
                page.goto(site+quote(path),wait_until='load')
                # Wait for layout and deferred header measurements.
                page.wait_for_timeout(360 if 'family-' in path or 'spiritual-guidance' in path else 100)
                if '/'+path in ARTICLES or page.locator('#content-area .part-section').count():
                    page.locator('.yb-reading').first.wait_for(state='attached',timeout=3000)
                if page.locator('template[data-pack]').count():
                    page.evaluate("() => guidePacks.all()")
                result=page.evaluate(inspect)
                issues=result['issues']
                dynamic_links=page.locator('.yb-reading a[href]').evaluate_all('links=>links.map(a=>a.href)')
                if '/'+path in ARTICLES and not dynamic_links:
                    issues.setdefault('dynamic-navigation',[]).append('Missing reading recommendations')
                for href in dynamic_links:
                    if reason:=check_link(href):
                        issues.setdefault('dynamic-navigation',[]).append([href,reason])
                    if urlsplit(href).path=='/'+path:
                        issues.setdefault('dynamic-navigation',[]).append([href,'Self recommendation'])
                structure=result['guide_structure']
                known=reviewed_leaves.get(path,{})
                for anchor in structure['unfilled']:
                    issues.setdefault('unfilled-leaf' if anchor in known else 'new-unfilled-leaf',[]).append(anchor)
                if structure['structural'] or structure['unfilled']:
                    print(width,path,'structural headings:',len(structure['structural']),
                          'unfilled leaves:',len(structure['unfilled']),flush=True)
                if path=='index.html':
                    page.evaluate("document.fonts.ready")
                    page.locator('.hero').screenshot(path=out/f'hero-{width}.png',animations='disabled')
                    page.locator('footer.footer').screenshot(path=out/f'footer-{width}.png',animations='disabled')
                    for link in page.locator('footer.footer a[href^="#"]').all():
                        assert page.locator(link.get_attribute('href')).count()==1
                selectors=['details:not([open]) > summary','.section-toggle','.sec-heading[role=button]']
                if path=='index.html':
                    selectors[:1]=['details > summary:has-text("more questions")','details > summary:has-text("more reading paths")']
                for selector in selectors:
                    candidate=page.locator('main '+selector+':visible').first
                    control=candidate.element_handle(timeout=1000) if candidate.count() else None
                    if not control:
                        if path=='index.html' and selector.startswith('details'):
                            issues.setdefault('toggle-review',[]).append(selector)
                        continue
                    state="e=>[e.getAttribute('aria-expanded'),e.parentElement.open,e.parentElement.className,e.nextElementSibling?.className,e.nextElementSibling?.hidden,e.parentElement.innerText.length]"
                    before=control.evaluate(state)
                    try:
                        control.click(timeout=4000)
                        page.wait_for_timeout(70)
                        if before==control.evaluate(state):
                            issues.setdefault('toggle-review',[]).append(selector)
                        else:
                            control.click(timeout=4000)
                            if selector.startswith('details') and control.evaluate("e=>e.parentElement.open"):
                                issues.setdefault('toggle-review',[]).append(selector+' did not close')
                    except Exception as exc:
                        issues.setdefault('toggle-review',[]).append([selector,str(exc)[:450]])
                if errors: issues['script-error']=errors
            except Exception as e:
                issues['load-error']=[str(e)[:250]]
            if issues:
                print(width,path,{k:len(v) if k in ('empty-body','heading-only','unfilled-leaf','new-unfilled-leaf') else str(v)[:350] for k,v in issues.items()},flush=True)
                try:
                    page.screenshot(path=out/f'{width}-{i}.png',timeout=3500)
                except Exception:
                    pass
            reports.append(dict(path=path,width=width,issues=issues,guide_structure=structure,dynamic_links=dynamic_links))
            page.close()
        context.close()
    browser.close()
(out/'report.json').write_text(json.dumps(reports,indent=2,ensure_ascii=False))
counts=Counter(k for r in reports for k in r['issues'])
print('AUDIT',len(files),len(reports),dict(counts))
print('DYNAMIC READING LINKS',sum(len(r['dynamic_links']) for r in reports), 'across',sum(bool(r['dynamic_links']) for r in reports),'page/viewport pairs')
for r in reports:
    for k in ('script-error','load-error','guide-layout'):
        if k in r['issues']: print(r['path'],k,r['issues'][k][:2])
if any(counts[k] for k in ('script-error','guide-layout','load-error','empty-body','short-or-hidden','possible-overlap','missing-target','new-unfilled-leaf','dynamic-navigation')):
    sys.exit(1)
