# Apex Journal website-only release

This release extracts the 25 completed articles from draft PR #62. Media Studio administration, schema, API, creative exports, account connections and external publishing are excluded. PR #62 stays draft.

The existing Advice CMS remains authoritative for article text, titles, excerpts, categories, images, publication flags and timestamps. Each record carries a versioned, fingerprint-checked presentation block alongside its readable Markdown chapters. Removing the block uses the established Advice renderer. Editing chapter text is respected; unpublished records never receive a public on-disk fallback. The presentation block is documented in `cms-format.ts` and requires a new reviewed edition if its visual or technical arrangement changes.

The Journal landing page retains `/advice/the-art-of-dressing-architectural-windows`. It adds editorial-category and window-type filtering through an ordinary server-rendered GET form. All article destinations remain in initial HTML. Main navigation, mobile navigation, the footer, relevant specialist pages and existing material/consultation journeys connect to the Journal. Existing authority URLs and redirects are preserved.

## Approval evidence

The user named Hamza Malik in response to the request for final technical sign-off: “Approve hamza Malik”. The user then confirmed: “All images have approval for use”, followed by “Proceed”. These instructions authorise this website publication after successful release checks. They do not activate Media Studio or social publishing and do not waive a failed performance gate.

The per-article source, content and media fingerprints are in [the release register](release-register.json). Styling recommendations remain distinct from project-specific engineering, track suitability, structural design and supplier confirmation. Generated concepts, supplier swatches and genuine installations retain their separate labels. No new manufacturer capacities, radii, fixing sizes, motor clearances or installation experience are claimed.

## CMS and recovery

The original apex article uses its existing record and URL. Its [complete original CMS record](original-apex-cms-record.json) is retained for recovery. The 24 other records are new Advice entries. The release will verify content fingerprints before changing publication status and will preserve a recoverable production deployment baseline.

A legacy permissive Advice SELECT policy was removed because it exposed unpublished records to the public API. The existing published-reader policy is retained and a SELECT policy preserves access for the same editor already authorised by the existing write policies. The applied Supabase migration is `journal_advice_draft_visibility`; [the SQL](cms-draft-visibility.sql) changes no table or storage schema and does not activate Media Studio.

## Release gates

The original performance target remains mobile LCP below 2.5 seconds. The website workflow uses Lighthouse 13.6.0 and unchanged mobile simulated throttling, fresh browser profiles and sequential measurements. It compares the current production homepage and Curved service page, repeats the Journal landing and Curved article, and screens all 25 articles. A failed result remains a failure and requires an explicit performance exception before publication. No physical-phone test is claimed without a physical device.

CMS publication and production deployment remain pending until these checks and any required explicit exception are complete. [Planned article URLs](planned-urls.md) are not a record of live publication.
