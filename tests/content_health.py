#!/usr/bin/env python3
"""Repository-only content inventory and editorial triage. No network requests.

Static score evaluates technical readiness, not quality of thought or measured UX.
Browser findings are attached separately when the existing audit report is supplied.
"""
import argparse
import csv
import json
import posixpath
import re
from collections import Counter, defaultdict, deque
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ORIGIN = "https://yasirbilgin.com"
SECTIONS = {"arts", "atlas", "civilization", "faith", "hizmet", "learning", "life", "spirit", "tech"}
PARTIALS = {"faith/quran-and-hadith/tafseer-template.html", "faith/quran-and-hadith/surah-content.html"}
WEIGHTS = {"metadata": 30, "discoverability": 25, "links": 25, "markup": 20}


class Page(HTMLParser):
    def __init__(self, source, root):
        super().__init__(convert_charrefs=True)
        self.title = []
        self.in_title = False
        self.meta = {}
        self.canonical = ""
        self.lang = ""
        self.main = False
        self.ids = set()
        self.links = []
        self.images_missing_alt = 0
        self.dates = []
        self.packs = []
        self.feed(source)
        # Guide content is deferred into local JSON packs; inspect its HTML too.
        for key, pack in list(self.packs):
            try:
                path = root / pack.lstrip("/")
                if not path.resolve().is_relative_to((root / "assets/parts").resolve()):
                    continue
                block = json.loads(path.read_text(encoding="utf-8"))[key]
                if isinstance(block, str):
                    self.feed(block)
            except (OSError, ValueError, KeyError, TypeError):
                pass
        for raw in re.findall(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script\s*>', source, re.I | re.S):
            try:
                data = json.loads(raw)
            except ValueError:
                continue
            stack = [data]
            while stack:
                item = stack.pop()
                if isinstance(item, list):
                    stack.extend(item)
                elif isinstance(item, dict):
                    for key in ("dateModified", "datePublished"):
                        if isinstance(item.get(key), str):
                            self.dates.append(item[key])
                    stack.extend(v for v in item.values() if isinstance(v, (dict, list)))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "html":
            self.lang = a.get("lang") or ""
        if tag == "main" or a.get("role") == "main":
            self.main = True
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("name"):
            self.ids.add(a["name"])
        if tag == "meta":
            k = a.get("name") or a.get("property")
            if k:
                self.meta[k.lower()] = a.get("content") or ""
        if tag == "link" and "canonical" in (a.get("rel") or "").lower().split():
            self.canonical = a.get("href") or ""
        if tag in {"a", "area"} and a.get("href"):
            self.links.append(a["href"])
        if tag == "img" and "alt" not in a:
            self.images_missing_alt += 1
        if tag == "template" and a.get("id") and a.get("data-pack"):
            self.packs.append((a["id"], a["data-pack"]))

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title.append(data)


def local_url(url, source=""):
    """Return a decoded site path and fragment, or None for non-web/external links."""
    try:
        base = ORIGIN + "/" + source
        if source.endswith("/index.html") or source == "index.html":
            base = base.removesuffix("index.html")
        u = urlsplit(urljoin(base, url.strip()))
        if u.scheme not in {"http", "https"} or u.hostname != "yasirbilgin.com":
            return None
        raw = unquote(u.path)
        path = posixpath.normpath("/" + raw.lstrip("/")).lstrip("/")
        if raw.endswith("/") or not path:
            path = (path + "/" if path else "") + "index.html"
        return path, unquote(u.fragment)
    except (ValueError, AttributeError):
        return None


def known_date(values, today):
    found = []
    for value in values:
        try:
            d = date.fromisoformat(value[:10])
            if d <= today:
                found.append(d)
        except (ValueError, TypeError):
            pass
    return max(found) if found else None


def audit(root, today, browser_report=None):
    catalog = json.loads((root / "assets/search-index.json").read_text(encoding="utf-8"))
    indexed = {local_url(item["url"])[0]: item for item in catalog if local_url(item["url"])}
    sitemap = {}
    for entry in ElementTree.parse(root / "sitemap.xml").iterfind(".//{*}url"):
        loc = local_url(entry.findtext("{*}loc") or "")
        if loc:
            sitemap[loc[0]] = entry.findtext("{*}lastmod") or ""
    inventory = set(indexed)
    for section in SECTIONS:
        inventory.update(p.relative_to(root).as_posix() for p in (root / section).rglob("*.html")
                         if p.name != "index.html" and p.relative_to(root).as_posix() not in PARTIALS)
    # Include navigation hubs and every canonical HTML page on the sitemap.
    paths = inventory | set(sitemap) | {"index.html", "articles/index.html"}
    paths.update(f"{section}/index.html" for section in SECTIONS)
    pages = {}
    for path in sorted(paths):
        f = root / path
        if path.endswith(".html") and f.is_file():
            pages[path] = Page(f.read_text(encoding="utf-8", errors="replace"), root)

    aliases = {}
    for file in (root / "legacy").glob("move-*.md"):
        fields = {}
        for key, value in re.findall(r'^(permalink|destination):\s*(".*")$', file.read_text(), re.M):
            try:
                fields[key] = json.loads(value)
            except ValueError:
                pass
        if "permalink" in fields and "destination" in fields:
            a, b = local_url(fields["permalink"]), local_url(fields["destination"])
            if a and b:
                aliases[a[0]] = b[0]

    def target(path):
        path = aliases.get(path, path)
        return path + "/index.html" if (root / path).is_dir() else path

    edges, incoming, broken, anchors = defaultdict(set), defaultdict(set), defaultdict(set), defaultdict(set)
    for source, page in pages.items():
        for href in page.links:
            link = local_url(href, source)
            if not link:
                continue
            dest, fragment = link
            dest = target(dest)
            if not (root / dest).is_file():
                broken[source].add(href)
                continue
            if dest in pages and dest != source:
                edges[source].add(dest)
                incoming[dest].add(source)
            # JS can create anchors at runtime, so missing static anchors are review-only.
            if fragment and dest in pages and fragment not in pages[dest].ids and not fragment.startswith(":~:text="):
                anchors[source].add(href)

    reached = {"index.html"} if "index.html" in pages else set()
    queue = deque(reached)
    while queue:
        for dest in edges[queue.popleft()] - reached:
            reached.add(dest)
            queue.append(dest)

    observed = defaultdict(dict)
    if browser_report is not None:
        for record in json.loads(browser_report.read_text(encoding="utf-8")):
            observed[record["path"]][str(record["width"])] = sorted(record.get("issues", {}))
    normalized_titles = Counter(" ".join("".join(pages[p].title).lower().split()) for p in inventory if p in pages)
    normalized_descriptions = Counter(" ".join(pages[p].meta.get("description", "").lower().split()) for p in inventory if p in pages)
    rows = []
    for path in sorted(inventory):
        item, page = indexed.get(path, {}), pages.get(path)
        warnings, deductions = [], Counter()
        def note(code, category=None, points=0):
            warnings.append(code)
            if category:
                deductions[category] += points
        if not page:
            note("missing_source")
        else:
            title = " ".join("".join(page.title).split())
            desc = page.meta.get("description", "").strip()
            if not title: note("missing_title", "metadata", 5)
            elif normalized_titles[title.lower()] > 1: note("duplicate_title", "metadata", 4)
            if not desc: note("missing_description", "metadata", 8)
            elif normalized_descriptions[" ".join(desc.lower().split())] > 1: note("duplicate_description", "metadata", 4)
            elif len(desc) < 50 or len(desc) > 180: note("description_length_review")
            if local_url(page.canonical) != (path, "") or not page.canonical.startswith(ORIGIN + "/"):
                note("canonical_mismatch", "metadata", 7)
            if not page.meta.get("og:image") or not page.meta.get("og:description"): note("incomplete_social_metadata", "metadata", 4)
            if path not in sitemap: note("not_in_sitemap", "metadata", 6)
            if path not in indexed: note("not_in_search_index", "discoverability", 5)
            if path not in reached: note("not_reachable_from_home_static", "discoverability", 20)
            if not (incoming[path] & inventory): note("no_static_article_inbound_review")
            if broken[path]: note("broken_internal_links", "links", min(25, 5 * len(broken[path])))
            if anchors[path]: note("unresolved_static_fragments_review")
            if not page.lang: note("missing_language", "markup", 4)
            if not page.meta.get("viewport"): note("missing_viewport", "markup", 6)
            if not page.main: note("missing_main_landmark", "markup", 5)
            if page.images_missing_alt: note("images_without_alt", "markup", 5)
        last = known_date((page.dates if page else []) + [sitemap.get(path, ""), item.get("date", "")], today)
        age = (today - last).days if last else None
        threshold = 365 if path.startswith("tech/") else 730
        if age is None: note("no_declared_content_date_review")
        elif age > threshold: note("freshness_review")
        score = 0 if not page else 100 - sum(min(WEIGHTS[k], v) for k, v in deductions.items())
        checks = observed.get(path, {})
        mobile = checks.get("390")
        desktop = checks.get("1440")
        if mobile: note("mobile_browser_findings")
        if desktop: note("desktop_browser_findings")
        rows.append(dict(path=path, title=item.get("title") or (" ".join(page.title) if page else path),
                         section=path.split("/")[0], static_score=score,
                         findings=warnings, broken_links=sorted(broken[path]), unresolved_fragments=sorted(anchors[path]),
                         inbound_static=len(incoming[path]), inbound_articles=len(incoming[path] & inventory),
                         reachable_static=path in reached, last_declared_date=last.isoformat() if last else None,
                         age_days=age, freshness_review_after_days=threshold,
                         html_bytes=(root / path).stat().st_size if page else None,
                         mobile_findings=mobile, desktop_findings=desktop))
    rows.sort(key=lambda row: (row["static_score"], -len(row["broken_links"]), row["path"]))
    return rows


def write_reports(rows, output, today):
    output.mkdir(parents=True, exist_ok=True)
    counts = Counter(f for r in rows for f in r["findings"])
    summary = {"date": today.isoformat(), "articles": len(rows), "static_score_weights": WEIGHTS,
               "average_static_score": round(sum(r["static_score"] for r in rows)/len(rows), 1) if rows else None,
               "findings": dict(sorted(counts.items())), "mobile_evaluated": sum(r["mobile_findings"] is not None for r in rows),
               "desktop_evaluated": sum(r["desktop_findings"] is not None for r in rows)}
    (output / "report.json").write_text(json.dumps({"summary": summary, "articles": rows}, ensure_ascii=False, indent=2)+"\n")
    with (output / "articles.csv").open("w", encoding="utf-8", newline="") as stream:
        fields = list(rows[0]) if rows else ["path", "static_score"]
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        for row in rows:
            writer.writerow({k: json.dumps(v, ensure_ascii=False) if isinstance(v, list) else v for k,v in row.items()})
    lines = ["# Content Health Audit", "", f"Articles: {len(rows)} | Average static score: {summary['average_static_score']}",
             f"Browser coverage: mobile {summary['mobile_evaluated']}, desktop {summary['desktop_evaluated']}.",
             "", "Static score measures technical checks, not editorial quality or measured speed. Freshness, unresolved fragments and no static article inbound links are review signals only. Browser findings are separate; missing data is not a pass.",
             "", "## Findings", ""]
    lines.extend(f"- {name}: {count}" for name, count in counts.most_common())
    lines.extend(["", "## Lowest static scores", "", "| Score | Page | Findings |", "|---:|---|---|"])
    for r in rows[:25]:
        lines.append(f"| {r['static_score']} | {r['path']} | {', '.join(r['findings']) or 'None'} |")
    (output / "SUMMARY.md").write_text("\n".join(lines)+"\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path.cwd())
    parser.add_argument("--output", type=Path, default=Path("health-results"))
    parser.add_argument("--browser-report", type=Path)
    parser.add_argument("--today", type=date.fromisoformat, default=date.today())
    args = parser.parse_args()
    write_reports(audit(args.root.resolve(), args.today, args.browser_report), args.output, args.today)
