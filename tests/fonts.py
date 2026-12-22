"""Ensure vendored fonts are unmodified and fully referenced by local CSS."""
import hashlib, json, re
from pathlib import Path

root=Path('assets/fonts')
manifest=json.loads((root/'manifest.json').read_text(encoding='utf8'))
items={row['name']:row for row in manifest['files']}
assert items and len(items)==len(manifest['files']), 'Duplicate or missing manifest entry'
used=set()
for path in ('assets/fonts.css','assets/nav-fonts.css'):
    source=Path(path).read_text(encoding='utf8')
    assert re.findall(r'font-display:\s*(\w+)\s*;',source)==['swap']*source.count('@font-face'),path
    assert not re.search(r'url\(\s*[\x27"]?https?://',source,re.I),path
    used.update(re.findall(r"url\('/assets/fonts/([^']+\.woff2)'\)",source))
assert used==set(items), (used-set(items),set(items)-used)
for name,row in items.items():
    data=(root/name).read_bytes()
    assert data[:4]==b'wOF2' and len(data)==row['size'],name
    assert int.from_bytes(data[8:12],'big')==len(data),name
    sha=hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()
    assert sha==row['upstreamBlob'],name
for name in ('source-serif-4','playfair-display','cinzel','lato','lora'):
    assert 'SIL Open Font License' in (root/f'LICENSE-{name}.txt').read_text(encoding='utf8'),name
    assert any(n.startswith(name+'-latin-ext-') for n in items),name
assert "fontSheet.href='/assets/nav-fonts.css'" in Path('nav.js').read_text(encoding='utf8')
print('Verified',len(items),'unmodified local WOFF2 fonts,',sum(x['size'] for x in items.values()),'bytes')
