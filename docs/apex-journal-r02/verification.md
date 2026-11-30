# R02 verification record

Review candidate only. Production baseline remains main commit `b37b28ef4b697f6baed9bcb8f8dc2000244443c5`, Vercel deployment `dpl_H5aNdfUgQhaS16cMDuByUPRXNC3X`. No production deployment, CMS write, schema activation or social connection was made.

## Local validation

- Optimised Next production build and TypeScript checks passed.
- Scoped ESLint checks passed with no new findings.
- All 15 Journal checks passed, covering original governance plus the 125 R02 proof dimensions and fingerprints, concept-specific captions and alt text, source provenance, download packages and operational counts.
- All 18 SEO foundation checks passed.
- Architectural route and enquiry context checks passed, five tests.
- Architectural enquiry, uploads, provider rejection and duplicate-submission protection checks passed, eight tests. Email delivery was mocked in tests; no live enquiry was submitted.
- Installable-app and private-cache regression checks passed, five tests.
- Browser screenshots and checks are recorded in [browser-review.json](browser-review.json). The five articles, collection and eight Studio views are covered on desktop and mobile. Native comparison controls, explanatory SVGs, editable consultation prefills and no-JavaScript reading are exercised.
- The 25 concept ZIPs returned valid ZIP responses with private/no-store headers. Additional 320 px and 768 px checks recorded no horizontal overflow. With VERCEL_ENV=production, the local review sandbox redirected to login and the private API and package endpoint returned 401 even when the local demo flag was set. Invalid concepts are rejected. Anonymous access to the actual business Journal API is denied.

## Review boundaries

The 125 proofs are review assets, not approved publications. No business analytics data was fabricated or accounts connected. Source labels distinguish genuine project photographs, supplier references and generated concepts. R01 files are retained unchanged.

Axe checks cover WCAG A/AA rules inside each page's main region. They do not constitute a full manual accessibility certification. Browser mobile emulation is not a physical-phone test. No claim of real-device testing is made.

The existing architectural Lighthouse performance gate and documented release exception are unchanged. This PR does not remove or relax them. R02 comparison photography is below the fold and lazy-loaded; no dependency was added. The first complete 30-navigation comparison is retained in [performance-before-priority.json](performance-before-priority.json). A small low-fetch-priority adjustment was then applied to new below-fold images only. The follow-up results and their limits are reported below. No image compression, visual redesign or benchmark-setting changes were introduced.


## Protected review preview and CI

Application commit `c70319305ca484e56e0e388753265772e73baf28` is deployed to the preview environment only, deployment `dpl_AGkwTxKE5sf1nJkJag2eynznjSky`.

- [Media Studio review sandbox](https://apexcurtains-43nc-9xscvon92-hamzas-projects-4ef62f35.vercel.app/admin/journal/demo?_vercel_share=5riH0acbfrTBOCfTYTXeafUAFZPuAG05)
- [Five-story collection](https://apexcurtains-43nc-9xscvon92-hamzas-projects-4ef62f35.vercel.app/advice/the-art-of-dressing-architectural-windows?_vercel_share=5riH0acbfrTBOCfTYTXeafUAFZPuAG05)
- [CI run](https://github.com/Nylon1/Apexcurtains/actions/runs/46326236224): passed. This includes the full existing SEO Foundation regression workflow and production build. The existing nonblocking baseline lint audit remains configured separately; scoped R02 lint has no findings.

The protected share links expire on 30 November 2026 at 23:00 UTC. They do not activate a production route or grant access to the private business store. The demo is a local-browser review sandbox. Use only sample material.

## Comparable mobile loading evidence

The initial comparison contains 30 navigations, three runs for each edition of all five articles. A follow-up contains 15 new R02 navigations after the loading-priority change, retaining the same 15 R01 baseline observations. The second phase was not interleaved with a fresh R01 control. Both raw datasets are retained; no results were discarded.

Settings were unchanged: installed headless Chrome, 390 x 844 viewport, DPR 2, 4x CPU throttling, 150 ms latency, 1.6 Mbps download, 750 Kbps upload, fresh browser contexts and disabled HTTP cache. Each context first obtained its Vercel share cookie through its review sandbox. Each article was observed through load plus 4.5 seconds without scrolling. This is a repeatable lab comparison, not a physical-phone measurement, CrUX field result or Lighthouse simulated score.

| Article | R01 median LCP | R02 initial median | R02 follow-up median | Follow-up range |
| --- | --- | --- | --- | --- |
| AJ-0001 | 3.656 s | 3.488 s | 4.120 s | 3.388 to 4.576 s |
| AJ-0002 | 3.552 s | 3.620 s | 3.528 s | 3.340 to 3.684 s |
| AJ-0003 | 3.384 s | 3.712 s | 3.524 s | 3.432 to 3.688 s |
| AJ-0004 | 3.432 s | 3.428 s | 3.384 s | 3.340 to 3.612 s |
| AJ-0005 | 3.416 s | 3.672 s | 3.380 s | 3.328 to 3.460 s |

All 45 observed navigations recorded zero layout shift. R02 transferred approximately 35 to 52 KB more initial resources per article in these runs. The added photography remains lazy-loaded with low fetch priority; hero assets and photographic quality are unchanged.

The follow-up does not establish an overall speed improvement. Four article medians were within 0.14 seconds of R01; the apex follow-up varied considerably and its median was 0.464 seconds slower than the retained R01 baseline. No 2.5-second LCP pass or new performance exception is claimed. The raw data is in [performance-comparison.json](performance-comparison.json) and [the original comparison](performance-before-priority.json).

Recommendation: ready for visual and editorial review, with loading variability retained as a release-review item. Before public issue, confirm mobile loading under an agreed repeatable release benchmark and on a physical phone where available. The original architectural homepage and Curved service-page performance workflows are unchanged and remain scoped to their existing PRs, so their skipped status on PR #62 is not a performance pass. The previous architectural exception does not authorise a new regression. No further optimisation programme or design change was started.


## Deployed preview verification

[preview-verification.json](preview-verification.json) records successful checks of all five deployed articles, all five creative selectors and all 25 downloadable concept packages. Images decoded without missing assets; canonical URLs matched the established production URLs; native keyboard comparison controls worked; mobile pages had no horizontal overflow. The actual private Journal API returned 401 to the anonymous review session. No browser errors were recorded. The preview sets noindex headers. No enquiry, account connection, database activation or publishing submission was made.
