# Apex Journal website release candidate

30 November 2026. Website-only PR #63, runtime candidate `34970ebcb07394a9f541587f2c42b5708fbc81dd`.

## Recommendation

The website implementation is ready for publication subject to an explicit performance decision. Do not merge or publish while the failed mobile LCP gate is unresolved. The named technical and image-use approvals are recorded, and no additional rights approval is outstanding.

The unchanged Lighthouse gate failed. No exception is assumed from “Proceed” or from an earlier architectural release. A release exception would accept the measured results below for this website-only candidate, retain the original target and failed result, and require production verification after deployment. Alternatively, hold this release for focused performance work without changing its approved editorial design.

## Comparative mobile performance

Lighthouse 13.6.0 with unchanged simulated mobile throttling, fresh profiles and sequential runs on one GitHub runner. Production-baseline and candidate builds used the same environment. Existing routes, the landing and the Curved article were measured three times; each remaining article received a single screening run.

| Page | Baseline median LCP | Candidate median LCP | Difference |
| --- | ---: | ---: | ---: |
| Homepage | 2.947s | 3.171s | +0.224s, 7.6% |
| Curved Window Curtains service | 2.962s | 3.121s | +0.160s, 5.4% |
| Apex Journal landing | Not applicable | 3.289s | New presentation |
| Curved Journal article | Not applicable | 3.069s | New article |

The other 24 article screenings ranged from 2.958s to 3.178s. Every candidate route exceeded the original target of less than 2.5 seconds. A failing baseline is not a passing candidate. All measured candidate pages scored 100 for automated Lighthouse accessibility and SEO; maximum CLS was below 0.001. These scores do not establish complete accessibility or search performance.

The article fixtures were identical to the prepared CMS editions. This laboratory comparison does not measure production CMS latency, physical-phone performance or field Core Web Vitals. No physical device was available. Reports, network logs and traces are retained in the [performance workflow artifact](https://github.com/Nylon1/Apexcurtains/actions/runs/46365475540). The [route summary](performance-summary.json) and [every measurement](performance-measurements.json) are retained with this release.

## Passed checks

- Production build, TypeScript, targeted lint, three Journal CMS publication tests and the SEO/regression workflow.
- All 25 articles and the collection on desktop and emulated mobile: 52 views, no broken content images, overflow or detected WCAG A/AA violations in the article content.
- Comparison states, server-rendered filters, mobile Journal navigation, no-JavaScript article content and editable consultation handoffs.
- Six representative full documents including navigation and footer: no detected WCAG A/AA violations. All 92 unique internal article destinations returned successfully.
- Responsive checks from 320px to 1920px.
- CMS source hashes, private draft visibility and retained authorised-editor access.
- Atomic publication transaction rehearsal with rollback; the original apex article is still unchanged and 24 new records are still unpublished.
- Production mode ignores the local fixture flag. No Media Studio API, storage activation, social connection, account schedule or external publisher is included.

The existing repository-wide lint step remains an explicitly non-blocking legacy audit in the established CI workflow. Its status is not presented as a new clean repository-wide lint result. No dependencies were changed.

## Review and recovery

[Hosted desktop and mobile screenshots](hosted/screenshots), [hosted browser results](hosted/website-browser-review.json), [full-document and link results](full-page-and-links-review.json), [responsive results](responsive-review.json) and [all 25 planned URLs](planned-urls.md) are included.

Production deployment `dpl_H5aNdfUgQhaS16cMDuByUPRXNC3X` and the original apex CMS snapshot are retained as recovery baselines. The guarded publication and rollback SQL are prepared. Production website code and public article inventory remain unchanged. The draft-visibility RLS correction and unpublished CMS staging are the only live preparatory data changes.

After an authorised release, verify all 25 public URLs, actual CMS content, navigation, photographs, consultation links, comparison controls, sitemap entries, metadata, structured data and desktop/mobile rendering. Retain production measurements and report any remaining limitations. PR #62 stays draft and all Media Studio activation remains separate.
