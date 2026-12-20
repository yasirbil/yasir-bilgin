"""Exercise every published HTML source in Chrome using only the checked-out site."""
import json, subprocess, sys
from collections import Counter
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from playwright.sync_api import sync_playwright

root = Path.cwd()
site = 'https://yasirbilgin.com/'
out = Path('audit-results')
out.mkdir(exist_ok=True)
files = [p for p in subprocess.check_output(['git','ls-files','*.html'],text=True).splitlines()
         if not p.startswith(('_','.','tests/','node_modules/'))]
assert files and 'index.html' in files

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
 const add = (key,value) => (problems[key] ||= []).push(value);
 const label = el => (el.id || el.innerText || el.textContent).trim().slice(0,90);
 const frame=main.querySelector('iframe[title][src]');
 if ((!visible(main) || main.innerText.trim().length < 60) && !visible(frame)) add('short-or-hidden',main.innerText.length);
 if(document.documentElement.scrollWidth > innerWidth+4) add('overflow',document.documentElement.scrollWidth-innerWidth);
 for(const h of main.querySelectorAll('h1,h2,h3,h4,h5,h6')){
   if(!h.textContent.trim() && !h.querySelector('img,svg')) add('empty-heading',h.outerHTML.slice(0,100));
 }
 for(const body of main.querySelectorAll('.sec-body,.section-content,details')){
   if(!body.querySelector('img,video,audio,iframe,canvas,svg') &&
      !body.textContent.replace(body.querySelector(':scope > summary')?.textContent || '', '').trim())
     add(body.parentElement.querySelector('.sec-heading:not([role])') ? 'heading-only' : 'empty-body',label(body.parentElement));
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
 return problems;
}"""

reports=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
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
            try:
                page.goto(site+quote(path),wait_until='load')
                # Wait for layout and deferred header measurements.
                page.wait_for_timeout(360 if 'family-' in path or 'spiritual-guidance' in path else 100)
                if page.locator('#content-area .part-section').count():
                    page.locator('.yb-reading').first.wait_for(state='attached',timeout=3000)
                if page.locator('template[data-pack]').count():
                    page.evaluate("() => guidePacks.all()")
                issues=page.evaluate(inspect)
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
                print(width,path,{k:len(v) if k in ('empty-body','heading-only') else str(v)[:350] for k,v in issues.items()},flush=True)
                try:
                    page.screenshot(path=out/f'{width}-{i}.png',timeout=3500)
                except Exception:
                    pass
            reports.append(dict(path=path,width=width,issues=issues))
            page.close()
        context.close()
    browser.close()
(out/'report.json').write_text(json.dumps(reports,indent=2,ensure_ascii=False))
counts=Counter(k for r in reports for k in r['issues'])
print('AUDIT',len(files),len(reports),dict(counts))
for r in reports:
    for k in ('script-error','load-error','guide-layout'):
        if k in r['issues']: print(r['path'],k,r['issues'][k][:2])
if any(counts[k] for k in ('script-error','guide-layout','load-error','empty-body','short-or-hidden','possible-overlap','missing-target')):
    sys.exit(1)
