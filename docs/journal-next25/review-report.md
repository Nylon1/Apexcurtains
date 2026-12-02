# Next 25 Journal editions: review handoff

Prepared 2 December 2026. [Draft PR #64](https://github.com/Nylon1/Apexcurtains/pull/64).

Subsequent release instruction: the user has authorised live deployment after receiving this report. See [publication authorisation](publication-approval.json). The original hold and failed measurements below remain unchanged as review evidence. The release does not claim a passing performance gate or project-specific supplier/engineering certification.

## Outcome

AJ-0026 to AJ-0050 are complete review editions in the existing Advice/Journal infrastructure. Thirteen complete the styling relationships for all 38 window types. Twelve cover colour, fabrics, patterns, headings, privacy, samples and practical room coordination. No new public CMS records have been created. Production retains its existing 25 Journal articles.

The review deployment is `dpl_8p5oBuY5XkykE3ZBpQG16VQsXnAZ`, application commit `14ef5a8035c2b13cd54c4b8ab42510fb4573f830`. A seven-day protected preview access link is supplied privately in the review handoff. It is not stored in this repository. Subsequent evidence-only commits do not change the application tested here.

## Evidence

| Check | Result |
| --- | --- |
| Existing live editions | All 25 encoded CMS payload hashes unchanged |
| New draft editions | 25, each with eight original chapters and unique URL/title |
| Hosted article routes | All 25 return 200 with expected canonical, chapters and working hero |
| Internal reading and material links | 74 unique preview links return 200 |
| Reciprocal window links | All 13 specialist pages link to the corresponding new review article |
| Desktop/mobile article and collection views | 52 checked at 1440 x 1000 and 390 x 844; no overflow, broken images or automated WCAG A/AA violations |
| Comparisons | All 75 article states checked in both desktop and mobile contexts; 75 mobile state screenshots included |
| JavaScript disabled | All 25 articles retain eight chapters and usable comparison controls |
| Additional responsive checks | Representative article checked at 320 and 768 pixels |
| Consultation attribution | 13 window prefills; 12 general articles leave shape editable and unselected; all 25 retain the article reference |
| Existing enquiry journeys | Desktop and mobile uploads, file errors, validation, editing, retries, idempotency and confirmation pass with all writes mocked |
| Production boundary | Live collection still contains 25; all 25 new paths return 404 and none appears in the public Advice sitemap |
| CI regression | [SEO Foundation passed](https://github.com/Nylon1/Apexcurtains/actions/runs/46983345725) |
| Hosted authority regression | All nine existing specialist-guidance tests pass, including gallery, homepage, metadata, FAQs and internal fragments |
| Performance gate | [FAILED](https://github.com/Nylon1/Apexcurtains/actions/runs/46983345921); not waived |

The first browser pass identified a multiple-text-node SVG title hydration mismatch. It was corrected in `14ef5a80`, then the complete desktop/mobile/no-JavaScript pass was repeated. The final browser report records zero errors. The invalid first-pass result has not been treated as a pass.

Local rendered authority checks initially failed because the local build deliberately used placeholder Supabase credentials and could not serve database-backed gallery routes. No production code was changed to hide that failure. Hosted checking uses the genuine preview data and an origin-scoped temporary session. All 74 internal destinations, including the relevant genuine portfolio projects, return 200 there.

See [browser results](browser-review.json), [hosted results](hosted-review.json), [authority results](authority-check.txt), [enquiry results](enquiry/browser-check.json), [production boundary](production-boundary.json) and [screenshot index](screenshots.md). Browser emulation and automated WCAG checks do not establish physical-phone or complete assistive-technology coverage. Real mailbox delivery was not exercised; submission writes and counters were mocked.

## Performance and publication hold

Lighthouse 13.6.0 used its unchanged default simulated-mobile settings. Each navigation had a fresh Chrome profile and cold cache. Four shared routes were compared in three alternating runs per version on the same GitHub runner. Each new article also received one screening run. Both builds used the existing review-data mode, so this comparison does not measure production CMS latency.

| Shared route | Current production code median | Candidate median | Difference |
| --- | ---: | ---: | ---: |
| Homepage | 2.646s | 3.188s | +0.541s |
| Curved specialist page | 3.130s | 3.128s | -0.003s |
| Journal collection | 3.297s | 2.647s | -0.650s |
| Existing Curved Journal article | 3.068s | 3.072s | +0.004s |

The 25 new article screening results range from 2.868s to 3.161s. Lighthouse accessibility and SEO scores are 100 throughout these candidate results. Maximum candidate CLS is below 0.000063. These results do not pass the original sub-2500ms LCP gate.

The homepage regression remains unresolved. Diagnostic extracts show equal homepage script transfer bytes (156,517) and stylesheet transfer bytes (34,834) in the first paired run, with the same Oxford hero asset and discovery attributes. That observation does not explain or dismiss the simulated regression, and it is not evidence of equivalent physical-device performance. No benchmark setting, image-quality change or speculative performance optimisation has been used to manufacture a pass.

[Full measurements](performance-measurements.json), [summary](performance-summary.json), [homepage diagnostic extracts](homepage-trace-comparison.json) and [CI traces](https://github.com/Nylon1/Apexcurtains/actions/runs/46983345921) are retained. The earlier release exception has not been applied to this batch. Publication remains on hold pending the editorial/technical review, authorised publication decision and resolution of the performance requirement. A failed baseline is not a pass, and no new performance exception is recorded.

## Technical and media review

Manufacturer references have been rechecked. The governed KS, CS and Shuttle PDFs are unchanged. No new numerical limits, fixing capacities, recess dimensions, clearance values or motor claims are introduced. Historic-building and fabric references remain limited to their stated scope. Project-specific engineering, equipment requirements and supplier confirmation remain separate from editorial styling advice.

The comparison drawings show only the selected plausible arrangement. They do not imply that tracks can follow a vertical arch or that a picture establishes weight capacity, opacity or material composition. Concepts remain labelled. Genuine photographs retain project links and explicit limits where a geometry, orientation or fibre is not documented. Actual product samples remain necessary for colour, drape and care approval.

The existing all-image website-use permission is recorded. Named technical and publication approval for this new batch are pending. No person has been assigned an approval they did not give. The previous 25-article approval is not represented as sign-off for these new texts.

## Scope retained

The approved public design, homepage layout, URLs and existing 25 articles are preserved. No Media Studio storage, social account connection, scheduling, external uploading or new customer-facing publishing feature has been activated. PR #64 remains draft. No merge or production deployment has occurred.
