"""Read declarative discovery metadata from article heads; no execution or AI calls."""
import json
import re
import unicodedata
from html.parser import HTMLParser
from urllib.parse import unquote

FIELDS = {'question', 'paths', 'concepts', 'related', 'note'}

class Discovery(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.in_head = False
        self.active = False
        self.blocks = []
        self.feed(source)
        if self.active:
            raise ValueError('Unclosed yb-discovery script')

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'head':
            self.in_head = True
        if a.get('id') == 'yb-discovery':
            if not self.in_head or tag != 'script' or a.get('type') != 'application/json':
                raise ValueError('yb-discovery must be an application/json script in head')
            self.blocks.append('')
            self.active = True

    def handle_data(self, data):
        if self.active:
            self.blocks[-1] += data

    def handle_endtag(self, tag):
        if tag == 'head':
            self.in_head = False
        if self.active and tag == 'script':
            self.active = False

def unique_pairs(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError('Duplicate JSON key: '+key)
        obj[key] = value
    return obj

def normalize_question(value):
    return ' '.join(unicodedata.normalize('NFKC', value).casefold().split()).rstrip(' ?')

def plain(value, kind, maximum):
    if not isinstance(value,str) or not value.strip() or len(value)>maximum or re.search(r'[<>\x00-\x1f]',value):
        raise ValueError('Invalid '+kind)
    return ' '.join(value.split())

def parse(source):
    blocks=Discovery(source).blocks
    if not blocks:
        return None
    if len(blocks)!=1:
        raise ValueError('Exactly one yb-discovery block is allowed')
    data=json.loads(blocks[0],object_pairs_hook=unique_pairs)
    if not isinstance(data,dict) or set(data)!=FIELDS|{'schema'} or type(data['schema']) is not int or data['schema']!=1:
        raise ValueError('Expected schema 1 and question, paths, concepts, related, note')
    if not isinstance(data['paths'],list) or not isinstance(data['related'],list) or not isinstance(data['concepts'],dict):
        raise ValueError('paths/related must be arrays; concepts must be an object')
    if len(data['paths'])>3 or len(data['concepts'])>8 or len(data['related'])>8:
        raise ValueError('Too many discovery links; maximum 3 paths, 8 concepts, 8 related')
    data['question']=plain(data['question'],'question',240)
    data['note']=plain(data['note'],'editorial note',600)
    data['paths']=[plain(p,'path name',120) for p in data['paths']]
    concepts={plain(k,'concept name',100):plain(v,'concept lens',180) for k,v in data['concepts'].items()}
    if len(concepts)!=len(data['concepts']):raise ValueError('Duplicate normalized concept name')
    data['concepts']=concepts
    data['related']=[plain(p,'related article URL',500) for p in data['related']]
    data.pop('schema')
    return data

def derive(root, pages, editorial):
    """Every non-baseline article must have metadata. Existing linked articles cannot silently lose it."""
    baseline=set(editorial['baseline'])
    prior=set(editorial['approved'])
    approved={}
    for path in sorted(pages):
        file=root/unquote(path.lstrip('/'))
        try:
            value=parse(file.read_text(encoding='utf-8'))
            if value is None:
                if path not in baseline or path in prior:
                    raise ValueError('Missing yb-discovery block; copy the current Site Builder template')
            else:
                approved[path]=value
        except (ValueError, OSError) as e:
            raise ValueError(path+': '+str(e)) from e
    missing=prior-set(pages)
    if missing:
        raise ValueError('Previously approved article removed: '+', '.join(sorted(missing)))
    return {'schema':1,'baseline':editorial['baseline'],'approved':approved}
