import json
import tempfile
import unittest
from datetime import date
from pathlib import Path
from content_health import audit, local_url, write_reports

class ContentHealthTests(unittest.TestCase):
    def test_urls(self):
        self.assertEqual(local_url("../b.html?q=1#part", "tech/sub/a.html"), ("tech/b.html", "part"))
        self.assertEqual(local_url("/arts/"), ("arts/index.html", ""))
        self.assertEqual(local_url("#a%20b", "arts/index.html"), ("arts/index.html", "a b"))
        self.assertIsNone(local_url("https://other.example/a"))
        self.assertIsNone(local_url("mailto:person@example.com"))

    def test_inventory_and_report(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            def put(path, content):
                f = root/path
                f.parent.mkdir(parents=True, exist_ok=True)
                f.write_text(content, encoding="utf-8")
            def page(path, body, title="Title", desc="A useful description of the topic that is long enough to work."):
                return f'<html lang="en"><head><title>{title}</title><meta name="viewport" content="width=device-width"><meta name="description" content="{desc}"><meta property="og:image" content="/cover.png"><meta property="og:description" content="{desc}"><link rel="canonical" href="https://yasirbilgin.com/{path}"></head><main>{body}</main></html>'
            a, b, c = "tech/a.html", "tech/b.html", "tech/c.html"
            put("index.html", '<a href="/tech/">Tech</a>')
            put("tech/index.html", '<a href="a.html">Go</a>')
            put(a, page(a, '<a href="/old-b#part">B</a><a href="missing.html">Broken</a><a href="#dynamic">Maybe dynamic</a><img src="x.png">', "A"))
            put(b, page(b, '<template id="pack" data-pack="/assets/parts/pack.json"></template>', "B", "The second page is an independent topic, with its own description."))
            put("assets/parts/pack.json", json.dumps({"pack": '<h2 id="part">Part</h2><a href="/tech/a.html">A</a>'}))
            put(c, page(c, "<p>Not indexed and no links.</p>", "C", "Another independent topic not connected to the navigation index."))
            put("legacy/move-b.md", 'permalink: "/old-b"\ndestination: "/tech/b.html"\n')
            put("assets/search-index.json", json.dumps([{"url": "https://yasirbilgin.com/"+p, "title": p, "date":"2024-01-01"} for p in (a,b,"tech/missing.html")]))
            put("sitemap.xml", '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>https://yasirbilgin.com/{p}</loc></url>' for p in (a,b))+'</urlset>')
            put("browser.json", json.dumps([{"path": a, "width":390, "issues":{"overflow":[2]}},{"path":b,"width":390,"issues":{}}]))
            rows = {r["path"]:r for r in audit(root, date(2026,12,21), root/"browser.json")}
            self.assertEqual(rows[a]["broken_links"], ["missing.html"])
            self.assertEqual(rows[a]["unresolved_fragments"], ["#dynamic"])
            self.assertTrue(rows[b]["reachable_static"])
            self.assertEqual(rows[b]["inbound_articles"], 1)
            self.assertEqual(rows[a]["static_score"], 90)
            self.assertEqual(rows[b]["static_score"], 100)
            self.assertEqual(rows[c]["static_score"], 69)
            self.assertEqual(rows["tech/missing.html"]["static_score"], 0)
            self.assertIn("freshness_review", rows[a]["findings"])
            self.assertEqual(rows[a]["mobile_findings"], ["overflow"])
            self.assertEqual(rows[b]["mobile_findings"], [])
            self.assertIsNone(rows[c]["mobile_findings"])
            write_reports(list(rows.values()), root/"out", date(2026,12,21))
            self.assertTrue((root/"out/articles.csv").is_file())
            self.assertEqual(json.loads((root/"out/report.json").read_text())["summary"]["articles"], 4)

if __name__ == "__main__":
    unittest.main()
