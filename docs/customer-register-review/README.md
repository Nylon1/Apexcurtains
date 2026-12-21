# Customer intake and linked Atelier review

29 November 2026 · private staff workflow · production unchanged.

The dashboard now has a single customer/project record for initial contact details, consultation booking and commercial progress. Saving the record populates the enquiry register. **Create Atelier draft** copies the customer and confirmed booking details into one linked survey, which opens directly in Atelier. Later intake changes refresh linked drafts without changing survey measurements or prices; approved and completed jobs remain unchanged.

## Review screens

All screenshots use fictional, explicitly labelled sample details. They show the real new component rendered locally with the existing admin presentation styles. API responses were mocked for interaction checks; no sample record was inserted into production. The temporary fixture route was removed before the release build.

| Screen | Desktop | Mobile |
|---|---|---|
| Customer details and consultation booking | [View desktop](customer-booking-desktop.png) | [View mobile](customer-booking-mobile.png) |
| Enquiry qualification, quotation and order progress | [View desktop](enquiry-progress-desktop.png) | [View mobile](enquiry-progress-mobile.png) |

## Verification

- Customer validation and transactional PostgreSQL checks: 3 suites passed, including the actual migration, role permissions, idempotent creation, conflict handling, draft-only synchronisation, preserved survey data and version history. Default Supabase-style table grants are simulated to test explicit permission revocation.
- Existing Atelier checks: 35 passed. Existing private web-app/cache checks: 5 passed.
- Desktop 1440px and mobile 390px: successful entry/save, booking data preservation, one linked draft action, invalid input navigation and retained edits after a 409 conflict. No horizontal page overflow or browser exceptions. Zero axe violations in the new register in the final inspected state. See [browser results](verification.json).
- Actual local route boundaries: unauthenticated customer API returns 401 with private no-store headers; the customer page redirects to sign-in; a cross-origin save returns 403.
- Focused lint and TypeScript checks passed. SEO static checks: 18 passed. Baseline collector checks: 14 passed. Production build result is recorded in the PR.

Browser interaction checks and SQL checks exercise separate layers; a signed-in smoke test against an approved migrated environment remains part of release verification. No production customer data was used.

## Operational limits and release

Bookings are staff records, not automatic calendar reservations or customer messages. This first release does not import historical website enquiries, attach pre-existing Atelier jobs, provide a separate downloadable spreadsheet, or treat Atelier approval as an order. The dashboard register supersedes the earlier spreadsheet proposal. Register updates flow into draft Atelier jobs; edits inside Atelier do not flow back into the register.

The new staff-only database migration has not been applied to production. It must be reviewed and applied during an approved release, followed by signed-in save/reload/link verification. Until setup is available, the page shows an unavailable message. Preserve the existing production deployment and a database backup; rolling back the application must not delete the new register records.

[Operating guide](../commercial-reporting-operation.md) explains intake, commercial evidence, reconciliation and remaining analytics access dependencies.
