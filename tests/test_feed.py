"""Feed identity, dates, escaping and deterministic regeneration."""
import importlib.util
from pathlib import Path
import unittest
import xml.etree.ElementTree as ET

spec=importlib.util.spec_from_file_location('build_feed',Path(__file__).resolve().parents[1]/'scripts/build-feed.py')
feed=importlib.util.module_from_spec(spec);spec.loader.exec_module(feed)

class FeedTests(unittest.TestCase):
    def test_feed(self):
        old={'url':feed.BASE+'/faith/old.html','title':'Faith &amp; Reason','desc':'A & B < C','section':'Faith','date':'2026-12-01'}
        new={'url':feed.BASE+'/tech/new.html','title':'New','desc':'New article','section':'Tech','date':'2026-12-28'}
        missing={**old,'url':feed.BASE+'/faith/missing.html','date':''}
        source=feed.render([old,new,missing])
        rows=ET.fromstring(source).findall('./channel/item')
        self.assertEqual([r.findtext('guid') for r in rows],[new['url'],old['url']])
        self.assertEqual(rows[1].findtext('title'),'Faith & Reason')
        self.assertEqual(rows[1].findtext('description'),'A & B < C')
        self.assertEqual(source,feed.render([missing,new,old]))
        changed=ET.fromstring(feed.render([{**old,'title':'Revised','modified':'2026-12-29'},new])).findall('./channel/item')
        self.assertEqual([(r.findtext('guid'),r.findtext('pubDate')) for r in rows],[(r.findtext('guid'),r.findtext('pubDate')) for r in changed])
        with self.assertRaises(ValueError):feed.render([old,old])

if __name__=='__main__':unittest.main()
