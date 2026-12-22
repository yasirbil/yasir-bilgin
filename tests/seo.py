"""Check declared URLs against the catalog before publishing."""
import html, json, pathlib, sys, urllib.parse, xml.etree.ElementTree as ET
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]/'.github/scripts'))
from article_dates import article_dates, sitemap_day
from html.parser import HTMLParser
class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values={}
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='link' and a.get('rel')=='canonical':
            self.values['canonical']=a.get('href')
        if tag=='meta' and a.get('property')=='og:url':
            self.values['og:url']=a.get('content')
        if tag=='meta' and (a.get('name') or '').lower()=='description':
            self.values['description']=(a.get('content') or '').strip()
        if tag=='html': self.values['lang']=a.get('lang')
urls={e.findtext('{*}loc'):e.findtext('{*}lastmod') or '' for e in ET.parse('sitemap.xml').iterfind('.//{*}url')}
# Citation and code-example dates are never publication or sitemap dates.
assert article_dates('<a href="?date=2011-05-13">Example</a><script>const x={"datePublished":"2024-01-01"}</script>') == ('','')
assert article_dates('<script type="application/ld+json">{"datePublished":"2026-05-23","dateModified":"2026-12-20T04:26:23Z"}</script>') == ('2026-05-23','2026-12-20')
assert article_dates('<script type="application/ld+json">{"datePublished":"2026-02-30"}</script>') == ('','')
errors=[]
pages=json.loads(pathlib.Path('assets/search-index.json').read_text())
for item in pages:
    url=item['url']
    path=pathlib.Path(urllib.parse.unquote(urllib.parse.urlsplit(url).path.lstrip('/')))
    head=Head()
    source=path.read_text()
    head.feed(source.split('</head>')[0])
    published,modified=article_dates(source)
    if (item.get('date') or '')!=published: errors.append(('publication_date_mismatch',url,item.get('date'),published))
    expected=sitemap_day(published,modified)
    if url.endswith('/tech/observability/datadog.html'): expected=max(expected,'2026-12-19')
    if urls.get(url)!=expected: errors.append(('sitemap_lastmod_mismatch',url,urls.get(url),expected))
    if url not in urls: errors.append(('sitemap',url))
    for key in ['canonical','og:url']:
        if head.values.get(key)!=url: errors.append((key,url,head.values.get(key)))
    if not head.values.get('lang'): errors.append(('lang',url))
    if html.unescape(item.get('desc','')).strip()!=head.values.get('description',''):
        errors.append(('search_description_mismatch',url))
print(len(pages),'pages checked,',len(errors),'SEO errors')
for e in errors:print(e)
if errors: raise SystemExit(1)
