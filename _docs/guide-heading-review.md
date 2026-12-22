# Guide heading review

These are editorial findings, not a claim that published content was lost.
The reviewed source is the pre-change snapshot b1d57bb14788c5771fe9bc498839d39715926a54;
the same empty Family Therapy bodies were also present in the older
1fcb90a081cfacb7bf67765e4cd490f31b6600ed snapshot.

| Guide | Sections | Structural headings | Unfilled terminal headings |
| --- | ---: | ---: | ---: |
| Family Therapy | 1501 | 41 | 132 |
| Spiritual Guidance | 1020 | 23 | 0 |

A structural heading has a following subsection at a deeper level in the same part.
A terminal heading with no body is an editorial review item. Some may be intentional
prompts; confirm whether each needs source text, restructuring, or explicit treatment.
Do not invent or silently substitute clinical guidance.

The exact IDs and headings are in [tests/guide_heading_review.json](../tests/guide_heading_review.json).
To inspect an item, open the guide with its ID as an anchor, for example:
https://yasirbilgin.com/life/family/family-therapy.html#p1-when-introducing-the-systemic-lens .

The static content integrity and browser audits report structural headings separately
and reject new unreviewed terminal headings. After completing or intentionally
restructuring an item, remove its ID from the reviewed list so a later regression
cannot pass unnoticed. Keep the source preservation baseline unless intentional
content changes have been reviewed.
