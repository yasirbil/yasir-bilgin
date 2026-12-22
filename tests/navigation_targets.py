"""Checks generated links against the checked-out site, not the live website."""
import json, re
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT=Path.cwd().resolve()
ORIGIN='https://yasirbilgin.com'
CATALOG=json.loads((ROOT/'assets/search-index.json').read_text(encoding='utf8'))
ARTICLES={unquote(urlsplit(item['url']).path) for item in CATALOG}
reader=(ROOT/'assets/reader.js').read_text(encoding='utf8')
topics=json.loads(re.search(r'const topicCatalog = (\[.*?\]);',reader,re.S)[1])
CONCEPTS={'concept-'+item[0].lower() for item in topics}
HOME_IDS=set(re.findall(r'\bid=["\']([^"\']+)["\']',(ROOT/'index.html').read_text(encoding='utf8')))

def check_link(href):
    """Return an error for broken local links, or None. External links are out of scope."""
    url=urlsplit(href)
    if url.scheme not in ('http','https') or url.hostname!='yasirbilgin.com':
        return None
    path=(ROOT/unquote(url.path).lstrip('/')).resolve()
    if path.is_dir():
        path=path/'index.html'
    if not path.is_relative_to(ROOT) or not path.is_file():
        return 'missing page'
    fragment=unquote(url.fragment)
    if fragment and path==ROOT/'index.html' and fragment not in HOME_IDS|CONCEPTS:
        return 'missing home anchor'
    return None

def assert_links(hrefs):
    bad=[(href,reason) for href in hrefs if (reason:=check_link(href))]
    assert not bad,bad
