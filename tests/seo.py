"""Check declared URLs against the catalog before publishing."""
import html, json, pathlib, urllib.parse, xml.etree.ElementTree as ET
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
urls={e.text for e in ET.parse('sitemap.xml').iterfind('.//{*}loc')}
errors=[]
pages=json.loads(pathlib.Path('assets/search-index.json').read_text())
for item in pages:
    url=item['url']
    path=pathlib.Path(urllib.parse.unquote(urllib.parse.urlsplit(url).path.lstrip('/')))
    head=Head()
    head.feed(path.read_text().split('</head>')[0])
    if url not in urls: errors.append(('sitemap',url))
    for key in ['canonical','og:url']:
        if head.values.get(key)!=url: errors.append((key,url,head.values.get(key)))
    if not head.values.get('lang'): errors.append(('lang',url))
    if html.unescape(item.get('desc','')).strip()!=head.values.get('description',''):
        errors.append(('search_description_mismatch',url))
print(len(pages),'pages checked,',len(errors),'SEO errors')
for e in errors:print(e)
if errors: raise SystemExit(1)
