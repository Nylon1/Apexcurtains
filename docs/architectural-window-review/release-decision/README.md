# Release decision — PR #58

29 November 2026. Performance optimisation is frozen. Production is unchanged.

**Latest update — quiz removed:** at the user's request, the fabric-personality quiz, its homepage disclosure, lazy-loading wrapper and dedicated contrast styles have been removed. The previous quiz screenshots and measurements below are retained as historical evidence. Build/TypeScript and focused ESLint pass; [removal checks](quiz-removal.json) confirm the quiz is absent and the remaining design resources, architectural category tabs, consultation links and resource accessibility work at 390px and 1440px. No performance improvement is claimed from this removal; earlier timing evidence identifies the application version measured. Physical-device validation and publication approval remain outstanding, and the performance gate is unchanged.

Application candidate: `79a0a028d246939a795efd34cc95eeb167de29f7`. Production baseline: `9e226c24e0a093b61aa8abd6d9b89d82b496d048`.

[Preview](https://apexcurtains-43nc-74zk9u0vo-hamzas-projects-4ef62f35.vercel.app/?_vercel_share=lB2oCRoS5ycVcusyYIYJiXB7zTB9lIxz) · [PR #58](https://github.com/Nylon1/Apexcurtains/pull/58) · [Earlier regression and performance report](../performance-sprint/README.md)

Preview share access expires 30 November 2026. The approved photographic assets, content and architectural layouts have not changed. No further speculative performance changes are included.

## Physical-device evidence: outstanding

No physical phone browser is accessible through the installed tools. Android platform tools are absent, no Android debugging interface is connected, and no real-device cloud testing service is configured. A present Samsung Bluetooth entry is not an accessible browser test device. A request for a connected Android device or an existing real-device testing account is pending.

**The requested real-device comparison is not complete.** Desktop Chrome mobile emulation and CPU/network throttling are lab evidence, not a physical-phone test. They must not be relabelled as real-device results.

The new `/curved-window-curtains` URL returns HTTP 404 on production. Comparing that error page's LCP against the candidate guide would be misleading. The valid before/after comparison is the homepage; Curved requires a standalone candidate assessment.

### Physical-device comparison protocol

Record device model, OS/browser versions, connection type, date/time and candidate commit. Use the same physical phone, browser, orientation, network, battery/power mode and consent state for both sites. Disable battery-saving mode, close unrelated applications, allow the device to cool and exclude Vercel authentication from timed navigations.

Run at least five alternating cold-cache homepage navigations per version, then five candidate Curved navigations. Clear site cache/storage equivalently before each cold run; record warm visits separately. Capture actual LCP/CLS and a trace or screen recording where supported. Report all runs, median and range, including failed runs with their reason; do not discard slower results. Exercise menu navigation, discovery categories, diagrams, consultation and gallery on that phone after timed tests. Do not submit a live customer enquiry.

## Fabric quiz: isolated accessibility correction

The only application change in this review adds a scope class and two text-colour rules to the existing quiz. Primary text is opaque ivory; secondary text is opaque pale green on the existing dark surfaces. Fonts, sizes, layout, questions, results and interactions are unchanged. This prevents low-opacity text and inherited page colours from reducing contrast.

[Automated evidence](quiz-accessibility.json) covers all five questions and the result at 390px and 1440px: no detected WCAG A/AA axe violations after each transition settles. Retake works. [Mobile screenshot](quiz-mobile.png) · [Desktop screenshot](quiz-desktop.png). Transient animation opacity is allowed to settle before contrast evaluation; the animation itself was not changed. Manual visual inspection confirms readable text. This is not a full assistive-technology certification.

Production build/TypeScript and focused ESLint pass. The [final hosted checks](hosted-checks.json) pass all eleven collection routes, images, diagram state changes, canonical URLs, sitemap entries, consultation prefill, homepage navigation and print output, gallery and guided-enquiry entry. Previous desktop/mobile upload, validation, retry and mocked-delivery checks remain applicable because enquiry code is unchanged.

## Why the two LCP methods disagree

Lighthouse's default simulation models a slow network and CPU from an unthrottled recording. The `devtools` method applies network and CPU throttling while Chrome actually loads the page. They are distinct methods with fixed presets; their samples cannot be pooled. See [official Lighthouse documentation](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md).

In the earlier applied Curved trace, the image finished at approximately 1.829s and painted at 1.977s. The two largest framework scripts finished near 3.171s and 3.187s. This shows that the actual hero paint did not depend on those scripts finishing. The simulated graph nevertheless includes shared framework startup in its critical path. Windows GPU work also affects the observed trace, but repeated Linux results show that this is not solely a Windows issue.

This pattern is consistent with Lighthouse's [open investigation into fast-finish request over-inclusion](https://github.com/GoogleChrome/lighthouse/issues/17436). It is a supported hypothesis, not proof that every slow result is a simulator bug. The current stable Lighthouse version remains pinned at 13.6.0. No benchmark setting, framework-loading behaviour or image quality was changed to obtain a passing score.

## Final comparative evidence

The [live production-versus-preview lab comparison](production-comparison.json) uses Windows Chrome 158, Lighthouse 13.6.0, each method's unchanged mobile presets, three alternating cold-profile runs per site, no concurrent local browser/build work, and preview authentication established before timing. This is a geographically shared hosted comparison, with network/server variability, not an isolated device benchmark. It does not prove statistical significance or a physical-phone experience.

| Method and page | Production runs | Candidate runs | Production median | Candidate median |
| --- | --- | --- | --- | --- |
| Simulated — homepage | 2.899 / 2.450 / 2.352s | 3.386 / 3.267 / 3.258s | 2.450s | **3.267s** |
| Applied — homepage | 4.251 / 4.046 / 3.940s | 4.217 / 4.192 / 4.271s | 4.046s | **4.217s** |
| Simulated — Curved | No equivalent; 404 | 4.034 / 3.359 / 3.336s | Not applicable | **3.359s** |
| Applied — Curved | No equivalent; 404 | 4.709 / 4.874 / 4.383s | Not applicable | **4.709s** |

The homepage candidate median is approximately 817ms slower under simulation and 171ms slower under applied throttling in this sample. Those are material comparative findings; the smaller applied difference does not erase the simulated regression. Candidate CLS was 0 in every run. Production CLS was 0–0.0003. All tested candidate lab openings received accessibility 100. Protected-preview SEO scores are affected by intentional noindex/robots protection; application SEO integrity is verified separately.

The [final application CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46265426342) independently compares the previous approved architectural branch with the candidate on Linux localhost, not the live production website:

| Method | Homepage approved branch → candidate | Curved approved branch → candidate |
| --- | --- | --- |
| Simulated | 3.496 → **3.346s** | 3.039 → **2.963s** |
| Applied | 2.162 → **2.066s** | 1.960 → **1.889s** |

[CI simulated samples](ci-simulated.json) · [CI applied samples](ci-applied.json). Direct-throttling CI passes; the original simulated gate fails. [Final functional/SEO CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46265426340) passes. These results show improvement over the approved branch checkpoint, but they cannot be substituted for the live production comparison above. Linux localhost, Windows hosted lab, and physical-phone results must remain distinct. In particular, the earlier below-2.5s Linux results do not establish that the hosted release meets that target.

## Recommendation and proposed performance exception

The approved visual/customer journey, responsive presentation, functional reliability and SEO structure support continuing toward release. The isolated quiz correction resolves the documented contrast issue. However, physical-device validation remains incomplete, hosted lab medians exceed 2.5s under both methods, the candidate homepage is slower than production in this sample, and the original simulated LCP gate has not passed. **Recommendation: retain draft status and hold production publication. An immediate exception is not recommended on the current evidence.**

If physical-device results support an acceptable customer experience, the following exception is prepared for authorised approval:

> Approve a one-release exception for application commit `79a0a028d246939a795efd34cc95eeb167de29f7` in PR #58, accepting the failed simulated-mobile LCP gate, the hosted homepage's measured slowdown relative to production, and the above-target hosted applied results, after reviewing the completed physical-device comparison and functional, accessibility and SEO evidence. This does not declare the test passed, remove its threshold, or authorise an ongoing exemption. Record the approver, decision, accepted measurements and date before release. Any merge that requires overriding a protected check needs separate explicit authorisation; this text does not perform or authorise that override.

Exception status: **proposed, not approved**. Physical-device evidence: **pending**. Release authorisation: **pending**. The workflow and gate remain unchanged. No bypass, merge or production deployment has occurred.

After a separately authorised release, verify the live pages and enquiry pathways and retain the production baseline for recovery. Actual field Core Web Vitals, if available through existing reporting, should be reviewed separately; lab results do not establish the visitor population's 75th-percentile experience. No new analytics collection is introduced.
