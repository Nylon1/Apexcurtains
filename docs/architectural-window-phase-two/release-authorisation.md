# Phase 2 release authorisation and baseline

29 November 2026. This record applies only to PR #59 and its approved architectural collection, image corrections and homepage crop refinement.

## User instruction

After the assistant disclosed the failed 2.5-second simulated mobile LCP gate, the user instructed: “Let’s go live after all Pics match their windows”. The user then added “Ensure the homepage has the right visuals as described before” and “Ensure desktop and mobile view is good”.

The release instruction is recorded as authorisation to publish this collection with the previously disclosed performance limitation, conditional on image matching and desktop/mobile review. The assistant explicitly communicated that interpretation before proceeding. This is not a claim that the performance target has passed, and it does not grant an exception to later releases.

## Known limitation retained

The latest completed review-head comparison recorded simulated median LCP of 3399ms home versus 2652ms baseline, and 3011ms Curved versus 3012ms baseline. Applied medians were 2142ms and 1976ms. Earlier identical-application comparisons vary materially. All evidence is retained in the PR and workflow artifacts; no result is changed to success and no benchmark setting or threshold is relaxed. The publication proceeds under the user's release instruction after disclosure.

Physical-phone testing has not been completed because no accessible device or real-device testing account is available. Desktop/mobile browser emulation and responsive checks are recorded as such.

## Image condition

All 38 category photographs are checked against their defining window geometry and context. Two weak legacy cards are replaced with clearly labelled concepts: large rectangular patio glazing and a complete oversized window wall. The Shaped homepage desktop crop is adjusted to retain the apex; the narrow-phone alignment and four-category layout remain. Between 421px and 800px the Shaped and Tall images use a square image area to retain the peak and long drops rather than a shallow crop. Genuine project and material photographs retain their actual provenance and qualified relevance.

See [category-by-category audit](release-image-audit.json), [desktop photograph sheet](release-photo-desktop-0.jpg), [mobile photograph sheet](release-photo-mobile-0.jpg) and the second sheets for the remaining categories. Exact source prompts and generated filenames are in [release image provenance](release-image-provenance.json). These concepts are illustrative and never approved construction drawings or new claims of completed Apex work.

## Recoverable production baseline

Production before this release: commit `36c286d7bbe7dcbd1e36af069fe00c0da46b7275`, deployment `dpl_sCaCqXg7mpwgtyQpqgzHy45MjVLT` (`apexcurtains-43nc-7lyx7ui35-hamzas-projects-4ef62f35.vercel.app`). Remote tag: `codex/pre-phase-two-live-2026-11-29`.

Release uses normal PR merge and the existing Git-to-Vercel production workflow. No branch-protection rule, document control, performance workflow or customer enquiry endpoint is disabled or rewritten. No migrations are required. Retain the baseline deployment for rollback if production verification reveals a material fault.
