# Mobile LCP — detailed trace investigation

29 November 2026 · Lighthouse 13.6.0 · Production remains unchanged

**The Curved sub-2.5s mobile LCP target remains unmet.** The latest hosted measurement is 3.261s. This investigation identifies rendering work to pursue; it does not claim that the issue has been fixed. No photographic assets were recompressed in this stage.

## Measurement method

[Machine-readable trace findings](performance-traces.json) · [Hosted comparison results](hosted-performance.json)

Local runs used an optimised production build, Chrome headless and Lighthouse's standard mobile profile. Baseline, warm-browser and JavaScript-blocking controls use the preceding collection build. The final local measurements use the homepage application build `3a76ce30`. The later landscape-framing refinement changes homepage presentation only; its final verification is recorded in the homepage review.

Lighthouse's default **simulated** result models network and CPU slowdown from an unthrottled trace. Its observed trace timing is therefore not the reported mobile score. A separate **DevTools applied-throttling** capture uses live 4× CPU slowdown and request-level network throttling. Its trace and reported metric use the same time base. These methods must not be averaged or substituted for one another. See [Lighthouse's official throttling documentation](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md).

These are lab diagnostics, not real-user Core Web Vitals or a claim about every customer device. Host machine load and individual executions introduce variability.

## Results and controls

| Local scenario | Reported LCP | Observed trace LCP | Interpretation |
| --- | ---: | ---: | --- |
| Collection baseline, simulated mobile | 3.348s | 0.906s | Reproduces the outstanding problem |
| Browser primed on a neutral page, target cache cold | 3.314s | 0.812s | Browser startup alone does not explain it |
| Application JS requests blocked, diagnostic only | 2.269s | 0.854s | Reduces modelled critical-path work; observed paint barely changes, so this does not prove hydration is the sole cause |
| Live DevTools network/CPU throttling | 4.192s | 4.192s | Exposes substantial style/layout work before paint |
| Homepage application build, Curved unchanged | 3.382s | 0.831s | No demonstrated Curved LCP improvement; accessibility 100, SEO 100, CLS 0 |
| Heading balancing disabled in a temporary built-CSS control | 3.298s | 0.651s | Does not meet the target; insufficient evidence to justify changing typography |
| New homepage, local simulated mobile | 3.798s | 0.787s | Performance 88, accessibility 100, SEO 100, CLS 0 |

The JS-blocking control intentionally disables application functionality and is **not a proposed release change**. The heading experiment was restored byte-for-byte after capture. A proxy-based exploratory run was excluded because it changed transfer/compression behaviour and was not a comparable control.

## What the trace shows

The LCP element is the Curved architectural hero image. It is discoverable in initial HTML, high priority and eager, with a responsive AVIF preload. Lighthouse passes all three discovery checks. In the initial unthrottled baseline, the image starts at about 240ms, finishes at 271ms and paints at 906ms: approximately **634ms of element render delay after download**.

The applied-throttling capture is more revealing:

- The image finishes at approximately **1.894s**, but LCP is **4.192s**: **2.299s of element render delay**.
- The initial document task runs from about **1.805s to 3.564s**. It includes **385ms of style recalculation** and **1,240ms of layout**, with 716 layout objects reported.
- A second task at approximately **3.663s** includes another **355ms layout** and **71ms paint** before the LCP frame.
- The two preloaded fonts finish their network requests at approximately **1.653s and 1.833s**; the main stylesheet finishes near **1.773s**. Font availability and subsequent layout should be profiled together, but temporal proximity alone does not establish which rule or component caused each reflow.

This is evidence that image completion is not the final obstacle. It is not evidence for a universal CSS fix or for deleting all client components. [Google's LCP guidance](https://web.dev/articles/optimize-lcp) describes element render delay and why a faster image transfer can leave total LCP unchanged.

## Hosted homepage comparison

Three fresh-browser mobile runs alternated between the preceding collection preview and the new homepage preview, with resource caches cold. Authorisation was established beforehand so a deployment-protection redirect was not measured. No authentication cookies are included in the published evidence.

| Preview | LCP runs | Median |
| --- | --- | ---: |
| Previous homepage (`b60b5c76`) | 3.226s / 3.238s / 3.251s | **3.238s** |
| New homepage (`3a76ce30`) | 3.382s / 3.296s / 3.285s | **3.296s** |

The median difference is **+58ms (approximately 1.8%)**. This small sample does not establish a statistically reliable regression or improvement. Every run recorded CLS 0 and accessibility 100. The separate hosted Curved check measured **3.261s**, performance 85, accessibility 100 and CLS 0. The sub-2.5s acceptance requirement remains open.

A final hosted homepage check after the landscape-framing refinement (`5f9f67ea`) measured **3.276s LCP**, performance **86**, accessibility **100** and **CLS 0**. It is recorded separately from the paired comparison rather than replacing a slower earlier result.

## Remaining performance work

Prioritise initial style/layout and font-driven reflow under applied throttling, followed by attribution of the shared application startup and hydration costs. Isolate above-fold layout from deep guide content in controlled experiments, and retain a change only if repeat measurements improve LCP while preserving diagrams, navigation, enquiry functionality, accessibility and stable layout. The heading-balance control did not establish that improvement. Earlier off-screen containment experiments also failed to establish a useful improvement and were removed.

No further image compression, removal of crawlable content, disabled controls or delayed customer interactions is justified by this evidence. Final performance approval remains outstanding.

## Inspect the captures

Download and decompress a `.trace.json.gz` file, then load the resulting JSON in Chrome DevTools → Performance. These are local traces without preview credentials. Event durations can overlap; do not sum nested events as exclusive CPU time.

- [Baseline](traces/baseline.trace.json.gz)
- [JS-blocking diagnostic](traces/no-hydration.trace.json.gz)
- [Applied network/CPU throttling](traces/applied-throttling.trace.json.gz)
- [Homepage build — Curved](traces/final-curved.trace.json.gz)
- [Temporary heading-wrap control](traces/heading-wrap-control.trace.json.gz)
