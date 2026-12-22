# Reader engagement measurement

Use the existing GA4 property and connected website impact report. This change introduces three event types alongside the existing reading depth, search, share, reading paths and signature work events.

| Event | Parameters | Interpretation |
| --- | --- | --- |
| `related_article_click` | `article_path`, `connection_kind`, optional `concept` | Destination article picked from the reading suggestions. Source is the event's page location. |
| `knowledge_map_click` | `map_action`, optional `article_path`, optional `concept` | User explicitly chooses a concept, follows a graph edge, opens an article, or enters the graph from an article. |
| `reading_time` | `active_seconds` (30, 60, 120, 300) | Estimated visible, focused, non-idle article time milestone, once per page and consent period. |
| `reading_depth` | `percent_scrolled` (25, 50, 75, 90), `reading_section` | Scroll-depth milestone, not evidence that content was read or understood. |

## Reporting

- Use event count filtered to individual milestones, not a sum of all milestones: a reader reaching 120 seconds also triggers 30 and 60.
- Compare page views and 30/60/120-second milestones on the same date range and article path.
- Break down article transitions by source page, destination article and connection kind (concept, reading_theme, metadata).
- Break down Knowledge Map actions by concept and action (concept_select, concept_bridge, article_branch, follow_connection, open_article, from_article).
- Report only consented traffic; compare counts with caution when sample size is small. Excluded internal browser traffic is not reported.
- Custom event parameters may need event-scoped custom definitions in GA4 before they can be used as breakdown dimensions in the report. Check Realtime/DebugView first, then configure the definitions and reconnect or refresh fields in the existing reporting dashboard. This release does not change the GA4 property or dashboard configuration.

## Privacy

Events require a renewed, explicit opt-in describing the new measurements and Google Analytics as the recipient. Earlier declines remain respected; earlier permission is not reused; internal mode, browser privacy preference, revocation and background/idle time stay excluded. Event URLs exclude query strings and fragments, referrer is origin-only, and no text typed or selected by readers is included. Inactive time is paused after 90 seconds without interaction; timer gaps greater than 10 seconds are discarded. Time is approximate, not a claim of attention or comprehension.

Run `node tests/metrics.cjs` locally for event payload, opt-in, revocation, internal/browser privacy exclusions, duplicate milestone and idle/background tests.
