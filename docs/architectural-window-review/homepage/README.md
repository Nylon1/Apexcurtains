# Homepage Architectural Window Library — review candidate

29 November 2026 · Draft PR #58 · Production unchanged

**Superseded review checkpoint:** the design below is now approved and frozen. See the [performance sprint candidate](../performance-sprint/README.md) for the current preview, repeated results and final regression evidence. The mobile LCP release requirement remains open.

[Open homepage preview](https://apexcurtains-43nc-dnl6dvz06-hamzas-projects-4ef62f35.vercel.app/?_vercel_share=mqfF4Kqw2ZOuZEWtwIu1sY0DQFfCmmRM#discover-your-window) · [Open the complete library](https://apexcurtains-43nc-dnl6dvz06-hamzas-projects-4ef62f35.vercel.app/window-types?_vercel_share=mqfF4Kqw2ZOuZEWtwIu1sY0DQFfCmmRM) · [Draft PR #58](https://github.com/Nylon1/Apexcurtains/pull/58)

Application commit: `5f9f67ea41e33023f4a93096fee44af5cf9ee6b1`. The protected preview share link expires **30 November 2026 at 10:39 UTC**. The screenshots below remain available after that time.

The homepage now introduces the architectural collection immediately after the existing genuine Oxford project hero. The original apex-led H1, metadata, canonical URL, enquiry routes and specialist service sections remain in place.

## The discovery feature

Four large photographic scenes — **Shaped, Tall, Wide and Curved** — combine an architectural illustration, concise introductory guidance and direct links to the existing specialist destinations. The default Shaped scene leads with Apex, triangular and gable-end curtains. All ten new architectural guides are reachable through the feature, alongside the established categories.

Shaped and Tall use portrait-led split compositions. Wide and Curved open into full-width landscape scenes on desktop, retaining the glazing edges and curtain stacks instead of cropping them out of a narrow frame.

The scene content and illustrations are server-rendered. Only the tab interaction needs client state. Arrow keys, Home and End operate the category tabs; visible focus and selected-state semantics are included. With JavaScript disabled, all four scenes and their links remain visible. Printed output also includes every category. Images below the original hero remain lazy-loaded, and discovery links do not prefetch the complete guide collection.

| Scene | Desktop | Mobile | Photography |
| --- | --- | --- | --- |
| Shaped | [View](shaped-desktop.jpg) | [View](shaped-mobile.jpg) | Genuine Jesmond installation; linked to its existing project story |
| Tall | [View](tall-desktop.jpg) | [View](tall-mobile.jpg) | Genuine double-height dining room; explicitly described as double-height, not triple-height |
| Wide | [View](wide-desktop.jpg) | [View](wide-mobile.jpg) | Existing panoramic architectural concept; visibly labelled AI-generated, not an Apex installation |
| Curved | [View](curved-desktop.jpg) | [View](curved-mobile.jpg) | Existing curved architectural concept; visibly labelled AI-generated, not an Apex installation |

[Existing homepage opening — desktop](home-desktop-opening.jpg) · [Mobile](home-mobile-opening.jpg)

The previous small discovery selector was removed from the lower-page disclosure, avoiding two competing window selectors. The other design resources remain available there. No new tracking, third-party widget or customer-facing form was added.

## Library photography refinement

[Updated directory — desktop](directory-desktop.jpg) · [Mobile](directory-mobile.jpg)

- Angled: the exterior Solihull view is replaced by the genuine Hemel Hempstead single-slope installation.
- Gable end: the Norwich fabric close-up is replaced by the full Hemel Hempstead gable arrangement.
- Triangular: the genuine Peterborough image shows triangular upper glazing, with a matching description and crop.
- Gable, angled and double-height photographs have deliberate focal positions so their architecture remains legible in the directory frame.

These are existing assets. No images were regenerated or further compressed, no project records were duplicated, and no new completed-installation claim was introduced. The detailed [collection review](../README.md) and [asset provenance](../asset-provenance.md) remain available.

## Verification

- Production build and TypeScript: passed; 216 routes generated.
- Focused ESLint: passed for all changed application files and the updated homepage regression check.
- Existing checks: architectural windows 5, architectural enquiry/delivery 8, specialist guidance 9, sitemap 4, legacy redirects 7 and SEO foundation 18 passed.
- [Browser evidence](browser-checks.json): all four category scenes at 1440, 1024, 768, 390 and 320px; no horizontal overflow, broken feature images, page JavaScript errors or detected WCAG A/AA axe violations. Keyboard navigation passed at 1440, 768, 390 and 320px. Print verification confirms that all four scenes are visible.
- No-JavaScript verification: all four scenes visible, with all 22 distinct feature destinations returning HTTP 200.
- [Final application CI](https://github.com/Nylon1/Apexcurtains/actions/runs/46258220028): passed. Vercel preview is Ready. [Hosted checks](hosted-checks.json) confirm all eleven collection routes, mobile diagrams/accessibility, canonical URLs, sitemap entries, the Curved consultation handoff, all four homepage categories at desktop/mobile widths, print visibility, gallery and the original quotation entry. The shared preview opened in a fresh browser without a Vercel login.
- Automated accessibility checks supplement visual and keyboard inspection; they are not a substitute for a full assistive-technology audit.

## Performance and release boundary

The requested Curved mobile LCP target remains an explicit acceptance item. See the [trace investigation](performance.md) for measured results, controlled diagnostics and remaining work. A smaller photograph is not being presented as the solution.

The final hosted homepage check measured **3.276s LCP**, accessibility **100** and **CLS 0**. The latest hosted Curved diagnostic measured **3.261s**, above the requested **2.5s** threshold. These are lab measurements, not field Core Web Vitals.

This branch remains a draft review candidate. Production baseline `9e226c24e0a093b61aa8abd6d9b89d82b496d048` is unchanged. No merge or production deployment is authorised until the homepage feature, complete collection and performance requirements receive final review.
