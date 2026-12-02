# Apex Journal: next 25 production release

Published 2 December 2026 at 22:58:13 UTC. The [Apex Journal](https://www.apexcurtains.com/advice/the-art-of-dressing-architectural-windows) now contains **50 articles**. The new 25 complete a styling relationship for all 38 window types and add focused colour, fabric and everyday room guidance.

## Release and authorisation

- [PR #64](https://github.com/Nylon1/Apexcurtains/pull/64) merged normally at application head `8a1f5d771c0d7c387fb8244c1fbbba39e202678f`. Production merge commit: `dcdeb65bc28ab2f81ac327d2a70f43fcca7c47ad`.
- Production deployment `dpl_3T4RSfd6Ng9LwfyMGD1nBnLc7Hjm` is READY and serves the established Apex domains. [Deployment evidence](production/deployment.json).
- Exactly 25 Advice records, IDs 43 to 67, were published in one guarded transaction after the compatible renderer deployed. The staging and publication rehearsal left drafts private until release. [Publication receipt](publication-receipt.json).
- The user instructed "Proceed with live deployment" after receiving the completed review and disclosed failed performance results. [Release-specific authorisation and exception](../publication-approval.json). The original gate remains unchanged and failed. This does not authorise future regressions or imply project-specific supplier/engineering certification.
- No existing CMS record changed. The database now has 50 published Journal records. [Integrity evidence](production/cms-integrity.json).

## Live verification

All 50 public URLs return 200 with the expected unique titles, canonical URLs, eight crawlable chapters, Article and breadcrumb structured data, and correct working Open Graph images. All 50 appear in the public Advice sitemap. All 13 newly completed window-guide relationships link back to their article. [HTTP and SEO evidence](production/http-seo-review.json), [all 50 live URLs](article-urls.md).

The 25 new articles and the complete collection passed 52 desktop and emulated-mobile views. No broken content images, horizontal overflow, browser errors or automated WCAG A/AA violations were found. All three comparison states work, window and category filters work, and all 25 articles retain their chapters and comparison controls without JavaScript. The 13 window articles preserve the correct editable prefill; 12 general articles leave the shape unselected. [Browser evidence](production/browser-review.json).

The original guided quotation and architectural planner pass live desktop/mobile file upload, file-error, validation, editing, retry, duplicate-submission and confirmation checks. Separate checks confirm the new Journal attribution survives submission for a window-specific and a general article on both desktop and mobile. All submissions, responses and counters were mocked, so no test enquiries were sent and real mailbox delivery was not tested. [Journey evidence](production-enquiry/browser-check.json), [new attribution evidence](production/attribution-check.json).

Desktop/mobile Journal navigation, homepage overflow, gallery search, the 31-project inventory, motorised filtering, genuine film playback and interactive curtain/voile controls pass. The control test uses the existing accessible combobox names; an initial helper lookup using raw label text was corrected without changing the application. [Site regression evidence](production/site-regression.json).

[Final PR regression CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46988003230) and [production regression CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46989962697) passed. Selected production desktop/mobile screenshots are retained in [production/screenshots](production/screenshots). The complete 25-article review screenshot set and five contact sheets remain available in the [review index](../screenshots.md). No visual redesign was included in release preparation.

## Performance and retained exception

The final-head Lighthouse 13.6.0 simulated-mobile gate [FAILED](https://github.com/Nylon1/Apexcurtains/actions/runs/46988003052). It was not removed, softened or relabelled as passing. Three alternating comparisons per shared route used the original default settings and cold profiles on the same GitHub runner. Every new article was screened once.

| Shared route | Baseline median | Release candidate median |
| --- | ---: | ---: |
| Homepage | 2.734s | 3.026s |
| Curved specialist page | 3.105s | 3.042s |
| Journal collection | 3.279s | 3.266s |
| Existing Curved Journal article | 3.032s | 3.048s |

The new article screening range was 2.420s to 3.334s. Candidate Lighthouse accessibility and SEO scores were 100 throughout. Run-to-run variation is retained alongside the original disclosure; the final comparison does not establish a passing sub-2500ms gate. [Final measurements](final-head-performance-measurements.json), [summary](final-head-performance-summary.json), [original disclosed evidence](../performance-summary.json).

Supplementary before/after measurements of the actual live URLs are recorded separately in [live-performance](live-performance). They use the same Windows computer, Chrome, Lighthouse 13.6.0 default simulated-mobile settings and three fresh-profile runs per shared route, with functional browser tests completed before each measurement phase. They include actual production CMS responses and do not replace the GitHub gate. They are laboratory measurements, not physical-phone tests or field Core Web Vitals.


| Live URL | Before release median | After release median |
| --- | ---: | ---: |
| / | 2.452s | 2.522s |
| /curved-window-curtains | 2.502s | 2.421s |
| /advice/the-art-of-dressing-architectural-windows | 2.507s | 2.495s |
| /advice/styling-curtains-for-curved-windows | 2.527s | 2.539s |

The live homepage and existing Curved Journal article remain just above 2.5 seconds in these samples. The reported shortfall remains part of the retained release exception. All supplementary released samples score 100 for Lighthouse accessibility and SEO. [Before measurements](live-performance/baseline-measurements.json), [after measurements](live-performance/released-measurements.json), [comparison](live-performance/summary.json).

The deployment error/fatal scan returned no matching log groups in the observed release window. [Error scan](production/error-scan.json).

## Boundaries and recovery

Manufacturer-source qualifications, concept/genuine-photo disclosures, actual fabric-sample requirements and project-specific assessment limits remain. No unsupported ratings, testimonials, fixing capacities, motor clearances or fabric-care guarantees were added. All new copy remains free of em dashes.

No Media Studio storage, social account connection, automated distribution, schema/RLS change or other development programme was activated. Narrow transitive dependency fixes address the newly reported critical/high advisories; 12 pre-existing moderate audit findings remain.

Recovery baseline deployment: `dpl_8g4SJgj6MQ5bDxNSRXEu8331q9gP`, commit `582da2c718b62689f3ca48733e100c0fa3f09e63`, Git tag `apex-journal-next25-pre-release-2026-12-02`. The guarded [rollback transaction](rollback-cms.sql) unpublishes only the 25 new records and retains them as drafts. It refuses to overwrite later editorial changes. Restore the retained deployment if required. The original 25 records need no restoration because they were never edited.
