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

## Release candidate verification

Runtime candidate: `34970ebcb07394a9f541587f2c42b5708fbc81dd` in website-only PR #63. The source programme, PR #62, remains draft and must incorporate this CMS-authoritative renderer before any future merge.

The corrected candidate passed the production build, TypeScript, targeted lint, Journal CMS tests, SEO foundation tests and the repository regression workflow. Browser review covered all 25 articles and the collection on desktop and emulated mobile, their three comparison states, editable consultation prefill, no-JavaScript article rendering and server-side category filtering. Responsive checks covered widths from 320px to 1920px. Full-document automated accessibility checks also covered the homepage, Journal collection, Curved article, Curved service, contact and architectural planner. Automated checks supplement visual review and do not constitute a physical-phone test.

The 24 new Advice records are staged as unpublished drafts. The original apex record remains unchanged. Public API access to drafts is denied; the existing authorised CMS editor retains access. Content hashes match the reviewed source. The guarded publication transaction has been rehearsed with rollback, so no new article was made public by that rehearsal.

## Publication and rollback procedure

1. Retain production baseline deployment `dpl_H5aNdfUgQhaS16cMDuByUPRXNC3X`, commit `b37b28ef4b697f6baed9bcb8f8dc2000244443c5`.
2. Require successful release checks or a recorded explicit performance exception. A prior programme's exception is not approval for this release.
3. Merge the website-only PR through the normal GitHub workflow, then wait for its production Vercel deployment to become ready. Do not publish the encoded CMS presentation content before the compatible renderer is deployed.
4. Execute `publish.sql` once. It atomically verifies the original apex snapshot, the 24 staged content hashes and editorial fields, then updates the existing apex record and publishes the 24 drafts. Stop if any guard detects a concurrent edit.
5. Verify all 25 public URLs, published CMS hashes, navigation, images, comparison controls, consultation prefill, metadata, structured data and sitemap entries. Check desktop and emulated mobile and retain the production evidence.
6. If recovery is needed, run `rollback-cms.sql` to restore the original apex snapshot and unpublish the 24 new editions, then restore the retained Vercel baseline. The rollback preserves drafts and guards against overwriting later content changes.

Neither transaction activates Media Studio storage, accounts, schedules or external publishing.
