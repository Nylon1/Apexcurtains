# Architectural Window Library — collection and homepage review

**29 November 2026 · Draft PR #58 · Production unchanged**

**Latest stage:** the homepage feature, library and all ten guides are visually approved and frozen. See the [performance sprint candidate, current preview, repeated measurements and regression evidence](performance-sprint/README.md). Production remains unchanged; the sub-2.5-second mobile LCP acceptance item remains open. The [homepage design review](homepage/README.md) and [earlier trace investigation](homepage/performance.md) are retained as historical checkpoints.

The collection checkpoint below covers `/window-types` and all ten architectural window guides, including the earlier application commit and its preview. The homepage report records the subsequent changes and verification.

[Draft pull request #58](https://github.com/Nylon1/Apexcurtains/pull/58) · [Open the library preview](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/window-types?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) · [Open Curved](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/curved-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj)

The preview was verified in a fresh browser without a Vercel login. The share link expires **30 November 2026 at 09:45 UTC**; screenshots below remain available. Deployment protection stays enabled. Application commit: `b60b5c7661a20a7da1076f7aed0b36cbe9c25e54`.

**All required CI checks passed:** [run](https://github.com/Nylon1/Apexcurtains/actions/runs/46253829175). Vercel preview is Ready. The full collection is available for visual review; the Curved LCP target remains open, as detailed below.

## Visual review

Photography now starts 234–254px from the top of a 390px screen, before the introductory paragraph. Consultation remains prominent. The directory combines architectural photographs and individual glazing/curtain illustrations; each whole card is a single keyboard-accessible link. Shaped, Tall, Wide and Curved filters retain the full directory in initial server HTML.

The guides use three editorial hero arrangements and different section priorities. Each has an individual architectural concept, original window-specific guidance, alternative arrangements, cloth/lining/heading discussion, existing Forest product detail, a dedicated technical study, room-side open/closed/stacked illustrations and relevant genuine portfolio evidence. Concepts and real installations are explicitly separated. No project records were duplicated.

| Page | Desktop | Mobile |
| --- | --- | --- |
| [Architectural Window Library](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/window-types?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/window-types-desktop-opening.jpg) · [Full page](refinement/window-types-desktop.jpg) | [Opening](refinement/window-types-mobile-opening.jpg) · [Full page](refinement/window-types-mobile.jpg) |
| [Curved](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/curved-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/curved-window-curtains-desktop-opening.jpg) · [Full page](refinement/curved-window-curtains-desktop.jpg) | [Opening](refinement/curved-window-curtains-mobile-opening.jpg) · [Full page](refinement/curved-window-curtains-mobile.jpg) |
| [Panoramic](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/panoramic-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/panoramic-window-curtains-desktop-opening.jpg) · [Full page](refinement/panoramic-window-curtains-desktop.jpg) | [Opening](refinement/panoramic-window-curtains-mobile-opening.jpg) · [Full page](refinement/panoramic-window-curtains-mobile.jpg) |
| [Corner](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/corner-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/corner-window-curtains-desktop-opening.jpg) · [Full page](refinement/corner-window-curtains-desktop.jpg) | [Opening](refinement/corner-window-curtains-mobile-opening.jpg) · [Full page](refinement/corner-window-curtains-mobile.jpg) |
| [Wraparound](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/wraparound-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/wraparound-window-curtains-desktop-opening.jpg) · [Full page](refinement/wraparound-window-curtains-desktop.jpg) | [Opening](refinement/wraparound-window-curtains-mobile-opening.jpg) · [Full page](refinement/wraparound-window-curtains-mobile.jpg) |
| [Glass façade](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/glass-facade-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/glass-facade-curtains-desktop-opening.jpg) · [Full page](refinement/glass-facade-curtains-desktop.jpg) | [Opening](refinement/glass-facade-curtains-mobile-opening.jpg) · [Full page](refinement/glass-facade-curtains-mobile.jpg) |
| [Triple-height](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/triple-height-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/triple-height-window-curtains-desktop-opening.jpg) · [Full page](refinement/triple-height-window-curtains-desktop.jpg) | [Opening](refinement/triple-height-window-curtains-mobile-opening.jpg) · [Full page](refinement/triple-height-window-curtains-mobile.jpg) |
| [Arched](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/arched-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/arched-window-curtains-desktop-opening.jpg) · [Full page](refinement/arched-window-curtains-desktop.jpg) | [Opening](refinement/arched-window-curtains-mobile-opening.jpg) · [Full page](refinement/arched-window-curtains-mobile.jpg) |
| [Atrium](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/atrium-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/atrium-window-curtains-desktop-opening.jpg) · [Full page](refinement/atrium-window-curtains-desktop.jpg) | [Opening](refinement/atrium-window-curtains-mobile-opening.jpg) · [Full page](refinement/atrium-window-curtains-mobile.jpg) |
| [Stairwell](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/stairwell-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/stairwell-window-curtains-desktop-opening.jpg) · [Full page](refinement/stairwell-window-curtains-desktop.jpg) | [Opening](refinement/stairwell-window-curtains-mobile-opening.jpg) · [Full page](refinement/stairwell-window-curtains-mobile.jpg) |
| [Heritage & Gothic](https://apexcurtains-43nc-8az2uebzd-hamzas-projects-4ef62f35.vercel.app/heritage-gothic-window-curtains?_vercel_share=AfeDGAlNrFFJGVGKaFMJoEbCTFTIg6zj) | [Opening](refinement/heritage-gothic-window-curtains-desktop-opening.jpg) · [Full page](refinement/heritage-gothic-window-curtains-desktop.jpg) | [Opening](refinement/heritage-gothic-window-curtains-mobile-opening.jpg) · [Full page](refinement/heritage-gothic-window-curtains-mobile.jpg) |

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
- Existing sitemap, redirect, specialist, visualiser, workspace and Atelier regression checks are retained in CI. The full required CI suite passed. [Hosted verification](refinement/hosted-checks.json) confirms all eleven pages, mobile diagrams, no detected main-content WCAG A/AA violations, all canonicals and sitemap entries, the Curved consultation handoff, homepage, gallery and original quotation entry.

## Performance

The Curved hero has responsive AVIF sources (38 KB mobile, compared with the previous 251 KB WebP), an early high-priority preload and explicit intrinsic dimensions. Deep images remain lazy and directory links do not prefetch all eighteen destinations. No decorative animation or new dependency was added. Header and architectural hero consultation links now defer planner prefetching; their destination, click tracking and normal navigation are unchanged. This removes four initial background requests and reduces layout work.

The final local Lighthouse run scored **91 performance / 100 accessibility / 100 SEO**, LCP **3.34s**, CLS **0**. The [three sequential hosted mobile runs](refinement/hosted-performance.json) measured LCP **3.277s / 3.372s / 3.285s**: median **3.29s**, with performance **88 / 91 / 89**, accessibility **100** in each run and CLS **0** throughout. The preview session was authorised before each measurement so the share redirect was excluded. These are lab measurements, not field Core Web Vitals.

**The requested sub-2.5s Curved LCP target is not met.** Image delivery and background work are lighter, but that has not produced the required LCP improvement. [Earlier experiments](refinement/performance-checks.json) are retained for transparency; off-screen containment was removed because it did not help. This remains an outstanding performance acceptance item and is not represented as passed.

Vercel intentionally adds `noindex`, and Lighthouse's separate robots fetch encounters deployment protection, lowering its preview SEO score. Local public-build SEO scores 100 and all canonical/schema/sitemap checks pass. No preview indexing or access protection was disabled.

## Release boundary

This is a review candidate, not a production release. The homepage discovery feature is included in the subsequent [homepage stage](homepage/README.md); no merge, production deployment, dashboard work or unrelated development programme is included. The recoverable production baseline is `9e226c24e0a093b61aa8abd6d9b89d82b496d048`. Final review of the homepage, complete collection and outstanding performance requirements is required before publication.
