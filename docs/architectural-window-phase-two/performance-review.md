> Publication update: the user has subsequently instructed go-live after image matching and desktop/mobile verification. See [release authorisation and retained performance exception](release-authorisation.md) and [image audit](release-image-audit.json). The original benchmark results below are preserved; they have not been converted into a pass.

# Phase 2 performance review

29 November 2026. Candidate `b07ba0427d039d4f60a8704c8ded53d7df2d67ff`; launched Phase 1 baseline `36c286d7bbe7dcbd1e36af069fe00c0da46b7275`.

[Final workflow and complete traces](https://github.com/Nylon1/Apexcurtains/actions/runs/46274470040). Summary and all measurement rows are permanently retained under [performance-final](performance-final/). The downloadable workflow artifact retains the Lighthouse reports, network logs and traces for 30 days. This report does not describe physical-device or field Core Web Vitals measurements.

## Comparable release measurements

Same Linux runner, Chrome and Lighthouse 13.6.0; three cold-resource-cache navigations per page/version/method, alternating baseline and candidate. Applied throttling is diagnostic only. No settings were changed to manufacture a passing score.

## Simulated mobile — unchanged release gate

| Page | Baseline median | Candidate median | Difference | Target |
|---|---:|---:|---:|---:|
| home | 3390ms | 3031ms | -358ms (-10.6%) | <2500ms |
| curved | 3010ms | 3009ms | -1ms (-0.0%) | <2500ms |

## Applied throttling — diagnostic

| Page | Baseline median | Candidate median | Difference | Target |
|---|---:|---:|---:|---:|
| home | 2127ms | 2119ms | -8ms (-0.4%) | <2500ms |
| curved | 2015ms | 1983ms | -32ms (-1.6%) | <2500ms |

**Simulated gate: NOT MET. The workflow correctly remains failed; no exception has been applied.**

## Trace-led Phase 2 correction

The first complete comparison, retained under [performance-before-isolation](performance-before-isolation/), returned simulated medians of 3360ms (home) and 3125ms (Curved), versus 3244ms and 2970ms for baseline. Applied medians were 2082ms and 1957ms, versus 2113ms and 1941ms.

Network inspection identified about 4KB of additional compressed illustration code on Curved. Phase 2 drawings now have their own client wrapper around shared controls; established guides retain the original geometry code. A further browser trace found automatic library prefetch from the breadcrumb, so that prefetch is deferred until navigation. The link and server-rendered library content remain intact. A final browser assertion checks both home and Curved for the absent Phase 2 drawing dictionary after hydration. Curved now loads nine initial scripts rather than ten. No photography, typography, customer functionality or benchmark settings were changed.

Lighthouse's simulated result is modelled from the navigation trace; applied throttling measures a separately throttled navigation. They are different measurements, so a favourable applied result does not satisfy the simulated gate. Small median changes and the baseline's own failing score do not establish an exemption or prove unchanged customer field performance. All individual runs remain available for review.

## New-page screening

[Per-page Lighthouse screening](page-performance-screening.json) records one simulated mobile run for each of the twenty new guides and the expanded library on the local Windows production build. This is supplementary screening, not a repeated Linux baseline comparison or a replacement release gate. Personal desktop processes are outside test control. No dedicated QA browsers or builds ran concurrently with this screening.

| Guide | LCP | Accessibility | SEO |
|---|---:|---:|---:|
| trapezoidal | 3455ms | 100 | 100 |
| circular | 3459ms | 100 | 100 |
| half-moon | 3282ms | 100 | 100 |
| polygonal | 3488ms | 100 | 100 |
| sawtooth | 3341ms | 100 | 100 |
| mezzanine | 3258ms | 100 | 100 |
| clerestory | 3255ms | 100 | 100 |
| industrial-conversion | 3352ms | 100 | 100 |
| penthouse | 3450ms | 100 | 100 |
| split-level | 3284ms | 100 | 100 |
| courtyard | 3357ms | 100 | 100 |
| orangery | 3354ms | 100 | 100 |
| glass-box-extension | 3334ms | 100 | 100 |
| retractable-glass-wall | 3605ms | 100 | 100 |
| pivot-door | 3267ms | 100 | 100 |
| bow | 3528ms | 100 | 100 |
| oversized-bay | 3250ms | 100 | 100 |
| palladian | 3268ms | 100 | 100 |
| georgian-sash | 3268ms | 100 | 100 |
| dormer | 3109ms | 100 | 100 |
| library | 4160ms | 100 | 100 |

## Release recommendation

The collection is available for technical and visual review; it is not authorised for production. The original simulated LCP gate must be resolved or an explicit new performance exception approved before merge. The prior PR #58 exception does not apply to Phase 2. Physical-phone testing remains outstanding because no connected equipment or real-device testing service is available in this environment. Do not present responsive emulation as a completed physical-device test.
