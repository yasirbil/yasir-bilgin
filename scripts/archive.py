"""Build the static catalog and a text equivalent of the interactive graph."""
from pathlib import Path
from html import escape, unescape
from urllib.parse import urlsplit
import json, re

root = Path(__file__).resolve().parents[1]
entries = json.loads((root/'assets/search-index.json').read_text())
titles = {urlsplit(e['url']).path: escape(unescape(e['title'])) for e in entries}
reader = (root/'assets/reader.js').read_text()
# The reader's canonical catalog contains all 50 concepts, including the five
# previously embedded in the homepage. Do not append those a second time.
catalog = re.search(r'\bconst\s+topicCatalog\s*=\s*(\[.*?\]);', reader, re.S)
if not catalog:
    raise ValueError('Missing reader topicCatalog')
topics = json.loads(catalog[1])
approved = json.loads((root/'scripts/knowledge-editorial.json').read_text())['approved']
if len(topics)!=50 or len(titles)!=len(entries):
    raise ValueError('Check graph and catalog counts')
sections = sorted(set(e['section'] for e in entries))
page = ['''<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>All Articles &amp; Concept Index | Yasir Bilgin</title>
<meta name="description" content="Browse essays and field guides by subject, or follow a question across faith, history, psychology, science and technology.">
<link rel="canonical" href="https://yasirbilgin.com/articles/">
<meta property="og:url" content="https://yasirbilgin.com/articles/">
<meta property="og:title" content="All Articles &amp; Concept Index">
<meta property="og:image" content="https://yasirbilgin.com/social-preview.jpg">
<style>
*{box-sizing:border-box}body{margin:0;background:#f8f7f2;color:#183d36;font:16px/1.55 system-ui}main{max-width:1080px;margin:auto;padding:clamp(20px,5vw,60px)}a{color:inherit;text-underline-offset:.24em}a:hover,summary:hover{color:#986023}h1,h2{font:normal clamp(2.2rem,6vw,4.6rem)/1.1 Georgia;margin:.35em 0}h2{font-size:2rem}header{padding:2rem 0 1rem}small{letter-spacing:.12em;text-transform:uppercase;font-weight:600}#jump{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1.5rem}#jump a{border:1px solid #899d91;border-radius:2em;padding:.45rem .9rem;text-decoration:none}#jump a:last-child{background:#17483e;color:white}section{border-top:1px solid #b69a61;margin-top:2rem;padding-top:1rem;scroll-margin-top:6rem}ul{padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0 2rem}li{border-bottom:1px solid #83958c55;padding:1rem 0;overflow-wrap:anywhere}li a{font:1.16rem/1.38 Georgia;text-decoration:none;display:block}li a:hover{text-decoration:underline}li span{display:block;font-size:.78rem;opacity:.8;margin-bottom:.3rem}summary{cursor:pointer;padding:1rem 0;font:1.25rem Georgia}details{border-bottom:1px solid #83958c77;padding-bottom:.4rem}details ul{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}details li{border:none}#top{scroll-margin-top:6rem}
@media(prefers-color-scheme:dark){body{background:#121b19;color:#d7ebe3}a:hover,summary:hover{color:#f0cd90}}
</style></head><body><main id="main-content"><header id="top">
<a href="/">← Yasir Bilgin</a><h1>All Articles</h1>''',
f'<small>{len(entries)} articles · {len(sections)} sections · {len(topics)} concepts</small><div id="jump">']
for s in sections:
    page.append(f'<a href="#{s.lower()}">{s}</a>')
page.append('<a href="#concept-index">Explore by concept ↓</a></div></header>')
for s in sections:
    items = sorted((e for e in entries if e['section']==s),key=lambda e:e['title'].casefold())
    page.append(f'<section id="{s.lower()}"><h2>{s} <sup style="font:1rem system-ui">{len(items)}</sup></h2><ul>')
    for e in items:
        p = urlsplit(e['url']).path
        label = escape(unescape(e['subsec']))
        page.append(f'<li><span>{label}</span><a href="{escape(p)}">{titles[p]}</a></li>')
    page.append('</ul><a href="#top">Back to sections ↑</a></section>')
page.append('<section id="concept-index"><h2>Concept Index</h2><p>Choose a concept to see one question and readings from different fields.</p>')
for name,question,*links in sorted(topics):
    if len(set(p for p,_ in links))!=4:
        raise ValueError(name)
    page.append(f'<details><summary>{escape(name)}</summary>{escape(question)}<ul>')
    for p,angle in links:
        page.append(f'<li><span>{escape(angle or p.split("/")[1].title())}</span><a href="{escape(p)}">{titles[p]}</a></li>')
    for p,item in sorted(approved.items()):
        if name in item['concepts'] and p not in {path for path,_ in links}:
            page.append(f'<li><span>{escape(item["concepts"][name])}</span><a href="{escape(p)}">{titles[p]}</a></li>')
    page.append('</ul>')
    page.append(f'<a href="/#concept-{name.lower()}">Explore {escape(name)} in the graph →</a></details>')
page.append('</section><p><a href="#top">Back to sections ↑</a></p></main><script src="/nav.js" defer></script></body></html>')
(root/'articles').mkdir(exist_ok=True)
(root/'articles/index.html').write_text('\n'.join(page)+'\n')
