# Knowledge integration — author workflow

The site uses a deterministic, local proposal generator. No AI API, credentials,
or runtime service is required. Suggestions are based on titles, descriptions,
tags, section metadata and controlled thematic vocabulary; they are not semantic
proof and should be reviewed by an editor.

## Publishing a new article

1. Follow the current Site Builder article conventions.
2. Run `python3 .github/scripts/update_index.py` from the repository root, as
   usual. This regenerates the catalog, cards, sitemap, discovery blocks and
   full-text search. It also writes `_docs/knowledge-integration-review.json`
   locally with proposals for new, unapproved articles.
3. Review the proposed questions, reading paths, concepts and related articles.
   For a single article, run
   `python3 scripts/knowledge_integration.py --suggest /path/to/article.html`.
4. After editorial approval, add an entry to `scripts/knowledge-editorial.json`
   under `approved`, keyed by the canonical root-relative article path.
   Include an original question, exact existing reading path names, exact
   concept names with a short lens for each, related canonical article paths
   and a short editorial rationale. Empty paths/concepts/related are acceptable
   when there is no sound match.
5. Run the usual update-index command again. Run
   `python3 scripts/knowledge_integration.py --check` and
   `python3 tests/test_knowledge_integration.py`. Commit the approved manifest,
   generated homepage and reader, archive and usual generated assets together.

The 151 pre-pilot catalog paths are a baseline, not a new review backlog. New
articles appear in the review report until explicitly approved. No generated
proposals write to the editorial manifest. The original 100 questions are
preserved and new approved questions join the same daily rotation automatically.
The original 20 paths grow by adding approved articles as ordered steps; the
50 concepts grow by adding approved lenses to the graph and static concept
index. The reader uses approved links in both directions when ranking
suggestions, subject to its existing three-result limit. Existing concepts
with four lenses retain their layout; expanded concepts use a responsive grid.


Pilot: Global Awakening — one new question, Reading a civilization, four
concepts (Change, Identity, Learning, Power), four editorial peer articles.
