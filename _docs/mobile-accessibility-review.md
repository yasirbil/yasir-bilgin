# Mobile performance and accessibility review

Evidence: live Lighthouse run 50823531649 (21 Dec 2026), local mobile comparison run 50679419409, and navigation run 50971502997. The prior live Lighthouse assertion configuration failed to parse despite its workflow showing success; its reports were still available.

Live sampled mobile pages scored 64–91 performance and had CLS 0.135–0.312. Homepage: performance 78, LCP 3235 ms, CLS 0.215. Lab and live measurements are not interchangeable.

Changes:
- Normalize URL encodings for article lookup; preserve canonical catalog paths.
- Reserve fixed navigation space early and separate remote optional font loading from navigation CSS so fixed positioning can apply without waiting for Google fonts. Optional fonts may use a fallback on a slow first visit.
- Adjust report-identified contrast on seven article layouts, home dark mode and the Family Therapy filter controls; reading recommendation headings inherit their text color.
- Use native heading disclosure controls in both guides immediately after initial HTML or deferred JSON is loaded, with labelled copy-link controls and keyboard/ARIA regressions.
- Include visible labels in Knowledge Map accessible names.
- Use Lighthouse CI assertion configuration instead of invalid budget configuration and warn on LCP, CLS and TBT. Compare isolated snapshots at identical settings, allowing font requests, and capture performance plus accessibility.
- Recheck the remaining contrast failures and live CLS after the new measurement; no claim of full WCAG conformance or new performance score is made before those reports.
