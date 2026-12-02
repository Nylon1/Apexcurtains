# Apex Journal: next 25 review editions

The release is now live and verified: [production report](release/production-report.md), [all 50 public article URLs](release/article-urls.md). The original review below remains as historical evidence.

Release update: following this review, the user instructed "Proceed with live deployment". The [release authorisation](publication-approval.json) records acceptance of this batch and the disclosed performance exception. The original review evidence and failed gate below remain historical records. Release files and guarded recovery transactions are in [release](release/manifest.json).

This isolated batch adds AJ-0026 to AJ-0050 to the existing Advice infrastructure. It completes a styling article relationship for each of the 38 architectural window categories and adds 12 focused material and room decisions. The existing 25 public editions retain their exact approved CMS payloads.

The new editions are review drafts. No CMS records have been inserted, no publication flags changed and no production deployment made. Existing website image reuse permission is retained, with provenance captions. Technical and publication approval of this new batch are pending. The earlier performance exception applies to the previous release only.

## Review material

- [All 25 titles and reader questions](article-index.md).
- [Editorial, source, media and approval register](editorial-register.json).
- [Unpublished CMS-format candidates](draft-cms-rows.json). The `draft:AJ-` identifiers are local review identifiers, not database IDs or import instructions.
- [Current Advice URL audit](existing-advice-audit.json).
- [Technical reference checks](source-check.json).
- [Browser evidence](browser-review.json).
- [Desktop/mobile screenshots and contact sheets](screenshots.md).
- [Completed review and release hold](review-report.md).

## Search intent and editorial decisions

The audit identified 34 active Advice URLs, including the 25 Journal editions and nine older pieces. New URLs serve a room-side editorial task. Commercial system selection and detailed installation guidance remain with the established specialist routes. Fabric, lining, heading, colour and care authority pages retain their established URLs.

| Potential overlap | Decision for this batch |
| --- | --- |
| Existing barn-conversion benefits article | AJ-0033 concerns cloth beside beams, gable proportions, open stacks and intentionally exposed upper glazing. It links to the existing barn specialist authority. It does not repeat a generic benefits list. |
| Existing apex heading comparison | AJ-0049 concerns fold rhythm beside joinery and glazing across room types. Apex-specific track and heading suitability remains with the existing apex comparison and headings guide. |
| Existing fabric and colour guidance | AJ-0039 to AJ-0043 and AJ-0048 each address a specific sample decision, rather than creating another fabric catalogue. |
| Existing installation and care guidance | AJ-0050 concerns the planning interface with services. It provides no generic clearance. Installation and product-specific care remain separate linked authorities. |
| Existing panoramic and curved styling | New corner, wraparound, facade and oversized stories have different occupied-room questions, curtain divisions and resting-space explanations. They retain cross-links to the earlier articles. |

No external keyword-volume or demand forecast has been claimed. This is a commissioning and on-site intent audit, not evidence that 25 new search terms have verified demand. The existing large candidate-topic register remains a planning inventory, not an instruction to publish every combination.

## Technical and visual boundaries

The Forest KS, CS and Shuttle documents still return 200 and their SHA-256 hashes match the governed source register. Forest Wave and the Dulux room-lighting reference also returned 200. Prestigious Textiles, Historic England and Fischbacher rejected the direct script request with 403; their official content was separately available and reviewed through web research. Those responses are recorded rather than labelled broken or silently reported as successful HTTP checks. The Fischbacher article is an independent textile reference, not an assertion that Apex supplies that collection.

The new drawings show independent corner routes, separate wraparound runs, level routes above historic arches, lower-only barn coverage, a room-side dormer route and stairwell curtains over a continuous floor zone. The general services study keeps the service zone outside the curtain footprint. No fixing capacity, bend radius, electrical requirement, material rating or clearance is dimensioned. All actual installation details remain individually assessed.

Existing concept photography is labelled AI-generated. Genuine project photographs are described as relevant colour, fold, layering or workmanship references where the article geometry or material composition is not verified. In particular, neither green project cloth nor an Oslo colour name is presented as proof of velvet or linen composition. No room orientation, historic consent or measured acoustic result is inferred from a photograph.

The comparison scenes are SVG styling diagrams with three existing CSS-controlled states. They do not require JavaScript. The material articles use an explicitly illustrative level-window room, not a model of the photographed installation or an exact product-colour simulation. No new raster photography has been generated for this batch.

## Integration and safeguards

- All new articles have eight crawlable chapters, unique metadata, canonical URLs, Article and breadcrumb schema, related reading and a consultation route.
- Thirteen window articles pass their exact category into the editable planner. Twelve general articles pass the article reference without forcing a window shape.
- The category selector is deduplicated and includes 38 window types in review mode.
- New specialist-to-article links are withheld outside review mode. Production still requires published CMS records to expose articles and sitemap entries.
- Existing upload handling, consent, validation, idempotency, enquiry delivery and analytics mechanisms are reused.
- No Media Studio storage activation, account connection, external posting or social scheduling is included.
- No em dashes are used in the new article copy.

## Validation and release status

The production build, changed-component lint, Journal round-trip and immutable-payload tests, architectural enquiry tests, sitemap and SEO foundation tests pass. All 52 desktop/mobile article and collection views have no broken content images, horizontal overflow or automated WCAG A/AA violations. No browser errors remain. Full desktop/mobile evidence is included.

The dedicated next-25 performance workflow retains Lighthouse 13.6.0 default simulated-mobile settings and the original LCP target below 2500 ms. It compares four shared routes with the current production code in three alternating runs per version, then screens every new article. Any failure remains a failed gate requiring a specific decision before publication. This review does not reuse the previous release exception or claim physical-phone testing.

Two narrowly scoped transitive dependency updates address advisories published since the previous release: `cross-spawn` 7.0.6 to 7.1.2 and `ws` 8.22.0 to 8.23.1. The install audit drops from one critical, one high and 12 moderate findings to 12 moderate findings. No framework upgrade or new runtime dependency is introduced. Official advisories: [cross-spawn](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [ws](https://github.com/advisories/GHSA-37g9-w4hg-h9qr).

PR remains draft pending editorial review, technical approval, publication approval and release gates. No merge or production release is part of this handoff.
