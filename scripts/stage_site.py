"""Prepare a static Pages artifact with the original legacy redirects and no private files."""
import argparse
import gzip
import hashlib
import html
import re
import shutil
from pathlib import Path, PurePosixPath

ROOT=Path(__file__).resolve().parents[1]
PUBLIC_DIRS=('articles','arts','assets','atlas','civilization','docs','faith','favicon','hizmet','learning','life','projects','spirit','tech')
PUBLIC_ROOTS=('404.html','CNAME','apple-touch-icon-180x180.png','apple-touch-icon-precomposed.png','apple-touch-icon.png','favicon.ico','icon48.png','icon96.png','index.html','feed.xml','subscribe.html','nav.js','robots.txt','sitemap.xml','sw.js')
def public_files(root):
    for name in PUBLIC_ROOTS:
        p=root/name
        if not p.is_file() or p.is_symlink():raise ValueError('Missing or unsafe public file: '+name)
        yield p
    for name in PUBLIC_DIRS:
        for p in sorted((root/name).rglob('*')):
            if any(part.startswith('.') or part=='__pycache__' for part in p.relative_to(root).parts):continue
            if p.is_symlink():raise ValueError('Symlink not allowed: '+str(p))
            if p.is_file():yield p

def safe_url(value):
    if not value.startswith('/') or value.startswith('//') or any(x in value for x in ('?', '#', '\\', '\x00')) or '..' in PurePosixPath(value).parts:
        raise ValueError('Invalid redirect URL: '+value)
    return value

def redirects(root):
    tpl=(root/'_layouts/moved.html').read_text()
    result={}
    public={p.relative_to(root).as_posix() for p in public_files(root)}
    for p in sorted((root/'legacy').glob('move-*.md')):
        source=p.read_text()
        def field(name):
            found=re.search(r'^'+name+r': "([^"]+)"$',source,re.M)
            if not found:raise ValueError('Missing '+name+' in '+str(p))
            return safe_url(found[1])
        path=field('permalink').lstrip('/')
        dest=field('destination')
        if path.endswith('/'):path+='index.html'
        dest_file=dest.lstrip('/')+('index.html' if dest.endswith('/') else '')
        if dest_file not in public:raise ValueError('Missing redirect destination: '+dest)
        if path in public or path in result:raise ValueError('Redirect collision: '+path)
        result[path]=tpl.replace('{{ site.url }}','https://yasirbilgin.com').replace('{{ page.destination | escape }}',html.escape(dest,quote=True))
    return result

def fingerprint(root):
    h=hashlib.sha256()
    for p in sorted(public_files(root)):
        name=p.relative_to(root).as_posix()
        b=p.read_bytes()
        if name=='sw.js':b=re.sub(rb"const CACHE = '[^']+'",b"const CACHE = '__BUILD__'",b)
        elif name.endswith('.json.gz'):b=gzip.decompress(b)
        h.update(name.encode()+b'\0'+hashlib.sha256(b).digest())
    for name,source in redirects(root).items():
        h.update(name.encode()+b'\0'+hashlib.sha256(source.encode()).digest())
    return h.hexdigest()[:16]

def stage(root,out):
    if out.exists():raise ValueError('Output directory must not exist: '+str(out))
    out.mkdir(parents=True)
    for p in public_files(root):
        target=out/p.relative_to(root)
        target.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(p,target)
    for name,source in redirects(root).items():
        p=out/name
        if p.exists():raise ValueError('Filesystem redirect collision (use case-sensitive Linux): '+name)
        p.parent.mkdir(parents=True,exist_ok=True)
        p.write_text(source)
    (out/'.nojekyll').touch()
    print('Staged public site; redirects:',len(redirects(root)))

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--check',action='store_true')
    parser.add_argument('--output',type=Path)
    args=parser.parse_args()
    if args.check:
        print('Validated public artifact with',len(redirects(ROOT)),'redirects')
    elif args.output:
        stage(ROOT,args.output)
    else:parser.error('Use --check or --output')
