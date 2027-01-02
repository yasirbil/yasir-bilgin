"""Generate an RSS 2.0 feed from the same article catalog used by the website."""
from datetime import date, datetime, time, timezone
from email.utils import format_datetime
from html import unescape
import argparse
import json
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://yasirbilgin.com'
ATOM = 'http://www.w3.org/2005/Atom'
ET.register_namespace('atom', ATOM)

def render(entries):
    rss = ET.Element('rss', version='2.0')
    channel = ET.SubElement(rss, 'channel')
    def add(parent, tag, value):
        ET.SubElement(parent, tag).text = value
    add(channel, 'title', 'Yasir Bilgin — New Articles')
    add(channel, 'link', BASE + '/')
    add(channel, 'description', 'New essays and interactive guides on faith, human nature, civilization and technology.')
    ET.SubElement(channel, '{'+ATOM+'}link', href=BASE+'/feed.xml', rel='self', type='application/rss+xml')
    # Use original publication dates, never modification dates or build times.
    # A permanent canonical URL as GUID means article edits are not new entries.
    dated = sorted((item for item in entries if item.get('date')), key=lambda item:(item['date'],item['url']), reverse=True)
    seen = set()
    for item in dated:
        url = item['url']
        if not url.startswith(BASE+'/') or url in seen:
            raise ValueError('Invalid or duplicate RSS URL: '+url)
        seen.add(url)
        published = datetime.combine(date.fromisoformat(item['date']),time.min,timezone.utc)
        node = ET.SubElement(channel, 'item')
        add(node, 'title', unescape(item['title']))
        add(node, 'link', url)
        ET.SubElement(node,'guid',isPermaLink='true').text = url
        add(node,'description',unescape(item.get('desc','')))
        add(node,'category',item['section'])
        add(node,'pubDate',format_datetime(published,usegmt=True))
    ET.indent(rss, space='  ')
    return ET.tostring(rss,encoding='unicode',xml_declaration=True)+'\n'

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    feed=ROOT/'feed.xml'
    content=render(json.loads((ROOT/'assets/search-index.json').read_text()))
    if args.check:
        if not feed.is_file() or feed.read_text()!=content:
            raise SystemExit('RSS feed is stale; regenerate scripts/build-feed.py')
    elif not feed.is_file() or feed.read_text()!=content:
        feed.write_text(content,encoding='utf-8')
    print('RSS feed:',len(ET.fromstring(content).findall('./channel/item')),'published articles')

if __name__=='__main__':
    main()
