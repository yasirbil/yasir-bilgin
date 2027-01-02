# HTML-only knowledge publishing

The article HTML is the editorial source. After a deliberate push to
`review/knowledge-discovery-phase2`, **Publish articles (HTML only)** extracts
the discovery metadata, validates all references, generates and commits
derived assets, runs site standards and accessibility checks on the generated
commit, then deploys a static Pages artifact. No paid AI API or personal token
is required. The workflow is restricted to this development branch; master
remains unchanged until a reviewed release.

## Author contract

Place a non-executable JSON block within the HTML head:

```html
<script type="application/json" id="yb-discovery">
{
  "schema": 1,
  "question": "How can we systematically isolate the cause of a production incident?",
  "paths": ["When systems fail"],
  "concepts": {"Evidence": "Test hypotheses against logs, metrics and traces"},
  "related": ["/tech/observability/datadog.html"],
  "note": "Operational evidence supports a repeatable investigation method."
}
</script>
```

This is a schematic example from an existing article, not a new question
to reuse. All keys are required; the question must be unique and end in a
question mark. Use exact existing route and concept names and canonical
root-relative article paths. Up to three routes, eight concepts and eight
related articles are accepted; empty lists/objects are valid where relevant.
New articles require a block; legacy baseline articles do not need one.
Existing integrated articles must retain theirs. The two initial pilots
were migrated without changing the visible prose or approved mappings.

The generated manifest is **not** the authoring surface. The algorithm does
not infer or approve connections independently: Claude proposes the metadata,
the author reviews it and authorizes it by pushing the HTML. Malformed or
missing blocks, duplicate questions, unknown names, broken/self links or
removal of previously integrated articles block the build.

## Build and deployment

Normal authoring: pull the latest bot-generated commit, save the article HTML,
stage only that file, commit and push. Do not run the generator locally or use
`git add -A` unless you deliberately intend to commit all changed files.

Local preflight (optional, needs Pillow and DejaVu Sans/Serif Bold; on macOS
install the fonts with `brew install --cask font-dejavu`):

    python3 .github/scripts/update_index.py
    python3 scripts/knowledge_integration.py --check
    python3 tests/test_article_discovery.py
    python3 scripts/build-body-index.py --check

The generator creates metadata and body search, recently-published entries,
static section/archive lists, questions, route steps, graph links, related
recommendations, article social cards, sitemap and a content-addressed service
worker cache key. Identical rebuilds use the same cache key.

One-time GitHub setup: Settings → Pages → Source → GitHub Actions; the
github-pages environment must permit the review branch. GitHub's default
workflow-token commits don't trigger a branch-source Pages build, so the
publisher deploys directly in the same workflow. It uses a public-file
allowlist and renders all legacy redirect front matter into HTML, preserving
old URLs without publishing internal docs, tests or scripts. A normal
(non-forced) Git push rejects concurrent branch changes. A stale build cannot
publish after a newer commit is detected. Pull the bot-generated commit
before the next local article change.

Publishing to master or changing the environment's deployment branch requires
a separate explicit release decision.

## Subscriptions

The publishing workflow generates `/feed.xml` from `assets/search-index.json` on every push to the configured publication branch. Only verified publication dates are used; the canonical article URL is its stable RSS GUID. No author-side subscription step is required. A new entry is visible to RSS readers after the validated Pages deployment. Email subscriptions use the follow.it form endpoint on `/subscribe.html` (native HTTPS POST; no email addresses are saved in the repository, website storage, or analytics). The public ownership-verification meta tag on the homepage supports a one-time claim by the site owner. Never include account credentials in the repository. Confirm the ownership claim after the Pages deployment and use an opted-in test address to verify receipt of the confirmation and a future new-article notification.
