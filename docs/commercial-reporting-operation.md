# Customer intake and commercial reporting

29 November 2026. Review candidate; production remains unchanged.

## One shared staff record

The owner confirmed that Apex has no fixed place for qualified enquiries, quotations and orders, and chose the existing dashboard beside Atelier. The spreadsheet proposal is superseded by **Customers & enquiries** at /admin/customers.

Staff enter customer contact details, the project, received date, source and enquiry owner once. The same record holds the consultation booking and enquiry-to-order progress. This is a private operational register, not analytics. No customer details are sent to analytics, browser storage or exports by this feature.

1. Add the customer enquiry. A name, project name, contact method, received date and responsible staff member are required. Unconfirmed classifications remain Unknown or Pending.
2. Record the consultation as proposed or confirmed, with its date, London local time, address and person attending. This records the appointment only: it does not send an invitation, contact the customer or reserve an external calendar.
3. Save, then select **Create Atelier draft**. Customer, project and confirmed booking details prefill a single linked draft. A repeated create request returns the same linked job.
4. Open the linked Atelier project to record measurements and prepare documents using existing functionality. Updating the customer record refreshes contact and booking details in linked drafts, preserving measurements and prices. Approved and completed jobs are not changed. Updates are one way: changes made inside Atelier do not write back into the customer record. Keep customer and booking details current in the register.
5. Use **Enquiry progress** to record qualification, quotations actually issued, order decisions, acceptance evidence references, value/VAT basis and next action. Creating or approving an Atelier document never marks an order won.

There is one record per project opportunity, not a separate customer database and spreadsheet requiring reconciliation. Repeat customers with different projects use separate enquiries. Existing Atelier jobs and website submissions are not imported or linked automatically in this first release; staff must avoid recreating existing projects. Website forms, delivery and consent remain unchanged.

## Commercial definitions

Qualified means in scope and advanced to technical review, survey or quote preparation. Quoted means a quotation was actually issued, not merely generated. Won requires a qualified opportunity, acceptance evidence reference, decision date, agreed value and explicit VAT basis. Lost and cancelled outcomes require a decision date and reason. Deposits and revenue are not the agreed order value.

One genuine project stays on one record when customers email, telephone or retry a form. Mark tests, duplicates and spam as Excluded with a reason; identify the original reference for duplicates. Unknown facts stay blank or Unknown. The displayed saved-enquiry count measures register coverage, not all enquiries ever received by Apex. The register is paginated in groups of 25 and does not infer absent records as zero business activity.

## Weekly reconciliation

1. Use the existing Saturday-Friday baseline weeks, 28 November-25 December. Collect complete daily raw metrics with the baseline script and preserve evidence. Do not sum overlapping exports.
2. Privately reconcile website notifications with delivery/inbox records. Successful endpoint responses may include idempotent retries and tests; they are not unique messages or people. Resolve delivery uncertainty separately.
3. Include direct email, telephone, referral and healthcare intake when establishing all-channel opportunities. Record each source explicitly.
4. Update one register record per opportunity, including exclusions and pending qualification. A staff member must establish that each intake week is complete before reporting commercial totals.
5. Review intake cohorts as quotations and decisions progress. Share aggregate counts only and state the reconciliation status, as-of date and VAT basis. Do not aggregate values across mixed VAT bases or calculate acquisition conversion without verified traffic/source data.

Each save and Atelier link creates a private versioned history entry with actor and timestamp. Concurrent edits return a conflict instead of overwriting someone else's work. History is not a reporting dashboard or reconciliation sign-off: a responsible business reviewer is still needed. No commercial totals are automatically reported as complete.

The initial baseline has one verified day: 28 November, three raw successful shared POST responses and zero optional form starts/completions. These are not preloaded as genuine leads. The 30-day audit's 29-response total includes documented QA and remains unreconciled.

## Access and remaining dependencies

- The register uses existing Atelier staff membership. Anonymous users and authenticated non-staff cannot read customer records. Browser clients cannot write tables or call mutation RPCs; staff-checked server routes perform validated writes.
- Keep private evidence references concise. Do not paste payment credentials or sensitive customer circumstances into notes. History retains prior entries, so any future retention/removal procedure must cover current records and history, including backups under the existing business policy.
- Apex still needs to assign responsibility for weekly reconciliation. Each individual enquiry already requires an owner.
- GA4 and Search Console require the owner's Google sign-in through the existing connector. Do not create duplicate properties or tags before checking existing history and identity.
- The Windsor Ads account remains unverified and its read query was plan-blocked. No account disconnection or paid upgrade is authorised.
- Private mailbox reconciliation remains outstanding. No customer messages were read or exported in this follow-through.

## Release and verification

Migration 20261129083454_customer_intake_register.sql is prepared but has **not** been applied to production. It adds staff-only enquiry and history tables and transactional save/link functions. Review and apply the migration as part of an approved release before enabling the new page. Until then, the page reports unavailable setup rather than displaying false zero totals. No existing tables are rebuilt or customer records backfilled.

Retain the current production deployment and a database backup before release. An application rollback leaves the new records intact; do not drop tables to roll back the interface. Existing Atelier JSON accepts the optional consultation time field with a blank default for older records.

Focused checks: npm run test:customers exercises schema validation, draft prefilling, the actual SQL migration, repeat requests, conflicts, immutable approved jobs, history permissions and staff isolation using an isolated local PostgreSQL engine. Run Atelier and web-app regression checks, TypeScript, the production build, and desktop/mobile interaction checks. ./scripts/commercial-baseline-check.ps1 verifies aggregate collection safeguards. No production test enquiries are needed.
