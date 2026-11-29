# Architectural Window Library — complete collection review

**29 November 2026 · Draft PR #58 · Production unchanged**

The approved pine/ivory editorial direction has been refined, and the latest instruction to develop the remaining nine guides has been implemented. This review covers the existing `/window-types` library and all ten architectural window guides. The major homepage feature remains deferred until the complete collection is approved.

[Draft pull request #58](https://github.com/Nylon1/Apexcurtains/pull/58)

## Visual review

Photography now starts 234–254px from the top of a 390px screen, before the introductory paragraph. Consultation remains prominent. The directory combines architectural photographs and individual glazing/curtain illustrations; each whole card is a single keyboard-accessible link. Shaped, Tall, Wide and Curved filters retain the full directory in initial server HTML.

The guides use three editorial hero arrangements and different section priorities. Each has an individual architectural concept, original window-specific guidance, alternative arrangements, cloth/lining/heading discussion, existing Forest product detail, a dedicated technical study, room-side open/closed/stacked illustrations and relevant genuine portfolio evidence. Concepts and real installations are explicitly separated. No project records were duplicated.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Architectural Window Library | [Opening](refinement/window-types-desktop-opening.jpg) · [Full page](refinement/window-types-desktop.jpg) | [Opening](refinement/window-types-mobile-opening.jpg) · [Full page](refinement/window-types-mobile.jpg) |
| Curved | [Opening](refinement/curved-window-curtains-desktop-opening.jpg) · [Full page](refinement/curved-window-curtains-desktop.jpg) | [Opening](refinement/curved-window-curtains-mobile-opening.jpg) · [Full page](refinement/curved-window-curtains-mobile.jpg) |
| Panoramic | [Opening](refinement/panoramic-window-curtains-desktop-opening.jpg) · [Full page](refinement/panoramic-window-curtains-desktop.jpg) | [Opening](refinement/panoramic-window-curtains-mobile-opening.jpg) · [Full page](refinement/panoramic-window-curtains-mobile.jpg) |
| Corner | [Opening](refinement/corner-window-curtains-desktop-opening.jpg) · [Full page](refinement/corner-window-curtains-desktop.jpg) | [Opening](refinement/corner-window-curtains-mobile-opening.jpg) · [Full page](refinement/corner-window-curtains-mobile.jpg) |
| Wraparound | [Opening](refinement/wraparound-window-curtains-desktop-opening.jpg) · [Full page](refinement/wraparound-window-curtains-desktop.jpg) | [Opening](refinement/wraparound-window-curtains-mobile-opening.jpg) · [Full page](refinement/wraparound-window-curtains-mobile.jpg) |
| Glass façade | [Opening](refinement/glass-facade-curtains-desktop-opening.jpg) · [Full page](refinement/glass-facade-curtains-desktop.jpg) | [Opening](refinement/glass-facade-curtains-mobile-opening.jpg) · [Full page](refinement/glass-facade-curtains-mobile.jpg) |
| Triple-height | [Opening](refinement/triple-height-window-curtains-desktop-opening.jpg) · [Full page](refinement/triple-height-window-curtains-desktop.jpg) | [Opening](refinement/triple-height-window-curtains-mobile-opening.jpg) · [Full page](refinement/triple-height-window-curtains-mobile.jpg) |
| Arched | [Opening](refinement/arched-window-curtains-desktop-opening.jpg) · [Full page](refinement/arched-window-curtains-desktop.jpg) | [Opening](refinement/arched-window-curtains-mobile-opening.jpg) · [Full page](refinement/arched-window-curtains-mobile.jpg) |
| Atrium | [Opening](refinement/atrium-window-curtains-desktop-opening.jpg) · [Full page](refinement/atrium-window-curtains-desktop.jpg) | [Opening](refinement/atrium-window-curtains-mobile-opening.jpg) · [Full page](refinement/atrium-window-curtains-mobile.jpg) |
| Stairwell | [Opening](refinement/stairwell-window-curtains-desktop-opening.jpg) · [Full page](refinement/stairwell-window-curtains-desktop.jpg) | [Opening](refinement/stairwell-window-curtains-mobile-opening.jpg) · [Full page](refinement/stairwell-window-curtains-mobile.jpg) |
| Heritage & Gothic | [Opening](refinement/heritage-gothic-window-curtains-desktop-opening.jpg) · [Full page](refinement/heritage-gothic-window-curtains-desktop.jpg) | [Opening](refinement/heritage-gothic-window-curtains-mobile-opening.jpg) · [Full page](refinement/heritage-gothic-window-curtains-mobile.jpg) |

- [Desktop collection overview](refinement/desktop-overview.jpg)
- [Mobile collection overview](refinement/mobile-overview.jpg)
- [Directory photographs and illustrations](refinement/directory-desktop.jpg) · [Mobile](refinement/directory-mobile.jpg)
- [Technical and room-side diagram overview](refinement/diagram-overview.jpg)
- [Curved diagrams on mobile](refinement/curved-diagrams-mobile.jpg)

## Technical and photographic integrity

[Initial audit and category research](audit-and-research.md) · [Manufacturer verification register](source-verification.json) · [Asset provenance](asset-provenance.md) · [Nine new concept generation records](concept-assets.json).

The nine official Forest documents were re-fetched on 29 November and matched their recorded hashes. Published capability statements link to the existing central source register. Bend radius and continuous-curve diameter are distinguished; no single bend figure is represented as universal. The FMS profile annotation discrepancy and unresolved exact assembly dimensions remain withheld. Whole-system weight, geometry, substrate, motor, electrical supply, access and third-party controls require individual assessment.

The diagrams are illustrative education, not construction drawings. No fixing capacity, universal recess, motor clearance or maximum installed curtain height is invented. Heritage consent and high-level access are qualified. No new blinds offering, customer quotation, rating or completed architectural installation is claimed.

## Validation evidence

- Production build and TypeScript passed: 216 generated routes.
- Focused ESLint passed for every changed architectural route, component, data module and test. Repository-wide lint still reports existing unrelated admin/legacy-script findings; it is not claimed clean.
- Architectural-window tests: 5 passed, including all ten enquiry categories, real routes/assets and manufacturer provenance. Existing architectural enquiry/delivery tests: 8 passed. SEO foundation: 18 passed.
- [Browser checks](refinement/browser-checks.json): all eleven pages at 1440, 390 and 320px; no horizontal overflow, broken main-content images, page JavaScript errors or detected WCAG A/AA axe violations. All 62 distinct internal main-content links returned HTTP 200. Automated checks do not replace human assistive-technology review.
- No-JavaScript checks: each guide retains its main content and links; all 18 directory destinations remain available. The nine new guides contain approximately 1,300–1,500 visible words each, with individual content rather than substituted headings.
- [Functional checks](refinement/functional-checks.json): all ten planner prefills; editable category; back/forward persistence; blank/invalid query behaviour; mocked successful enquiry and request-body verification. No live customer enquiry was sent. Existing privacy, uploads, validation and delivery paths are preserved.
- All four embedded film placements played successfully with advancing playback time, 720px source width and no media errors. Films use native controls, posters and `preload="none"`.
- Existing sitemap, redirect, specialist, visualiser, workspace and Atelier regression checks are retained in CI. Current CI and hosted-preview verification are recorded below when complete.

## Performance

The Curved hero has responsive AVIF sources (38 KB mobile, compared with the previous 251 KB WebP), an early high-priority preload and explicit intrinsic dimensions. Deep images remain lazy and directory links do not prefetch all eighteen destinations. No decorative animation or new dependency was added.

The first final local Lighthouse run scored 91 performance / 100 accessibility / 100 SEO, with LCP 3.34s and CLS 0. This does **not** meet the requested sub-2.5s LCP target. A trial of off-screen content containment did not improve LCP and was removed. The remaining delay is largely rendering/shared-page work rather than the hero download. Final hosted measurements are still required; the target must not be represented as passed on the strength of image-size savings alone. These are lab measurements, not field Core Web Vitals.

## Release boundary

This is a review candidate, not a production release. No merge, production deployment, homepage feature, dashboard work or unrelated development programme is included. The recoverable production baseline is `9e226c24e0a093b61aa8abd6d9b89d82b496d048`. The user must approve the complete collection before publication.
