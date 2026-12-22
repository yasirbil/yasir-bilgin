from html.parser import HTMLParser
import json, pathlib, re, urllib.parse, sys
class Body(HTMLParser):
 def __init__(self):
  super().__init__()
  self.skip=None
  self.parts=[]
 def handle_starttag(self,t,a):
  if not self.skip and t in 'style script nav head footer form svg noscript'.split(): self.skip=t
 def handle_endtag(self,t):
  if self.skip==t:self.skip=None
 def handle_data(self,d):
  if not self.skip:self.parts.append(d)

def extract(path):
 source=path.read_text(encoding='utf8')
 packs={}
 def include(match):
  key,name=match.groups()
  if name not in packs:packs[name]=json.loads(pathlib.Path(name).read_text(encoding='utf8'))
  return packs[name][key]
 source=re.sub(r'<template id="([^"]+)" data-pack="/(assets/parts/[\w.-]+)"></template>',include,source)
 if re.search(r'noindex|subtle\.decrypt|type\s*=\s*["\x27]?password',source,re.I):return ''
 if path.name=='noble-character.html':
  source+=' '.join(re.findall(r'^\s*(?:core|tradContext|nature|nuance|people|practice|reflection|example|meaning):\s*"(.+?)"[,]?\s*$',source,re.M))
 p=Body()
 p.feed(source)
 return ' '.join(' '.join(p.parts).split())

docs={}
for item in json.loads(pathlib.Path('assets/search-index.json').read_text()):
 url=item['url']
 name=urllib.parse.unquote(urllib.parse.urlsplit(url).path.lstrip('/'))
 if 'kalbin-zumrut-tepeleri-arama' in name:continue
 path=pathlib.Path(name)
 if path.is_file() and path.suffix=='.html':
  body=extract(path)
  if body:docs[url]=body

import gzip
if '--check' in sys.argv:
 stored={}
 for i in range(4):
  group=json.loads(gzip.decompress(pathlib.Path(f'assets/body-{i}.json.gz').read_bytes()))
  if stored.keys() & group.keys():
   raise SystemExit('Duplicate URLs in full-text index')
  stored.update(group)
 changed=sum(docs[k]!=stored[k] for k in docs.keys()&stored.keys())
 added=len(docs.keys()-stored.keys())
 removed=len(stored.keys()-docs.keys())
 print(f'Full-text index: {len(docs)} documents; {added} missing, {removed} stale URLs, {changed} changed texts')
 if docs!=stored:
  raise SystemExit('Regenerate via python3 .github/scripts/update_index.py and commit the full-text shards')
 sys.exit(0)
groups=[{} for _ in range(4)]
for url,body in sorted(docs.items(),key=lambda pair:-len(pair[1])):
 min(groups,key=lambda g:sum(map(len,g.values())))[url]=body
for i,group in enumerate(groups):
 data=json.dumps(group,ensure_ascii=False).encode()
 pathlib.Path(f'assets/body-{i}.json.gz').write_bytes(gzip.compress(data,mtime=0))
print(len(docs),'indexed')
