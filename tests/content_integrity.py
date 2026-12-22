"""Compare published text with a reviewed Git snapshot, including deferred sections.
Advance BASE only after reviewing intentional removals. No network needed.
"""
from pathlib import Path
import html, json, re, subprocess, sys
from functools import lru_cache

BASE = 'be7cbe68cfe316d78501d7dd088a7e99250b25ab'
GUIDES = {'life/family/family-therapy.html','spirit/spiritual-therapy/spiritual-guidance.html'}
errors = []
reviewed_leaves = json.loads(Path('tests/guide_heading_review.json').read_text(encoding='utf8'))

family='life/family/family-therapy.html'
marker=re.search(r'const reviewedMissing = new Set\((\[.*?\])\);',Path(family).read_text(encoding='utf8'),re.S)
if not marker or set(json.loads(marker[1]))!=set(reviewed_leaves[family]):
    errors.append('Family Therapy source-review indicators differ from reviewed heading list')

def git(*args):
    return subprocess.check_output(['git',*args]).decode()

@lru_cache(maxsize=40)
def read(path,old):
    return git('show',BASE+':'+path) if old else Path(path).read_text(encoding='utf8')

def expand(source,old):
    def part(m):
        key,path=m.groups()
        if '..' in Path(path).parts or not path.startswith('assets/parts/'):
            raise ValueError(path)
        return json.loads(read(path,old))[key]
    return re.sub(r'<template id="([^"]+)" data-pack="/([^"]+)"></template>',part,source)

def plain(s):
    return ' '.join(html.unescape(re.sub(r'<[^>]*>', ' ',s)).split())

def size(s):
    s=re.sub(r'<(script|style|head)\b[^>]*>.*?</\1>', '',s,flags=re.I|re.S)
    return len(plain(s))

def sections(s):
    matches=re.findall(r'class="section level-\d" id="([^"]+)"[^>]*>.*?class="sec-body"[^>]*>(.*?)</div>\s*</div>',s,re.S)
    return {key:plain(body) for key,body in matches}

def compare(path,old,new):
    before,after=size(old),size(new)
    if before and after<before*.90:
        errors.append(f'{path}: text length {before} -> {after}')
    if path not in GUIDES:
        return
    a,b=sections(old),sections(new)
    if not a or len(b)!=new.count('class="sec-body"'):
        errors.append(f'{path}: missing or duplicate section identifiers')
    for key,value in a.items():
        if key not in b or len(b[key])<len(value)*.90:
            errors.append(f'{path}#{key}: section missing or shortened')
    for key in b.keys()-a.keys():
        if not b[key]:
            errors.append(f'{path}#{key}: new empty section')
    outline=re.findall(r'class="section level-(\d+)" id="([^"]+)"',new)
    structural,unfilled=[],[]
    for i,(level,key) in enumerate(outline):
        if b.get(key):
            continue
        next_level,next_key=outline[i+1] if i+1<len(outline) else ('0','')
        # A new part is never a child of the previous part's last heading.
        if int(next_level)>int(level) and next_key.split('-')[0]==key.split('-')[0]:
            structural.append(key)
        else:
            unfilled.append(key)
            if key not in reviewed_leaves.get(path,{}):
                errors.append(f'{path}#{key}: unreviewed empty leaf')
    print(path,len(b),'sections;',len(structural),'structural headings;',len(unfilled),'unfilled leaves')

def paths(files):
    return {p for p in files.splitlines() if p.endswith('.html') and not p.startswith(('_','.','tests/','node_modules/'))}

before=paths(git('ls-tree','-r','--name-only',BASE))
now=paths(git('ls-files','*.html'))
for path in sorted(before-now):
    errors.append('Removed page: '+path)
for path in sorted(before & now):
    compare(path,expand(read(path,True),True),expand(read(path,False),False))
# Curated static article links are deliberate editorial choices, not an automatic link farm.
editorial=json.loads(Path('tests/editorial_links.json').read_text(encoding='utf8'))
covered=set()
for entry in editorial['sources']:
    source=entry['source']
    raw=read(source,False)
    matches=list(re.finditer(r'<div class="yb-reading-links" data-editorial-links="true"[^>]*>(.*?)</div>',raw,re.S))
    if len(matches)!=1:
        errors.append(f'{source}: missing or duplicate editorial link block')
        continue
    block=matches[0]
    if not raw.find('<main id="main-content"') < block.start() < raw.rfind('</main>'):
        errors.append(f'{source}: editorial links outside main')
    actual=[html.unescape(x).lstrip('/') for x in re.findall(r'href="(/[^"]+)"',block[1])]
    if actual!=entry['targets'] or len(actual)!=len(set(actual)):
        errors.append(f'{source}: editorial link targets differ from reviewed map')
    for target in actual:
        if target==source or target not in now:
            errors.append(f'{source}: invalid editorial target {target}')
        else:
            covered.add(target)
if set(editorial['baseline_no_inbound'])-covered:
    errors.append('Editorial link coverage regressed')
print('Editorial static links:',len(editorial['sources']),'source pages;',len(covered),'distinct targets')
print('Integrity baseline:',len(before),'pages;',len(errors),'regressions')
if errors:
    print(*errors,sep='\n')
    sys.exit(1)
