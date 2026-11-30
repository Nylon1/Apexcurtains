# R03 verification and review recommendation

R03 completes the twenty remaining launch drafts. It is ready for editorial and visual review in draft PR #62. This is not a recommendation to publish or deploy production.

Runtime candidate: `01a9ada3c5780ad5e64090756bcdbceac45904c6`. Evidence-only follow-up commits do not change application code or media.

## Delivered evidence

- 20 new article drafts, eight original chapters each, with distinct reader tasks and explicit architectural limits.
- 20 selected AI-generated triptych studies, 60 photographic arrangements and corresponding individually defined schematic states. Two incorrect concepts were rejected and replaced.
- 500 actual dimension-checked JPEG proofs, five concepts in five formats per article. Every proof has a recorded SHA-256 fingerprint.
- 100 ZIP packages, each with five JPEGs, eight channel briefs, article text, provenance and limitations. Largest package: 1,813,933 bytes.
- 20 contact sheets and 168 desktop/mobile screenshots: 40 full article pages, 120 comparison states, collection and three Studio panels at both viewports.
- Five previous R02 articles and 125 current proofs retained. R01 archived packages remain available.

## Browser and functional checks

[Local production-build browser review](browser-review.json): 48 audited page views at 1440 and 390 pixels. No broken main-content images, horizontal overflow or automated WCAG A/AA violations were recorded. All 120 comparison-state and schematic combinations worked across both devices. Forty consultation handoffs selected the correct category and remained editable. All twenty articles retained content, links and CSS-driven comparison controls without JavaScript. Additional 320- and 768-pixel checks found no horizontal overflow. Automated checks do not replace human accessibility or physical-device assessment.

[Hosted preview verification](preview-verification.json): all twenty articles returned 200 with their established canonical origin, working keyboard comparison controls, intact images, no mobile overflow and no browser errors. All 100 hosted packages were downloaded and matched the local SHA-256 hashes. The private Journal API returned 401; unknown package IDs returned 404. The preview remains protected and carries noindex headers.

[Reference and route regression](reference-and-route-regression.json): all five R02 article routes and their R01/R02 cover-package contracts passed. Homepage, gallery, reviews, contact, quotation, planner, window library, professionals, services and care routes returned 200 locally. Existing enquiry validation, attachment handling, provider-failure handling and duplicate-submission safeguards passed mocked tests. No real enquiry email was sent.

[Hosted CMS and sitemap comparison](cms-and-sitemap-comparison.json): R02, R03 and production Advice, gallery and Advice sitemap routes returned 200. The R03 sitemap contains all twenty new editorial URLs. The local CMS-backed sitemap returned its existing fail-closed 503 instead of a fabricated empty sitemap; this local environment limitation was not bypassed.

## Build and regression checks

- Production build passed: Next.js 16.4.6, TypeScript and 237 static page outputs.
- Targeted ESLint and TypeScript checks passed.
- All 20 Journal tests passed, including every current proof hash/dimension, historical R02 artefacts, draft approvals, rights requirements, role checks, private local SQL, attribution allowlists, package limits and distinct article coverage.
- SEO foundation, sitemap serialization, legacy redirects, specialist guidance including rendered checks, visualiser, architectural planner, architectural window categories, Phase 2 route/source checks, Atelier, private web-app behaviour, specifier integrity and healthcare regression suites passed.
- GitHub SEO Foundation CI passed for the runtime candidate: [run 46332536053](https://github.com/Nylon1/Apexcurtains/actions/runs/46332536053). All constituent steps passed, including production build and baseline lint audit.
- The package route build trace includes all 100 R03 archives. Its total traced footprint is approximately 164.5 MiB; these archives are downloaded on request, not transferred with article pages.

## Comparable mobile performance

[Raw samples and method](performance-comparison.json). Twenty-one navigations used the same installed headless Chrome, 390 by 844 viewport, DPR 2, 4x CPU slowdown, 150 ms latency, 1.6 Mbps download, 750 Kbps upload and disabled HTTP cache. Each navigation had a fresh context and was observed until load plus 4.5 seconds without scrolling. R02 and R03 reference samples were interleaved. No samples were discarded and benchmark settings were not altered.

| Article | Edition | Runs | Median LCP | Maximum CLS | Median resource transfer |
|---|---|---|---|---|---|
| AJ-0001 | R02 | 3 | 3.624 s | 0 | 361,195 bytes |
| AJ-0001 | R03 | 3 | 3.444 s | 0 | 365,542 bytes |
| AJ-0002 | R02 | 3 | 3.384 s | 0 | 370,473 bytes |
| AJ-0002 | R03 | 3 | 3.336 s | 0 | 374,814 bytes |
| AJ-0013 | R03 | 3 | 3.232 s | 0 | 389,275 bytes |
| AJ-0023 | R03 | 3 | 3.460 s | 0 | 364,678 bytes |
| AJ-0025 | R03 | 3 | 3.468 s | 0 | 383,174 bytes |

The two shared editorial references did not show a median LCP regression in this small comparison. Their resource transfers increased by approximately 4.3 KB. New sampled articles had median LCP between 3.232 and 3.468 seconds; CLS was zero in every sample. These observations do not establish statistical certainty, field performance or a sub-2.5-second pass.

No physical phone was available. These are directly throttled desktop Chrome observations, not physical-device, CrUX or Lighthouse-simulated results. The existing homepage and Curved Window Curtains specialist-page performance gate and documented exception are unchanged. Those release-specific CI jobs skip PR #62 under their existing conditions; a skipped job is not a pass. No new exception is approved and no performance requirement is waived. No further speculative optimisation or photographic compression was undertaken.

## Technical, rights and release controls

All twenty-five sandbox drafts remain status draft, with no review records, no confirmed rights and no completed intent review. First five remain R02 content revision 2; the twenty new R03 drafts begin revision 1. Local sandbox storage uses a new R03 key while retaining the previous R02 key, so historical local review material is not overwritten. The operational counters describe loaded review data and generated artefacts, not business activity.

No live database migration, business storage activation, CMS mutation, social connection, real scheduling or external publication occurred. The API still blocks publishing, requires named roles for private operations and binds approval to the current content revision. Supplier suitability remains project-specific; exact recess-profile interpretation requires confirmation. Generated imagery and genuine installations remain separately labelled.

Technical, editorial, search-intent, image-rights, final channel-format and authorised publication reviews are outstanding. PR #62 remains draft. Production remains main `b37b28ef4b697f6baed9bcb8f8dc2000244443c5`, Vercel `dpl_H5aNdfUgQhaS16cMDuByUPRXNC3X`.
