> Publication update: the user has subsequently instructed go-live after image matching and desktop/mobile verification. See [release authorisation and retained performance exception](release-authorisation.md) and [image audit](release-image-audit.json). The original benchmark results below are preserved; they have not been converted into a pass.

# Architectural Window Expansion — Phase 2 release review

29 November 2026. **Draft PR [#59](https://github.com/Nylon1/Apexcurtains/pull/59). Production unchanged.** Application commit `b07ba0427d039d4f60a8704c8ded53d7df2d67ff`; review-evidence commits do not change the application.

[Screenshot index](screenshot-index.md) · [Local HTML review](review.html) · [Desktop overview](desktop-contact-sheet.jpg) · [Mobile overview](mobile-contact-sheet.jpg)

## Delivered scope

Twenty original architectural guides in four internal batches of five. Each has its own labelled concept photograph, geometry, technical study, interactive room-side coverage, alternative arrangements, material and lining guidance, support and access considerations, specific FAQs, qualified portfolio evidence and editable consultation context. All use the launched Phase 1 components and brand identity. No dependencies, project records, customer questions or data-collection endpoints were added.

The library now connects **38 unique existing and new destinations** through six overlapping categories and window-type search. All links and substantive content are server rendered. The homepage retains Shaped, Tall, Wide and Curved, with one selected new destination per family and the full-library route. Apex, triangular and gable-end positioning remains prominent.

## Audit and technical decisions

The [initial audit](README.md) records the route and intent distinction for each new category. There were no existing dedicated routes for these twenty subjects. Palladian guidance addresses the central arch plus lower sidelights; circular and half-moon guides address different coverage envelopes; bow and oversized bay distinguish a projection from a general curved or corner route. Sawtooth, clerestory and dormer guidance explicitly distinguishes vertical wall glazing from inclined roof glazing.

The [category research register](research-register.json) connects each guide's particular coordination decisions to the existing governed Forest documentation. [Nine official PDFs](source-verification.json) were retrieved successfully on 29 November; every SHA-256 matches the governed source. KS/CS page 3 and FMS/FMS Plus page 9 retain their profile-specific bending qualifications. The motor manual concerns selected assemblies. No universal radius, load, fixing capacity, recess size, motor clearance or electrical value has been introduced.

Plan curves do not imply curtains can climb around a circle, polygon or vertical arch. Level-track coverage, exposed decorative upper glazing and independently assessed fixed arrangements are presented as alternatives. Roof panes remain outside the conventional moving wall-curtain proposal. Courtyard tracks are shown independently within surrounding rooms; split-level movement does not consolidate unequal drops onto an incompatible floor zone.

Manufacturer capabilities, Apex's confirmed supply/manufacturing/installation/commissioning scope, and project-specific suitability remain distinct. Electrical hardwiring remains qualified-electrician work. These pages do not approve construction details or advertise unverified completed installations. Hero images are explicitly labelled AI-generated concepts; genuine portfolio photographs have separate captions that state the relevant evidence and the limits of the association. [Image provenance](image-provenance.json) is retained.

## Batch acceptance

| Internal batch | Guides | Content/source review | Desktop/mobile and interactions |
| --- | --- | --- | --- |
| 1 | Trapezoidal, circular, half-moon, polygonal, sawtooth | Complete | Passed |
| 2 | Mezzanine, clerestory, industrial conversion, penthouse, split-level | Complete | Passed |
| 3 | Courtyard, orangery, glass box, retractable glass wall, oversized pivot door | Complete | Passed |
| 4 | Bow, oversized bay, Palladian, oversized Georgian sash, dormer | Complete | Passed |

## Validation evidence

- Production build: **236 statically generated outputs**, TypeScript passes. Changed-file ESLint passes.
- Phase 1/2 architectural tests: 8 passing tests cover route uniqueness, assets, source hashes, genuine project lookup, related destinations, allowlisted enquiry context and existing validation.
- Existing SEO foundation, specifier integrity, sitemap, specialist guidance, visualiser, architecture/enquiry, redirect, web-app and Atelier checks pass locally. GitHub SEO Foundation passes for the application commit.
- [Browser checks](browser-results.json): all 20 guides and library at desktop 1440px and mobile 390px; overflow additionally checked at 320px. No browser errors, broken page images, horizontal overflow or automated axe violations in the checked main content. Open/closed/one-stack controls work; the split-level study intentionally omits a combined one-stack choice. [All 40 FAQ states](faq-results.json) tested separately.
- Library: six overlapping family filters, accent-insensitive multiword search, empty state, reset and keyboard focus pass. All 38 destinations remain available with JavaScript disabled. All 20 selected types prefill the existing editable planner.
- [Internal links](link-results.json): 82 distinct destinations tested successfully.
- [Hosted SEO crawl](seo-crawl.json): all **242 sitemap pages pass**, including 31 portfolio records, 20 new guides, existing pages, advice and area routes. Canonicals, indexability, titles, descriptions, single H1, structured-data syntax, sitemap integrity and robots reference pass. The existing crawl harness was corrected to inspect all footer elements rather than assuming the architectural feature footer was the global footer; the visualiser link remains present. A full local crawl could not load the database-backed advice sitemap; the hosted preview crawl uses the real deployment environment and passes.
- [Enquiry regressions](enquiry-results.json): original guided quotation and architectural planner pass desktop/mobile checks, including image acceptance/rejection, optional dimensions/phone, trade fields, inline/server errors, retry/idempotency, double-submit protection, confirmation focus and consent-gated start/completion counts. Every submission and analytics write was mocked; no customer enquiry was sent. The QA copy waits for existing animation-frame focus updates before asserting focus.
- [Homepage/gallery regression](regression-results.json): all four homepage category tabs and the existing 31-project gallery pass both viewports. Established URLs and the professional workspace are unchanged.
- Screenshots: opening/full-page desktop and mobile images for every guide and the library, plus diagram crops, library controls and the homepage feature. [Review index accessibility](review-accessibility.json): no automated violations or mobile overflow.

## Performance and release status

The original performance script and PR #58 workflow remain unchanged. A separate Phase 2 workflow compares the candidate against launched Phase 1 commit `36c286d7bbe7dcbd1e36af069fe00c0da46b7275`, with the same Lighthouse 13.6.0 settings, fresh browser profiles, alternating versions and three repetitions. Applied throttling is diagnostic; the original simulated **<2500ms LCP** target remains the gate. PR #58's exception is historical and does not approve any Phase 2 regression.

[Final performance results](performance-review.md): simulated median LCP is **3031ms home versus 3390ms baseline**, and **3009ms Curved versus 3010ms baseline**. Applied medians are 2119ms and 1983ms. No median regression is observed in this sample, but **the unchanged <2500ms simulated gate is not met**. The workflow remains failed and no Phase 2 exception has been applied. All 20 new guides and the library score 100 for accessibility and SEO in supplementary single-pass screening; their simulated LCP spans 3109–4160ms, with the library the slowest. These single runs do not establish a baseline regression or replace the release gate.

Trace-led changes isolated Phase 2 drawing code from established guide bundles and deferred expanded-library prefetch from guide breadcrumbs. Browser checks confirm nine initial scripts on Curved and no Phase 2 drawing dictionary loaded on the initial home/Curved visits. No photography, typography, layout, benchmark settings or customer functionality was changed.

Physical-phone testing has **not** been completed: this environment exposes no connected browser-debuggable phone or real-device testing account. Responsive browser emulation is documented as emulation, not as a physical device test. This remains a pre-release review item where equipment is available.

**Recommendation: review the complete collection in the protected preview. Keep PR #59 draft and production unchanged. The simulated gate requires resolution or explicit new performance-exception approval; the historic PR #58 exception is not carried forward. Full collection approval and physical-phone review, where equipment is available, remain outstanding.** No merge or production deployment was performed.
