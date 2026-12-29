#!/usr/bin/env python3
"""Deterministic discovery proposals; only explicitly approved mappings are published."""
import argparse
from article_discovery import derive, normalize_question
from html import escape, unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import unicodedata
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
STOP = set("a an the and or of on in to for with from by is are was were what how why when which who can do does did it as this that their through our your at into about more across each ten they them one two first many most those these such only new same other".split())
ALIASES = {
    'renewal': 'reform reforms reformation modernity modernization modernize modernisation enlightenment awakening transformation change continuity renewal',
    'identity': 'identity tradition traditions heritage culture cultures civilization civilizations cultural',
    'education': 'education educational learning school schools curriculum intellectual translation knowledge',
    'governance': 'power constitutional constitution governance law laws authority state political parliament democracy',
    'history': 'history historical past chronology timeline centuries century',
    'spirituality': 'faith religion religious spiritual spirituality worship prayer',
    'technology': 'technology tech engineering systems software infrastructure computing',
}

def tokens(value):
    plain = unicodedata.normalize('NFKD', unescape(str(value)).casefold())
    return {w for w in re.findall(r'[^\W\d_]+', ''.join(c for c in plain if not unicodedata.combining(c))) if len(w)>=3 and w not in STOP}

def features(value):
    words = tokens(value)
    return words | {'@'+name for name,terms in ALIASES.items() if words & set(terms.split())}

def load_array(reader,name):
    found=re.search(r'\bconst\s+'+name+r'\s*=\s*(\[.*?\]);',reader,re.S)
    if not found: raise ValueError('Missing '+name)
    return json.loads(found[1])

class Questions(HTMLParser):
    def __init__(self,source):
        super().__init__(); self.rows=[]; self.current=None; self.feed(source)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='a' and 'inquiry' in a.get('class','').split():
            self.current=[a.get('href',''),[]]
    def handle_data(self,data):
        if self.current: self.current[1].append(data)
    def handle_endtag(self,tag):
        if tag=='a' and self.current:
            path,parts=self.current
            self.rows.append((path,''.join(parts).replace('→','').strip()))
            self.current=None

def load(root=ROOT):
    pages={urlsplit(p['url']).path:p for p in json.loads((root/'assets/search-index.json').read_text())}
    reader=(root/'assets/reader.js').read_text()
    homepage=(root/'index.html').read_text()
    return pages,load_array(reader,'paths'),load_array(reader,'topicCatalog'),Questions(replace_slot(homepage,'questions','')).rows,json.loads((root/'scripts/knowledge-editorial.json').read_text())

def validate(pages,paths,concepts,questions,editorial):
    if editorial.get('schema')!=1 or not isinstance(editorial.get('approved'),dict):
        raise ValueError('Invalid editorial schema')
    baseline=editorial['baseline']
    if len(set(baseline))!=len(baseline): raise ValueError('Duplicate baseline article')
    names={p['name'] for p in paths}; topics={row[0] for row in concepts}
    existing_questions={normalize_question(q) for _,q in questions}
    seen=set()
    for path,item in editorial['approved'].items():
        if path not in pages: raise ValueError('Missing approved article: '+path)
        if not isinstance(item['question'],str) or not item['question'].strip().endswith('?'): raise ValueError('Invalid question: '+path)
        q=normalize_question(item['question'])
        if q in existing_questions or q in seen: raise ValueError('Duplicate question: '+item['question'])
        seen.add(q)
        if len(item['paths'])!=len(set(item['paths'])) or not set(item['paths'])<=names: raise ValueError('Unknown/duplicate reading path: '+path)
        if not isinstance(item['concepts'],dict) or not set(item['concepts'])<=topics or any(not isinstance(v,str) or not v.strip() for v in item['concepts'].values()): raise ValueError('Invalid concepts: '+path)
        links=item['related']
        if len(set(links))!=len(links) or path in links or not set(links)<=pages.keys(): raise ValueError('Invalid related article: '+path)
        if not item.get('note','').strip(): raise ValueError('Editorial rationale required: '+path)

def text(page):
    return ' '.join([page.get('title',''),page.get('desc',''),page.get('section',''),page.get('subsec',''),*page.get('tags',[])])

def suggest(path,pages,paths,concepts,questions):
    source=features(text(pages[path]))
    def rank(items,limit):
        rows=[]
        for label,value,targets in items:
            shared=source & features(value)
            # Explicit topic families are weighted above incidental word overlap.
            score=sum(3 if word.startswith('@') else 1 for word in shared)
            if score: rows.append({'label':label,'score':score,'evidence':sorted(('theme: '+w[1:] if w.startswith('@') else w) for w in shared),'targets':targets})
        return sorted(rows,key=lambda row:(-row['score'],row['label'].casefold(),row['targets']))[:limit]
    def linked_text(targets):
        return ' '.join(text(pages[t]) for t in targets if t in pages)
    return {
        'article':path,'title':pages[path]['title'],
        'status':'needs editorial review',
        'questions':rank([(q,q+' '+linked_text([p]),[p]) for p,q in questions if p!=path],3),
        'reading_paths':rank([(r['name'],r['name']+' '+linked_text(r['links']),r['links']) for r in paths],3),
        'concepts':rank([(name,name+' '+q+' '+' '.join(lens for _,lens in links),[p for p,_ in links]) for name,q,*links in concepts],5),
        'related_articles':rank([(p['title'],text(p),[key]) for key,p in pages.items() if key!=path],5),
    }

def replace_slot(source,name,content,comment='html'):
    start,end=(f'<!-- KNOWLEDGE:{name}:START -->',f'<!-- KNOWLEDGE:{name}:END -->') if comment=='html' else (f'/* KNOWLEDGE:{name}:START */',f'/* KNOWLEDGE:{name}:END */')
    if source.count(start)!=1 or source.count(end)!=1: raise ValueError('Missing/duplicate generated slot '+name)
    return source[:source.index(start)+len(start)]+'\n'+content+'\n'+source[source.index(end):]

def render_home(home,pages,approved):
    def link(path,label,attrs=''):
        return f'<a{attrs} href="{escape(path,quote=True)}">{escape(unescape(label))}</a>'
    inquiries=[]
    for path,item in sorted(approved.items()):
        inquiries.append(link(path,item['question'],' class="inquiry"').replace('</a>','<span aria-hidden="true">→</span></a>'))
    home=replace_slot(home,'questions','\n'.join(inquiries))
    total=len(Questions(home).rows)
    home=re.sub(r'Explore \d+ more questions',f'Explore {max(0,total-3)} more questions',home,count=1)
    start=home.index('<div id="weekly"')
    end=home.index('</section>',start)
    cards=home[start:end]
    def route(match):
        name=unescape(match.group(1))
        num=match.group(2)
        chunk=match.group(0)
        core=replace_slot(chunk,'route-'+num,'')
        links={unescape(p) for p in re.findall(r'href="([^"]+)"',core)}
        additions=['<li>'+link(path,pages[path]['title'])+'</li>' for path,item in sorted(approved.items()) if name in item['paths'] and path not in links]
        return replace_slot(chunk,'route-'+num,'\n'.join(additions))
    cards,count=re.subn(r'<h3>(.*?)</h3>.*?<!-- KNOWLEDGE:route-(\d+):START -->.*?<!-- KNOWLEDGE:route-\2:END -->',route,cards,flags=re.S)
    if count!=len(re.findall(r'<!-- KNOWLEDGE:route-\d+:START -->',cards)):raise ValueError('Invalid route generation slots')
    return home[:start]+cards+home[end:]

def render_reader(reader,approved,questions):
    reader=replace_slot(reader,'approved','  const approvedIntegrations = '+json.dumps(approved,ensure_ascii=False,sort_keys=True,indent=2)+';',comment='js')
    # Surface the already-published legacy questions without inventing metadata.
    by_article={}
    for path,question in [*questions,*((p,i['question']) for p,i in sorted(approved.items()))]:
        if question not in by_article.setdefault(path,[]):
            by_article[path].append(question)
    return replace_slot(reader,'questions','  const articleQuestions = '+json.dumps(by_article,ensure_ascii=False,sort_keys=True,indent=2)+';',comment='js')

def main():
    parser=argparse.ArgumentParser()
    mode=parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--build',action='store_true');mode.add_argument('--check',action='store_true');mode.add_argument('--suggest',metavar='ARTICLE_PATH')
    args=parser.parse_args()
    pages,paths,concepts,questions,editorial=load()
    derived=derive(ROOT,pages,editorial)
    validate(pages,paths,concepts,questions,derived)
    if args.check and derived!=editorial:
        raise SystemExit('Regenerate scripts/knowledge-editorial.json from article metadata')
    editorial=derived
    approved=editorial['approved']
    for article,item in sorted(approved.items()):
        questions.append((article,item['question']))
        for route in paths:
            if route['name'] in item['paths'] and article not in route['links']:route['links'].append(article)
        for topic in concepts:
            if topic[0] in item['concepts'] and article not in {p for p,_ in topic[2:]}:topic.append([article,item['concepts'][topic[0]]])
    if args.suggest:
        key='/'+args.suggest.lstrip('/')
        if key not in pages:parser.error('Article not found in generated catalog')
        print(json.dumps(suggest(key,pages,paths,concepts,questions),ensure_ascii=False,indent=2));return
    targets={ROOT/'scripts/knowledge-editorial.json':json.dumps(editorial,ensure_ascii=False,indent=2)+'\n',ROOT/'index.html':render_home((ROOT/'index.html').read_text(),pages,approved),ROOT/'assets/reader.js':render_reader((ROOT/'assets/reader.js').read_text(),approved,questions)}
    pending=sorted(pages.keys()-set(editorial['baseline'])-approved.keys())
    if args.check:
        stale=[str(p.relative_to(ROOT)) for p,value in targets.items() if p.read_text()!=value]
        if stale: raise SystemExit('Regenerate approved knowledge integration: '+', '.join(stale))
    else:
        for p,value in targets.items():p.write_text(value)
        report={'pending':[suggest(p,pages,paths,concepts,questions) for p in pending],'approved':sorted(approved),'method':'metadata and controlled vocabulary; suggestions are not approvals'}
        (ROOT/'_docs').mkdir(exist_ok=True)
        (ROOT/'_docs/knowledge-integration-review.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(f'Knowledge integration: {len(approved)} approved; {len(pending)} new articles pending review')

if __name__=='__main__':main()

