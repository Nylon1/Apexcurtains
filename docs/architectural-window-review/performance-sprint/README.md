# Architectural collection — performance release candidate

29 November 2026 · Draft PR #58 · Production unchanged

**The approved design and content are frozen. The original simulated-mobile LCP gate remains unmet, although directly throttled Chrome runs are below 2.5 seconds. This candidate requires performance review before merging.**

[Current preview links and final checks in PR #58](https://github.com/Nylon1/Apexcurtains/pull/58)

Performance checkpoint: `ca102e18662e0c47ef8dde309f06581c670c168d`. A final regression correction restores the existing advice reading-room typography by reducing two legacy CSS selectors' specificity; it does not change the homepage or architectural guides. The PR body links the final protected preview and its access expiry. Repository screenshots remain available after preview access expires.

## Focused changes retained

- Scoped colour and legacy collection styles to the components that use them, instead of importing them in every route's root layout.
- Kept the existing room visualiser's styling with its dynamically loaded component. Its controls, layers and enquiry handoff remain intact.
- Replaced the unused former homepage stylesheet import with the exact rules still required by the design-resources disclosure and fabric quiz. The original stylesheet remains available in the repository.
- Restricted Tailwind utility discovery to application, component and library sources. Local audit reports and tooling can no longer inflate production CSS between otherwise identical builds.
- Assigned low fetch priority to lazy, below-hero homepage photography. Hero priority, dimensions, image files, responsive sources and photographic quality are unchanged.
- Lazy-loaded the icon inside the closed app-install dialog. App installation, service-worker registration and offline notices remain available.

No visual redesign, new content, tracking changes, reduced image quality, font substitution or delayed customer controls are included.

## Comparable performance evidence

Approved baseline: `f40e89c63912bd08bc24580bd6af9516b2da13da`. Both versions were built on the same Linux CI runner with the same Node, Chrome and Lighthouse 13.6.0 installation. Each navigation used a fresh Chrome process/profile and cold resource cache. Versions alternated, with three runs per version per page and no concurrent tests or builds. The original Lighthouse simulated-mobile settings are preserved.

| Page | Baseline LCP runs | Candidate LCP runs | Baseline median | Candidate median | Target |
| --- | --- | --- | --- | --- | --- |
| Homepage | 3.103 / 3.179 / 2.806s | 3.091 / 3.032 / 3.246s | 3.103s | **3.091s** | <2.5s — not met |
| Curved | 3.087 / 3.081 / 3.089s | 3.015 / 3.015 / 3.020s | 3.087s | **3.015s** | <2.5s — not met |

First contentful paint improved from 1.518s to 1.364s on the homepage and 1.212s to 1.065s on Curved (medians). Total stylesheet transfer recorded during these runs fell by 8,848 bytes per page: 44,323 → 35,475 bytes on the homepage and 48,698 → 39,850 bytes on Curved. These totals include all styles recorded during a run, not just render-blocking styles.

The LCP improvement is modest, particularly on the homepage; three runs are not enough to claim statistical significance. All twelve runs recorded CLS 0, accessibility 100 and SEO 100. Lighthouse scores do not constitute a full accessibility certification or field Core Web Vitals assessment.

[Exact measurements and settings](linux-measurements.json) · [Original CI comparison and full trace artifact](https://github.com/Nylon1/Apexcurtains/actions/runs/46261153987)

A separate [paired hosted-preview comparison](hosted-measurements.json) used the same Windows machine and Chrome 158, alternating three cold-cache runs per version and page. Authentication was established before the measured navigation; cookies are excluded from the published evidence.

| Hosted page | Baseline LCP runs | Candidate LCP runs | Baseline median | Candidate median |
| --- | --- | --- | --- | --- |
| Homepage | 3.522 / 2.445 / 3.316s | 3.281 / 3.315 / 3.180s | 3.316s | **3.281s** |
| Curved | 3.325 / 3.441 / 3.260s | 3.404 / 3.420 / 3.320s | 3.325s | **3.404s** |

These hosted results also fail the target and do not establish a consistent LCP improvement. CLS remained 0 and accessibility 100 in all twelve hosted runs. Hosted Lighthouse SEO is 61 because the protected preview deliberately prevents indexing and serves a protected robots response; production-build SEO is 100, and the application's canonical, metadata, sitemap and route checks pass. Preview protection was not removed to improve a score.

The performance workflow deliberately fails when either simulated candidate median is at least 2,500ms. Its failure must not be bypassed or described as a successful release check.

### Direct-throttling cross-check

The [second CI run](https://github.com/Nylon1/Apexcurtains/actions/runs/46261960167) repeated both methods on one Linux runner. The application was unchanged; only the measurement script gained an explicit throttling-method option. Chrome-applied network and CPU throttling measures the actual paint under those conditions, whereas Lighthouse's default method models a slower load from an unthrottled trace. These methods must not be combined into one median or compared as before/after improvements.

| Page and method | Baseline runs | Candidate runs | Baseline median | Candidate median |
| --- | --- | --- | --- | --- |
| Homepage — applied | 2.570 / 2.126 / 2.133s | 2.089 / 2.076 / 2.071s | 2.133s | **2.076s** |
| Curved — applied | 2.008 / 1.987 / 1.968s | 1.903 / 1.977 / 1.947s | 1.987s | **1.947s** |
| Homepage — simulated repeat | 2.792 / 3.507 / 3.517s | 2.648 / 3.361 / 3.362s | 3.507s | **3.361s** |
| Curved — simulated repeat | 3.045 / 3.052 / 3.044s | 2.981 / 2.976 / 2.955s | 3.045s | **2.976s** |

[Applied measurements](applied-measurements.json) · [Repeated simulated measurements](linux-repeat-measurements.json)

All six candidate applied runs were below 2.5s, with CLS 0, accessibility 100 and SEO 100. The approved baseline's applied medians were also already below 2.5s; this is not evidence of a dramatic new speed gain. The original simulated gate still fails, including on the hosted previews, so an unconditional performance sign-off is not justified.

The applied Curved trace makes the distinction concrete: its hero completed at approximately 1.829s and painted at 1.977s, while the two largest framework scripts finished around 3.171s and 3.187s. The actual hero paint did **not** wait for those scripts. Further work should validate the hosted release on a fixed mobile device/network and investigate the model's dependency attribution, rather than assuming that all framework startup time blocks the photograph or compressing it again. This sprint does not remove the original gate or redefine the target to select the better result.

This discrepancy is consistent with Lighthouse's [open investigation into non-blocking requests entering the simulated LCP graph](https://github.com/GoogleChrome/lighthouse/issues/17436). That is an inference, not proof that every above-target result is a tooling error. The [official throttling documentation](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md) distinguishes modeled and directly applied runs. Lighthouse 13.6.0 was verified as the latest stable release during the review; the benchmark was not changed to an unreleased version.

## What the traces establish

1. **CSS and initial layout:** route-specific styles were unnecessarily shared. Scoping them reduces transfer and improves first paint. The page still contains substantial shared utility/editorial CSS. Diagnostic off-screen containment and hiding below-fold content reduced layout work but did not meet the LCP budget; these experiments are not shipped.
2. **Render-blocking resources:** CSS remains render-blocking. Whole-site CSS inlining was tested and reverted: it duplicated styles into HTML/RSC, increased document size and did not improve the measured result. Alternative CSS chunking also did not show a useful gain.
3. **Fonts:** the existing self-hosted Geist and Libre Caslon Display fonts, preload behaviour and fallback configuration remain unchanged. Removing preloads worsened first paint. A fallback-font diagnostic did not resolve the LCP gap. Candidate measurements record CLS 0.
4. **Shared startup:** the simulated critical path includes the shared Next.js/React bundles. In the Linux candidate Curved trace, the approximately 72KB compressed framework chunk is the largest script; the unused-JavaScript estimate is mostly framework code, not a newly added third-party widget. Removing application interactivity or arbitrarily delaying framework startup is not an acceptable optimisation.
5. **Above-fold dependencies:** hero sources are present in server-rendered HTML and requested eagerly at high priority. The mobile assets are already approximately 27KB (homepage) and 38KB (Curved). Further compression is not supported by this evidence. In one Linux Curved trace, the hero request completed around 61ms and observed unthrottled LCP was 187ms; Lighthouse's simulated LCP was 3,015ms. Unthrottled observation is not the mobile acceptance result.
6. **Environment:** Windows traces showed significant GPU work. Disabling GPU acceleration reduced observed render delay but did not pass simulated LCP. The repeated Linux results independently confirm that the budget gap cannot be dismissed as a Windows-only issue.
7. **Below-fold processing:** visualiser CSS now follows its existing on-demand component, lazy photography has lower priority, and a hidden dialog icon no longer requests eagerly. Suspense-boundary and native-video-control diagnostics did not produce a useful LCP improvement and were reverted. All installation films retain their controls.

The retained changes are based on the installed Next.js 16.4.6 documentation and [Tailwind's explicit source-detection guidance](https://tailwindcss.com/docs/detecting-classes-in-source-files). [Single-run diagnostic measurements](diagnostics.json) record the rejected experiments; these are not a substitute for the repeated comparisons. Experimental code and diagnostic browser overrides are excluded from the application commit.

## Regression and customer-journey verification

- Production build and TypeScript passed: 216 routes generated. Focused ESLint and `git diff --check` passed.
- Architectural-window (5), architectural enquiry/delivery (8), specialist (9), sitemap (4), redirects (7), web-app (5) and SEO foundation (18) checks passed. [Application CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46261153803) passed.
- [Collection checks](collection/browser-checks.json): library plus all ten guides at 1440, 390 and 320px. No horizontal overflow, broken images or detected WCAG A/AA axe violations. Metadata, canonical URLs, structured data, related links, FAQs and diagram controls were checked.
- [Homepage checks](homepage/browser-checks.json): four discovery families at 1440, 768, 390 and 320px; keyboard selection, print and no-JavaScript content/link visibility passed.
- [Functional checks](collection/functional-checks.json): all ten selected window types reach the editable architectural planner; invalid/default query handling and back/forward preservation passed. Curved, triple-height, stairwell and atrium installation films advanced during actual playback.
- [Enquiry checks](enquiry-checks.json): desktop and mobile guided quotation and architectural planner. Valid uploads, rejected unsupported/oversized uploads, required-field validation, review/edit/back flow, failed-network/server/malformed-response handling, retry, duplicate-submission protection and confirmation passed. Consent-gated counters were checked. Submission endpoints were mocked; **no real customer enquiry or email was sent**.
- [Hosted checks](hosted-checks.json): candidate preview, all eleven routes, images, diagrams, canonicals, sitemap entries, consultation prefill, homepage scenes, print behaviour, gallery and original quotation entry passed.
- [Visual parity](visual-parity.json): comparison of computed typography, positions, sizes, image crops and colours on eight key routes at desktop/mobile widths recorded zero differences from the approved baseline. Opening screenshots below were visually inspected.
- [Deferred component checks](deferred-checks.json): opening the design resources, fabric quiz and room visualiser, changing the voile, following its enquiry handoff, operating curtain/voile demonstrations and playing the homepage film passed at 390 and 1440px. Computed quiz and visualiser styles match the approved version.
- [Legacy CSS-owner checks](css-owner-parity.json): advice and curtain-design guide compared against the approved hosted baseline at 390 and 1440px. This caught a reading-room font/line-height regression from stylesheet ordering. Reducing the legacy heading selectors' specificity restored the shared public typography; all four comparisons then matched. The final production build passed again.

**Existing accessibility finding:** the older, expanded fabric-personality quiz has colour-contrast failures on both the approved baseline and candidate. Exact axe node counts vary across runs; computed text styles and dimensions match. These are recorded in the deferred-component evidence and were not concealed by the architectural checks. The quiz is not redesigned in this performance-only sprint. With that disclosure closed, the tested homepage and deferred visualiser show no axe A/AA violations.

## Desktop and mobile review

| View | Desktop | Mobile |
| --- | --- | --- |
| Homepage opening | [Screenshot](homepage/home-desktop-opening.jpg) | [Screenshot](homepage/home-mobile-opening.jpg) |
| Curved opening | [Screenshot](collection/curved-window-curtains-desktop-opening.jpg) | [Screenshot](collection/curved-window-curtains-mobile-opening.jpg) |
| Shaped discovery | [Screenshot](homepage/shaped-desktop.jpg) | [Screenshot](homepage/shaped-mobile.jpg) |
| Tall discovery | [Screenshot](homepage/tall-desktop.jpg) | [Screenshot](homepage/tall-mobile.jpg) |
| Wide discovery | [Screenshot](homepage/wide-desktop.jpg) | [Screenshot](homepage/wide-mobile.jpg) |
| Curved discovery | [Screenshot](homepage/curved-desktop.jpg) | [Screenshot](homepage/curved-mobile.jpg) |

The [complete approved collection review](../README.md) and its individual guide screenshots remain applicable; the performance changes do not alter their design or content.

## Release boundary

The recoverable production baseline remains `9e226c24e0a093b61aa8abd6d9b89d82b496d048`; the remote main branch was rechecked during this sprint. No merge or production deployment has been performed.

PR #58 stays in draft. The application changes are reviewable, but the requested sub-2.5-second mobile LCP result remains an outstanding release requirement. Final publication approval must follow resolution and review of that requirement, not merely the passing functional checks.
