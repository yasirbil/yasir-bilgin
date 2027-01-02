#!/usr/bin/env python3
"""
Regenerate assets/search-index.json from all article HTML files.

Normally GitHub Actions runs this after an HTML-only push. Optional local preflight:
    python3 .github/scripts/update_index.py
"""

import json, re, sys
from article_dates import article_dates, sitemap_day
from pathlib import Path

SECTION_NAMES = {
    'arts': 'Arts', 'atlas': 'Atlas', 'civilization': 'Civilization',
    'faith': 'Faith', 'hizmet': 'Hizmet', 'learning': 'Learning',
    'life': 'Life', 'spirit': 'Spirit', 'tech': 'Tech',
}

def folder_to_name(folder):
    return folder.lower().replace('-and-', ' & ').replace('-', ' ').title()

def extract_meta(html):
    title_m = re.search(r'<title[^>]*>([^<]+)</title>', html, re.I)
    title = title_m.group(1).strip() if title_m else ''
    title = re.sub(r'\s*\|\s*Yasir Bilgin\s*$', '', title).strip()

    # Match the closing quote to the opening quote: apostrophes inside
    # double-quoted descriptions (and vice versa) are ordinary content.
    desc = ''
    for tag in re.findall(r'<meta\b[^>]*>', html, re.I):
        if re.search(r'\bname\s*=\s*(["\'])description\1', tag, re.I):
            value = re.search(r'\bcontent\s*=\s*(["\'])(.*?)\1', tag, re.I | re.S)
            if value:
                desc = value.group(2).strip()
                break

    date, modified = article_dates(html)

    kw_m = re.search(r'<meta[^>]+name=["\']keywords["\'][^>]+content=["\']([^"\']+)', html, re.I)
    if not kw_m:
        kw_m = re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+name=["\']keywords["\']', html, re.I)
    tags = [t.strip() for t in kw_m.group(1).split(',')] if kw_m else []

    return title, desc, date, modified, tags

root = Path(__file__).resolve().parent.parent.parent  # repo root
# Check dependencies before writing indexes; cloud publishing needs no local build.
sys.path.insert(0, str(root/'scripts'))
from share_cards import require_fonts
require_fonts()

entries = []
revision_dates = {}

for section_dir in sorted(root.iterdir()):
    if not section_dir.is_dir() or section_dir.name not in SECTION_NAMES:
        continue
    section_name = SECTION_NAMES[section_dir.name]
    for subsec_dir in sorted(section_dir.iterdir()):
        if not subsec_dir.is_dir():
            continue
        subsec_name = folder_to_name(subsec_dir.name)
        for html_file in sorted(subsec_dir.rglob('*.html')):
            if html_file.name == 'index.html':
                continue
            rel = html_file.relative_to(root)
            url = 'https://yasirbilgin.com/' + str(rel).replace('\\', '/').lower()
            html = html_file.read_text(errors='ignore')
            title, desc, date, modified, tags = extract_meta(html)
            revision_dates[url] = sitemap_day(date, modified)
            if not title:
                continue
            entries.append({
                'url': url,
                'section': section_name, 'subsec': subsec_name,
                'title': title, 'desc': desc,
                'date': date,
                'tags': tags,
            })

out = root / 'assets' / 'search-index.json'
out.write_text(json.dumps(entries, ensure_ascii=False, indent=2))
print(f'search-index.json: {len(entries)} entries ({out.stat().st_size // 1024} KB)')

# Render article links into HTML so sections also work without JavaScript.
from html import escape, unescape
def render_sections(root, entries):
    metadata=json.loads((root/'assets/meta.json').read_text())
    for section in SECTION_NAMES:
        page=root/section/'index.html'
        cards=[]
        for item in entries:
            path=item['url'].removeprefix('https://yasirbilgin.com')
            if not path.startswith('/'+section+'/'):
                continue
            label=escape(unescape(item['subsec']))
            title=escape(unescape(item['title']))
            desc=escape(unescape(metadata.get(path,{}).get('desc') or ''))
            extra=f'<div class="card-desc">{desc}</div>' if desc else ''
            cards.append(f'      <a class="article-card" href="{escape(path)}"><div class="card-category">{label}</div><div class="card-title">{title}</div>{extra}</a>')
        if not cards:
            raise ValueError(section)
        html=page.read_text()
        html=re.sub(r'(<span class="article-count" id="countLabel">).*?</span>',lambda m:m[1]+str(len(cards))+' articles</span>',html)
        start=html.index('<div class="articles-grid" id="articleGrid">')+len('<div class="articles-grid" id="articleGrid">')
        end=html.index('\n    </div>',start)
        page.write_text(html[:start]+'\n'+'\n'.join(cards)+html[end:])

render_sections(root,entries)

# Regenerate sitemap.xml from the same entries
sitemap_lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url><loc>https://yasirbilgin.com/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>',
]
for e in entries:
    d = revision_dates[e['url']]
    if e['url'].endswith('/tech/observability/datadog.html'):
        d = max(d, '2026-12-19')
    # Omit unknown dates; preserve verified historical dates.
    lastmod_tag = f'<lastmod>{d}</lastmod>' if d else ''
    sitemap_lines.append(
        f'  <url><loc>{e["url"]}</loc>{lastmod_tag}'
        f'<changefreq>monthly</changefreq><priority>0.8</priority></url>'
    )
for section in SECTION_NAMES:
    sitemap_lines.append(f'  <url><loc>https://yasirbilgin.com/{section}/</loc></url>')
# Standalone creative projects are discoverable but are not articles or RSS posts.
projects = []
for page in sorted((root/'projects').rglob('*.html')):
    relative = page.relative_to(root).as_posix()
    path = relative[:-10] if relative.endswith('index.html') else relative
    url = 'https://yasirbilgin.com/' + path
    title, desc, _, _, tags = extract_meta(page.read_text(encoding='utf-8'))
    if not title or not desc:
        raise ValueError('Missing project metadata: ' + relative)
    projects.append({'url': url, 'section': 'Projects', 'subsec': 'Books' if path.startswith('projects/books/') else '', 'title': title, 'desc': desc, 'tags': tags})
    sitemap_lines.append(f'  <url><loc>{url}</loc></url>')
(root/'assets/projects-index.json').write_text(json.dumps(projects,ensure_ascii=False,indent=2))
sitemap_lines.append('  <url><loc>https://yasirbilgin.com/articles/</loc></url>')
sitemap_lines.append('  <url><loc>https://yasirbilgin.com/subscribe.html</loc></url>')
sitemap_lines.append('</urlset>')
(root / 'sitemap.xml').write_text('\n'.join(sitemap_lines) + '\n')
print(f'sitemap.xml: {len(entries)+len(projects)+3+len(SECTION_NAMES)} URLs')

# Keep social metadata ready for crawlers on every catalog rebuild.
import subprocess
subprocess.run([sys.executable, str(root/'scripts/share_cards.py')], check=True)

subprocess.run([sys.executable, str(root/'scripts/knowledge_integration.py'), '--build'], check=True)
subprocess.run([sys.executable, str(root/'scripts/archive.py')], check=True)

# Keep optional full-text search in sync with the same published catalog.
subprocess.run([sys.executable, str(root/'scripts/build-body-index.py')], cwd=root, check=True)

# Publish the RSS feed from the same catalog (never from modification timestamps).
subprocess.run([sys.executable, str(root/'scripts/build-feed.py')], check=True)

# Deterministic cache key: rebuilds of identical public content do not create commits.
import sys
sys.path.insert(0,str(root/'scripts'))
from stage_site import fingerprint
sw=root/'sw.js'
source=sw.read_text()
version='ynb-build-'+fingerprint(root)
updated,count=re.subn(r"const CACHE = '[^']+'",f"const CACHE = '{version}'",source)
if count!=1:raise ValueError('Missing service worker cache key')
if updated!=source:sw.write_text(updated)
print('Service worker:',version)
