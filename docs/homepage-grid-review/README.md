# Homepage photographic grid correction

29 November 2026. The user reports the old layout is still visible and requests all categories on the home screen in a grid of four or six groups. This supersedes the earlier four-tab interpretation.

The homepage now presents six photographic groups: Shaped & Geometric, Tall & Multi-Level, Wide & Expansive, Curved & Multi-Angle, Heritage & Period and Architectural Spaces. All 38 existing window destinations appear once as visible, crawlable direct links beneath the groups. The photographic group links open the relevant existing library filter; invalid filters fall back to All. Existing page URLs, canonicals, enquiry systems and technical guide content are preserved.

The feature is a server component with no tabs or added client dependency. Images load lazily at responsive sizes. A mobile network trace showed the small cards choosing the smallest available 768px concepts; 480px derivatives now cover that use at the existing AVIF quality setting, with the full-size variants retained for larger displays. Oxford is genuine Apex work; the other five images reuse the existing geometry-specific concepts and are explicitly labelled as AI-generated, not Apex installations. No Google image is republished without rights.

## Validation

- Production build and TypeScript pass.
- SEO foundation, architectural route/source and Phase 2 checks pass.
- Browser checks at 320, 390, 450, 768, 1024, 1440 and 1920px: six groups, all 38 direct links visible, matching loaded photography and no horizontal overflow.
- Six family links select the corresponding library filter; search, reset and invalid-family fallback work; canonical remains /window-types.
- All 38 homepage guide links remain visible with JavaScript disabled.
- Axe reports no violations within the new homepage section at all seven widths.
- Existing whole-homepage accessibility finding outside the changed section and the recorded simulated-LCP limitation are not represented as resolved.

Desktop, tablet and mobile screenshots and results are alongside this file. Physical-phone testing is unavailable; these are browser viewport checks.

## Release scope

This is the requested correction to the authorised homepage release, through an isolated branch and normal pull request. No performance threshold or workflow is removed or relaxed. Previous production 7387e6bd993599fa17ced2dff83cb06cb8580b44 and deployment dpl_FJdcVUzofLn9j6YNmAdGqykWuuBa remain a recoverable baseline. Performance comparison and final preview/live results will be recorded in the pull request before completion.
