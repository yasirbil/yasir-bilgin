"""Compare published text with a reviewed Git snapshot, including deferred sections.
Advance BASE only after reviewing intentional removals. No network needed.
"""
from pathlib import Path
import html, json, re, subprocess, sys
from functools import lru_cache

BASE = 'be7cbe68cfe316d78501d7dd088a7e99250b25ab'
GUIDES = {'life/family/family-therapy.html','spirit/spiritual-therapy/spiritual-guidance.html'}
errors = []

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
    print(path,len(b),'sections;',sum(not v for v in b.values()),'heading-only')

def paths(files):
    return {p for p in files.splitlines() if p.endswith('.html') and not p.startswith(('_','.','tests/','node_modules/'))}

before=paths(git('ls-tree','-r','--name-only',BASE))
now=paths(git('ls-files','*.html'))
for path in sorted(before-now):
    errors.append('Removed page: '+path)
for path in sorted(before & now):
    compare(path,expand(read(path,True),True),expand(read(path,False),False))
print('Integrity baseline:',len(before),'pages;',len(errors),'regressions')
if errors:
    print(*errors,sep='\n')
    sys.exit(1)
