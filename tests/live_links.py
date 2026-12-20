"""Read public Pages HTML and verify legacy destinations without running scripts."""
import json, time, re
from pathlib import Path
from urllib.parse import quote, urlsplit, unquote, urljoin
from urllib.request import Request, build_opener, HTTPRedirectHandler
from html.parser import HTMLParser
from xml.etree import ElementTree

base='https://yasirbilgin.com'
class LocalOnly(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not newurl.startswith(base+'/'):
            raise ValueError('Unexpected external redirect')
        return super().redirect_request(req,fp,code,msg,headers,newurl)
client=build_opener(LocalOnly)
class Head(HTMLParser):
    canonical=refresh=None
    blocked=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='link' and a.get('rel')=='canonical':
            self.canonical=a.get('href')
        if tag=='meta':
            content=a.get('content','').lower()
            if a.get('name','').lower() in ('robots','googlebot') and re.search(r'\b(noindex|none)\b',content):
                self.blocked=True
            if a.get('http-equiv','').lower()=='refresh':
                self.refresh=content.replace(' ','')
def check(path,target):
    url=base+quote(path,safe="/%&:'-")
    for attempt in range(2):
        try:
            with client.open(Request(url,headers={'User-Agent':'YasirBilgin-LinkCheck/1.0'}),timeout=12) as r:
                if r.status!=200: raise ValueError(r.status)
                h=Head()
                h.feed(r.read(131072).decode('utf-8','replace').split('</head>')[0])
                if h.blocked or 'noindex' in r.headers.get('X-Robots-Tag','').lower():
                    raise ValueError('noindex')
                if unquote(h.canonical or '')!=base+target:
                    raise ValueError('canonical '+str(h.canonical))
                if path!=target and unquote(r.url)!=base+target and h.refresh!='0;url='+target.lower():
                    raise ValueError('missing immediate redirect')
            return True
        except Exception as ex:
            if attempt: print('FAIL',path,str(ex)[:130],flush=True)
            else: time.sleep(1)
    return False
old={}
for f in sorted(Path('legacy').glob('move-*.md')):
    meta={k:json.loads(v) for k,v in re.findall(r'^(permalink|destination): (".*")$',f.read_text(),re.M)}
    old[meta['permalink']]=meta['destination']
old['/spirituality']=old['/spirituality/']
pages={unquote(urlsplit(e.text).path) for e in ElementTree.parse('sitemap.xml').iterfind('.//{*}loc')}
pages.update(old.values())
assert len(old)>=75 and len(pages)>=151 and not pages.intersection(old)
failures=0
for name,group in [('legacy',old),('current',{p:p for p in sorted(pages)})]:
    count=0
    for path,target in group.items():
        time.sleep(.14)
        count+=check(path,target)
    print(name,count,'of',len(group),flush=True)
    failures+=len(group)-count
raise SystemExit(int(bool(failures)))
