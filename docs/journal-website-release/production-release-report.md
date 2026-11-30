# Apex Journal production release report

Published and verified on 30 November 2026.

## Release

The 25 approved Journal editions are live through the existing Advice CMS. [Apex Journal](https://www.apexcurtains.com/advice/the-art-of-dressing-architectural-windows) is available from the main desktop and mobile navigation and footer. The collection supports server-rendered window and editorial-category filtering. The existing apex article retained its record, publication history and established URL.

- Merged [PR #63](https://github.com/Nylon1/Apexcurtains/pull/63), commit `582da2c718b62689f3ca48733e100c0fa3f09e63`.
- Vercel production deployment: `dpl_8g4SJgj6MQ5bDxNSRXEu8331q9gP`, READY, serving the established Apex domains.
- CMS publication: 25 published records, all content hashes matching the reviewed editions. The guarded transaction completed at 06:43:58 UTC.
- Hamza Malik's named technical approval, all-image reuse approval and the explicit performance release exception are retained. [Approval record](publication-approval.json).
- Media Studio [PR #62](https://github.com/Nylon1/Apexcurtains/pull/62) remains draft. No Studio storage activation, social account connection, scheduling or automated external publishing was included.

## Verification

All 25 public article URLs returned 200 with the expected unique titles, canonical URLs, eight crawlable chapters, Article and breadcrumb structured data, and working Open Graph images. All 25 appear in the Advice sitemap; the Journal landing appears in the pages sitemap. All corresponding specialist pages link to their Journal story.

Desktop and emulated mobile review covered 52 article/collection views, all comparison states, 25 exact window-type prefills, server-rendered filtering and no-JavaScript article content. No broken content images, horizontal overflow, browser errors or automated WCAG A/AA violations were detected in the Journal views. [Live screenshot index](production/README.md), [browser summary](production/verification-summary.json), [HTTP and SEO evidence](production-http-review.json).

The existing guided quotation and architectural planner passed desktop/mobile upload, validation, editing, retry, duplicate-submission and confirmation checks. Writes, analytics counters and server responses were mocked, so these checks did not send customer enquiries or test real mailbox delivery. [Enquiry results](production-enquiry/browser-check.json). Gallery search, its 31-project inventory and motorised filters work on desktop/mobile. Main Journal navigation is visible and usable in both views.

[PR regression CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46366929792) and [production regression CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46368283108) passed. The new deployment's error/fatal log scan was clear through 06:56 UTC. [Error scan](production/error-scan.json).

## Performance and authorised exception

The original mobile LCP target remains below 2.5 seconds. The unchanged GitHub Lighthouse 13.6.0 simulated-mobile gate FAILED. The user explicitly approved this release exception and publication. The failed check has not been removed or reclassified as passing. The latest same-runtime repeat is retained, including run-to-run variation:

| CI route | Baseline median | Candidate median |
| --- | ---: | ---: |
| / | 2.658s | 3.321s |
| /curved-window-curtains | 3.012s | 3.152s |
| /advice/the-art-of-dressing-architectural-windows | Not applicable | 3.330s |
| /advice/styling-curtains-for-curved-windows | Not applicable | 3.077s |

All 25 articles were screened. Candidate Lighthouse accessibility and SEO scores were 100. [Final-head gate and traces](https://github.com/Nylon1/Apexcurtains/actions/runs/46366929751), [measurements](final-head-performance-measurements.json), [original approval evidence](performance-summary.json).

Supplementary tests then measured the actual live URLs on the same Windows computer before and after publication, with Lighthouse 13.6.0, unchanged default simulated-mobile settings, fresh profiles and three sequential runs per route. Functional browser tests finished before these measurements. These are lab measurements using live production and CMS responses, not physical-phone or field data and not a replacement for the GitHub gate.

| Live route | Before release median | After release median |
| --- | ---: | ---: |
| / | 2.438s | 2.274s |
| /curved-window-curtains | 2.452s | 2.418s |
| /advice/the-art-of-dressing-architectural-windows | Not applicable | 2.496s |
| /advice/styling-curtains-for-curved-windows | Not applicable | 2.769s |

The live homepage and Curved service medians improved in this comparison. The Curved Journal article still exceeded 2.5 seconds. Lighthouse accessibility and SEO scores were 100 and maximum CLS was below 0.001 in these live samples. [Method and summary](production-performance/summary.json), [before measurements](production-performance/baseline-measurements.json), [after measurements](production-performance/released-measurements.json).

## Outstanding limitations

- The mobile performance shortfall remains recorded under this specific release exception. It is not permission for future regressions.
- A desktop homepage link-distinction finding on the existing Specialist manufacturing link was reproduced on both the retained baseline and this release. It was not introduced by the Journal and was left unchanged. [Baseline comparison](production/homepage-baseline-accessibility.json). No new Journal accessibility finding was detected.
- No physical phone was available. Mobile checks used browser emulation and simulated throttling. Field Core Web Vitals cannot be established immediately after release.
- Existing repository-wide lint remains the established non-blocking legacy audit; this report does not claim a clean repository-wide lint result. No dependency changes were made.

No further design, performance optimisation or unrelated development programme was started. Verification helpers were adjusted to await real navigation and asynchronous focus before making assertions; this changed no production application behaviour.

## Recovery

The prior production deployment `dpl_H5aNdfUgQhaS16cMDuByUPRXNC3X` remains retained. Git tag `apex-journal-pre-release-2026-11-30` points to baseline `b37b28ef4b697f6baed9bcb8f8dc2000244443c5`. The original apex CMS snapshot and guarded rollback SQL are retained. To recover, restore the original apex record and unpublish the 24 new records using [rollback-cms.sql](rollback-cms.sql), then restore the retained Vercel deployment. The recovery guards preserve later editorial changes rather than overwriting them silently.

## All 25 live article URLs

| Article | Live URL |
| --- | --- |
| The art of dressing an apex window | [Read article](https://www.apexcurtains.com/advice/best-curtains-for-apex-windows-styles-that-actually-work) |
| How to style curtains around curved glazing | [Read article](https://www.apexcurtains.com/advice/styling-curtains-for-curved-windows) |
| Dressing double-height windows without overwhelming the room | [Read article](https://www.apexcurtains.com/advice/dressing-double-height-windows) |
| Styling curtains for panoramic windows | [Read article](https://www.apexcurtains.com/advice/styling-curtains-for-panoramic-windows) |
| Dressing arched windows with curtains | [Read article](https://www.apexcurtains.com/advice/dressing-arched-windows-with-curtains) |
| Dressing a triangular window without losing its outline | [Read article](https://www.apexcurtains.com/advice/dressing-triangular-windows-in-a-living-space) |
| Styling curtains in a room with angled glazing | [Read article](https://www.apexcurtains.com/advice/styling-curtains-in-a-room-with-angled-glazing) |
| Dressing a glazed gable as part of the whole room | [Read article](https://www.apexcurtains.com/advice/dressing-a-glazed-gable-as-part-of-the-whole-room) |
| Styling curtains for trapezoidal windows | [Read article](https://www.apexcurtains.com/advice/styling-curtains-for-trapezoidal-windows) |
| Dressing a circular window with curtains | [Read article](https://www.apexcurtains.com/advice/dressing-a-circular-window-with-curtains) |
| Styling curtains below a half-moon fanlight | [Read article](https://www.apexcurtains.com/advice/styling-curtains-below-a-half-moon-fanlight) |
| Dressing a polygonal window with a calm curtain line | [Read article](https://www.apexcurtains.com/advice/dressing-a-polygonal-window-with-a-calm-curtain-line) |
| Curtain styling in a sawtooth-roof conversion | [Read article](https://www.apexcurtains.com/advice/curtain-styling-in-a-sawtooth-roof-conversion) |
| Dressing mezzanine windows from two levels | [Read article](https://www.apexcurtains.com/advice/dressing-mezzanine-windows-from-two-levels) |
| Styling curtains below clerestory windows | [Read article](https://www.apexcurtains.com/advice/styling-curtains-below-clerestory-windows) |
| Softening industrial windows with curtains | [Read article](https://www.apexcurtains.com/advice/softening-industrial-windows-with-curtains) |
| Styling penthouse curtains for views and evening use | [Read article](https://www.apexcurtains.com/advice/styling-penthouse-curtains-for-views-and-evening-use) |
| Dressing split-level rooms with curtains | [Read article](https://www.apexcurtains.com/advice/dressing-split-level-rooms-with-curtains) |
| Curtain styling for courtyard-facing rooms | [Read article](https://www.apexcurtains.com/advice/curtain-styling-for-courtyard-facing-rooms) |
| Styling orangery curtains with an exposed roof lantern | [Read article](https://www.apexcurtains.com/advice/styling-orangery-curtains-with-an-exposed-roof-lantern) |
| Curtain styling in a glass-box extension | [Read article](https://www.apexcurtains.com/advice/curtain-styling-in-a-glass-box-extension) |
| Styling curtains beside retractable glass walls | [Read article](https://www.apexcurtains.com/advice/styling-curtains-beside-retractable-glass-walls) |
| Styling curtains around an oversized pivot door | [Read article](https://www.apexcurtains.com/advice/styling-curtains-around-an-oversized-pivot-door) |
| Dressing a bow window with a window seat | [Read article](https://www.apexcurtains.com/advice/dressing-a-bow-window-with-a-window-seat) |
| Styling curtains for an oversized bay window | [Read article](https://www.apexcurtains.com/advice/styling-curtains-for-an-oversized-bay-window) |
