> Publication update: the user has subsequently instructed go-live after image matching and desktop/mobile verification. See [release authorisation and retained performance exception](release-authorisation.md) and [image audit](release-image-audit.json). The original benchmark results below are preserved; they have not been converted into a pass.

# Architectural Window Library — Phase 2 review programme

29 November 2026. Development branch: `codex/architectural-window-phase-two`. Production baseline: `36c286d7bbe7dcbd1e36af069fe00c0da46b7275` (merged PR #58). Production is unchanged.

The twenty categories are developed in four internal batches of five. The existing Phase 1 design system, source register, portfolio records and editable consultation route are reused. The homepage retains its four principal categories. The preceding six-tile homepage idea is superseded by the Phase 2 brief; six overlapping categories belong in the expanded library.

## Initial route and search-intent audit

No existing dedicated route was found for any of the twenty proposed categories. Existing authorities include angled, apex, gable-end, arched, curved, corner, wraparound, panoramic, double/tall, triple-height, atrium, stairwell, oversized, barn-conversion and heritage/Gothic curtains. New pages must answer the distinct question below and link to those broader authorities rather than reproduce them.

| Batch | Proposed guide | Distinct purpose / nearby authority |
| --- | --- | --- |
| 1 | Trapezoidal | Four-sided sloping outline, unequal jamb heights; retain angled curtains as the wider slope authority. |
| 1 | Circular | Full-circle feature glazing, level cover versus exposed circle; distinguish from an arched head. |
| 1 | Half-moon | Semicircular fanlight, springing-line coverage and upper light; retain arched guidance for tall round-headed openings. |
| 1 | Polygonal | Multiple straight outline edges, full-opening cover versus individually fixed panels; distinguish a polygon in elevation from a faceted bay in plan. |
| 1 | Sawtooth | Repeating northlight roofs and separate façade glazing; do not represent horizontal drapery systems as travelling roof treatments. |
| 2 | Mezzanine | One curtain seen and accessed from two levels, gallery edges and privacy zones; complement tall and atrium guides. |
| 2 | Clerestory | High horizontal glazing and reachable operation, short drop versus full-wall cover; distinguish from full-height tall glazing. |
| 2 | Industrial conversion | Retained steel/brick, long window rhythms, uncertain substrates and conversion services; complement barn conversions. |
| 2 | Penthouse | Exposed elevated interiors, terrace door access, long views, logistics and weather exposure when doors open; complement panoramic. |
| 2 | Split-level | Changes in floor level beneath one curtain line, panel lengths and safe access; distinguish from a two-storey void. |
| 3 | Courtyard | Privacy between facing rooms, inward views, doors and daytime/night-time layers; complement corner/wraparound. |
| 3 | Orangery | Vertical glazing below a roof lantern, cornice and perimeter coordination; no promise of curtain treatment to roof glazing. |
| 3 | Glass box extension | Minimal perimeter structure, fixing/support interfaces and transparent junctions; complement glass-façade. |
| 3 | Retractable glass walls | Folding/sliding leaf parking, threshold access and curtain parking kept separate; complement panoramic. |
| 3 | Oversized pivot-door | Swept leaf volume on both sides of pivot, handle/curtain collision and passage; complement corner and large-window guides. |
| 4 | Bow | Smooth/faceted projecting bow, arc survey and carrier clearance; complement continuous curved-glazing guidance. |
| 4 | Oversized bay | Large angled projections, returns, seating and heavy stacks; distinguish from a continuous curved bow. |
| 4 | Palladian | Arched central light and lower sidelights, architectural hierarchy; complement arched and heritage/Gothic. |
| 4 | Oversized Georgian sash | Sash travel, shutters, historic reveals, fabric load and scale; preserve heritage/Gothic authority. |
| 4 | Dormer | Vertical dormer window within a roof projection, sloping cheeks and restricted headroom; distinguish from an inclined rooflight and apex glazing. |

Dedicated pages are justified by these distinct coordination decisions, not by keyword variants. No new location pages or duplicate project records are planned. Existing canonical URLs remain authoritative.

## Source and technical policy

Use `lib/specifier-resources.json` through `forestSource()` as the governed register. KS and CS brochure page 3 distinguish bending and continuous curving; Shuttle/FMS brochure page 9 distinguishes FMS/FMS Plus profiles and excludes the recess profile from its stated bending provision. The motor installation manual is evidence for an identified assembly, not blanket electrical compatibility. Current Forest product pages, including the KS, CS, FMS, Shuttle and recessed-system pages, are checked alongside those documents. Conflicting or broader website wording does not override profile-specific published qualifications.

Manufacturer sources describe systems. They do not establish that a curtain can climb around a circle, traverse a pitched sawtooth roof, operate along every polygon, or be fixed into an unknown substrate. Level-track alternatives, decorative exposed upper glazing, separate panels and survey limitations must remain clear. No universal load, fixing capacity, recess dimension, motor clearance, electrical requirement or performance guarantee will be added.

Geometry cross-checks use Marvin's official specialty-shape catalogues; heritage context uses Historic England's window guidance. These inform terminology only, not Apex installation capability. Design recommendations are identified as coordination guidance requiring project assessment. Apex's existing confirmed supply, manufacturing, track installation, motor setup, programming, testing, commissioning and handover scope is retained; electrical hardwiring remains the qualified electrician's responsibility.

## Delivery and quality gates

Each batch must provide original window-specific content, its own labelled concept image, recognisable geometry and movement diagrams, bounded Forest claims, correctly qualified genuine project evidence, unique metadata and an editable enquiry prefill. Search/filter controls must retain all entries in server HTML and work without excluding keyboard or no-JavaScript users.

After each batch: build/type checking, route/source/enquiry tests and responsive/accessibility inspection. Final: desktop/mobile screenshots of all twenty guides and the library, no-JavaScript and sitemap checks, both enquiry regressions with writes mocked, existing homepage/gallery/specialist regressions and repeated comparable performance measurements.

The original performance workflow and PR #58 release exception are preserved as historical facts. That exception does not authorise any Phase 2 regression or publication. Physical-phone testing remains subject to available equipment; emulation must not be labelled a real-device test. The last environment check found no accessible phone debugging session or real-device testing service.

No merge or production deployment until the entire Phase 2 collection is approved.

## Review implementation

The complete twenty-guide collection is implemented in draft PR [#59](https://github.com/Nylon1/Apexcurtains/pull/59). See the [release review](release-review.md) for validation, limitations and release status, and the [accessible screenshot index](review.html) for desktop/mobile views of every guide and the six-family library. The audit above is retained as the rationale for the distinct routes.

Source integrity was reconfirmed against all nine official Forest PDFs, with matching governed hashes. The [per-category research register](research-register.json) records the specific planning interpretation, source pages and project assessment inputs. Photography provenance is recorded separately; generated architectural concepts are labelled throughout the site.

Performance evidence includes the first complete comparison before illustration-code isolation and the final repeated comparison. Neither a diagnostic score nor the historic PR #58 exception replaces the simulated mobile gate. The collection remains unpublished until the whole review is approved.

Final comparison: no observed median regression, but the original simulated LCP gate remains unmet. See [performance evidence and release hold](performance-review.md). No Phase 2 exception or production publication has been authorised.
