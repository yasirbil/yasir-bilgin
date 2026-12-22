# Content Health Audit

Run from the repository root: `python3 tests/content_health.py`. No internet calls are made.
Output: `health-results/SUMMARY.md` (priority list), `articles.csv` (sortable inventory), and `report.json` (machine-readable details).
GitHub Actions runs the audit on the same pushes and pull requests as Validate Site Standards.
Its `content-health` artifact is the fast static report, and `site-audit/content-health` also joins the existing 390px mobile and 1440px desktop browser findings when available.

## Interpretation

Static technical health (0–100) weights: metadata 30, discoverability 25, broken internal links 25, basic markup 20.
Missing source is 0. Duplicate metadata, missing canonical/sitemap/index, and unreachable static navigation are deductions.
Missing static fragments and missing article-to-article links are review signals, because JS can generate links/anchors. Redirect aliases are resolved from legacy front matter. The audit reads deferred HTML packs when present.
HTML byte size is a size indicator, not a measured page speed. Performance and accessibility measurements remain in the existing Lighthouse and axe CI workflows; browser findings are separate from the static score. A missing browser result is unknown, not a pass.
Freshness uses the latest declared content date (structured data, sitemap or catalog), with review thresholds of 365 days for technology and 730 for other subjects. These are editorial review suggestions, not judgments of outdatedness. Freshness and browser data do not change the static score.
The score is a technical triage heuristic, not an SEO ranking or judgment of article quality. Findings do not fail the build themselves; existing standards and regression tests keep their existing enforcement.
Scope is site HTML sources in the nine content sections and search catalog, with published navigation hubs as graph sources. It checks internal anchor links, not external destinations, JS-generated links or all assets. Do not publish generated audit artifacts to the live site.
