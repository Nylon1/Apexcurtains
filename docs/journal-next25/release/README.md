# Publication and recovery

Publication completed and verified on 2 December 2026. See the [production report](production-report.md) and [publication receipt](publication-receipt.json). The transaction below has already run; do not run publication or staging again.

The user authorised live deployment after receiving the completed review, failed LCP results and homepage regression. The exact instruction is recorded in [publication-approval.json](../publication-approval.json). This batch-specific decision does not change the original gate or approve later regressions.

Only the new editions' internal draft marker and pending-review metadata have changed. The reviewed article bodies, photographs and visual arrangements are unchanged. All 25 earlier live encoded payloads retain their exact hashes.

1. Current production baseline: `dpl_8g4SJgj6MQ5bDxNSRXEu8331q9gP`, commit `582da2c718b62689f3ca48733e100c0fa3f09e63`. Tag: `apex-journal-next25-pre-release-2026-12-02`.
2. [stage.sql](stage.sql) has inserted exactly 25 unpublished Advice records, IDs 43 to 67. Do not run it again. Existing rows were not modified. Anonymous readers cannot see the drafts.
3. [publish.sql](publish.sql) has passed a rehearsal ending in rollback. It guards the baseline rows, each new row's content and metadata, unpublished status and exact row count.
4. Merge PR #64 using the normal GitHub workflow after final non-performance checks pass and the release-specific exception is recorded. Wait for the compatible production deployment to be READY before running the publication transaction.
5. Execute the guarded publication transaction once. Verify the 50-article Journal collection, all public URLs, images, controls, consultation context, canonical URLs, structured data, sitemap and existing journeys.
6. If recovery is required, [rollback-cms.sql](rollback-cms.sql) unpublishes only the 25 new records, without deleting drafts. It refuses to overwrite later content or metadata changes. Restore the retained production deployment as required. The original 25 CMS records need no restoration because this release never edits them.

No schema, RLS policy, storage, Media Studio, social account or external distribution change is included. Published records will receive actual publication timestamps at the guarded transaction.
