# Architectural Window Library & Curved reference

**Review edition · 29 November 2026 · Production unchanged**

This is the first approval stage of the ten-page expansion. Review the library, the complete Curved page and its shared components before authorising the other nine guides. The main homepage feature is deliberately deferred until all ten pages are approved and ready.

## Hosted preview and pull request

[Draft PR #58](https://github.com/Nylon1/Apexcurtains/pull/58) · application commit `c64a45a9f53cf55ed3496789102ebff330315be5`.

- [Open the Architectural Window Library preview](https://apexcurtains-43nc-3uvft0a95-hamzas-projects-4ef62f35.vercel.app/window-types?_vercel_share=dj7LJirb3C0yKUkGxb9dhzWh9qsjr04d)
- [Open the Curved Window Curtains preview](https://apexcurtains-43nc-3uvft0a95-hamzas-projects-4ef62f35.vercel.app/curved-window-curtains?_vercel_share=dj7LJirb3C0yKUkGxb9dhzWh9qsjr04d)

The temporary review link was verified in a fresh browser without a Vercel login and expires **30 November 2026 at 08:47 UTC**. Existing deployment protection remains enabled. Screenshots below remain available after the share link expires.

All GitHub CI steps passed for the application commit, including repository lint, production build, healthcare, Atelier, enquiry, SEO and regression suites: [CI run](https://github.com/Nylon1/Apexcurtains/actions/runs/46248959651). Vercel preview status is Ready. No merge or production deployment was performed. The production baseline remains `9e226c24e0a093b61aa8abd6d9b89d82b496d048`.

## Review material

- [Existing-resource audit, individual category research and technical boundaries](audit-and-research.md)
- [Manufacturer source verification and hashes](source-verification.json)
- [Photography, concept imagery and drawing provenance](asset-provenance.md)
- [Live-site audit evidence](live-audit.json)
- [Responsive, accessibility, metadata and no-JavaScript checks](browser-checks.json)
- [Planner, film and internal-link checks](functional-checks.json)
- [Hosted preview, canonical and enquiry-context verification](preview-verification.json)
- [Hosted mobile accessibility and interaction checks](hosted-browser-checks.json)
- [Mobile Lighthouse lab results](performance-checks.json)

| View | Desktop | Mobile |
| --- | --- | --- |
| Architectural Window Library | [Opening](library-desktop-opening.jpg) · [Full page](library-desktop.jpg) | [Opening](library-mobile-opening.jpg) · [Full page](library-mobile.jpg) |
| Curved Window Curtains | [Opening](curved-desktop-opening.jpg) · [Full page](curved-desktop.jpg) | [Opening](curved-mobile-opening.jpg) · [Full page](curved-mobile.jpg) |
| Interactive curved plan | [Diagram](curved-desktop-diagram.jpg) | [Diagram with readable numbered key](curved-mobile-diagram.jpg) |
| Existing live directory | [Before](live-library-desktop.jpg) | [Before](live-library-mobile.jpg) |

## What changed

The established `/window-types` URL now presents a visual architectural directory with Shaped, Tall, Wide and Curved filters. All 18 entries and their links are present in server-rendered HTML. Nine dedicated future guides are explicitly marked in preparation and lead to named existing guidance, not empty new routes.

`/curved-window-curtains` is the complete reference: a labelled concept interior, substantial original guidance, interactive open/closed/one-way plan, structural/layer section, official Forest references, genuine Norwich material detail, existing motorised-voile film, FAQs and consultation. The concept is not presented as Apex project evidence. Existing portfolio records are reused.

The consultation CTA carries `window=curved` into the existing editable planner shape field. Unknown or repeated query values are ignored. Existing upload validation, privacy, consent, enquiry delivery and idempotency are retained. No new mandatory questions, data store or analytics events were introduced.

## Validation

- Production build and TypeScript passed after removing stale cross-branch generated types from the build path; those files were preserved outside the repository.
- Focused ESLint passed on changed application/components/data/tests.
- Architectural-window tests: 4 passed, including safe query handling, existing enquiry validation and source provenance.
- Existing architectural enquiry/delivery tests: 8 passed.
- Existing sitemap tests: 4 passed; SEO foundation: 18 passed; specifier integrity: passed.
- Existing legacy redirects: 7 passed; visualiser: 11 passed.
- Existing specialist regression: all 9 passed against a fresh local production server, including rendered authority pages, homepage links, FAQ/schema parity and image references.
- Browser checks at 1440, 390 and 320 pixels: no horizontal overflow, broken main-content images or JavaScript errors; no detected WCAG A/AA axe violations in either page's main content. Automated checks do not replace assistive-technology review.
- JavaScript disabled: all 18 directory links and all six Curved FAQs remain available.
- Mocked planner submission verified prefill, step navigation, customer editing and the final request body. No live enquiry was sent.
- Existing film playback confirmed, with 720-pixel source width and advancing playback time. Curved-page internal links returned HTTP 200.

The shared React components were reviewed using the Vercel React best-practices checklist: static editorial content stays on the server; only the filter and plan interaction use local client state; stable keys, native buttons, named SVGs, visible focus and reduced-motion handling are retained. The hero is an optimised 251 KB WebP; other imagery is lazy loaded and film preload is disabled.

Mobile Lighthouse: library **99 performance / 100 accessibility / 100 SEO** on the local production build, LCP 1.1 seconds and CLS 0. The final Curved preview scored **90 performance / 100 accessibility**, LCP 3.2 seconds, TBT 170 ms and CLS 0. The 3.2-second LCP is above the 2.5-second good threshold and remains a loading consideration for release; these are single lab runs, not field Core Web Vitals. The preview SEO score is 69 solely because Vercel deliberately blocks preview indexing; the local public-build SEO score was 100. Hero fetch priority and responsive sizing were improved after the initial run. No preview indexing protection was removed.

## Approval boundary

Approve the Curved reference's visual quality, content depth, technical qualifications and mobile presentation before developing the other nine pages. This draft does not authorise a merge or production release. The shared navigation gains the library wording and Curved link; the homepage feature and homepage content are unchanged.

GitHub currently reports no main-branch protection configuration or active repository rulesets. This work still follows the requested review workflow: isolated `codex/` branch, draft pull request, CI and explicit approval before merge. No repository protection settings were changed.

## Desktop opening

![Curved reference desktop opening with a large labelled concept image, editorial headline and consultation button](curved-desktop-opening.jpg)

## Mobile diagram

![Mobile curved-track plan with three operating-position buttons and a readable numbered legend](curved-mobile-diagram.jpg)
