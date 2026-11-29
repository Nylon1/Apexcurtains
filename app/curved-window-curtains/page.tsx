import type { Metadata } from "next";
import Link from "next/link";
import ArchitecturalHero from "@/components/architectural-windows/ArchitecturalHero";
import FinishedArrangement from "@/components/architectural-windows/FinishedArrangement";
import {
  ArchitecturalBreadcrumb,
  ArchitecturalConsultation,
  Chapter,
  PortfolioDetail,
} from "@/components/architectural-windows/Editorial";
import TrackDetail from "@/components/architectural-windows/TrackDetail";
import { DressingReadLink } from "@/components/advice/dressing/DressingConnections";
import CurvePlan from "@/components/architectural-windows/CurvePlan";
import SupportSection from "@/components/architectural-windows/SupportSection";
import {
  curvedFaqs,
  curvedTrackEvidence,
  forestSource,
  technicalReviewDate,
} from "@/lib/architectural-windows/technical";
import { specialistProject } from "@/lib/specialist-editions";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import "@/components/architectural-windows/architectural-windows.css";

const title = "Curved Window Curtains | Tracks, Fabric & Motorisation";
const description =
  "Plan curtains for curved glazing: track routes, stack-back, layered voiles, fabric construction and motorisation. Specialist advice and a complimentary home consultation.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/curved-window-curtains" },
  openGraph: {
    title,
    description,
    url: "/curved-window-curtains",
    images: [
      {
        url: "/architectural-windows/curved-concept.webp",
        width: 1536,
        height: 1024,
        alt: "Illustrative architectural concept of curtains at curved glazing; not an Apex installation",
      },
    ],
  },
};

export default function CurvedWindowPage() {
  const film = specialistProject("motorised-architectural-voiles").film!;
  const schemas = [
    articleSchema({
      headline: "Curved window curtains",
      description,
      url: "/curved-window-curtains",
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Architectural Window Library", url: "/window-types" },
      { name: "Curved window curtains", url: "/curved-window-curtains" },
    ]),
    faqSchema(curvedFaqs),
  ];
  return (
    <main className="aw-page aw-curved">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div className="aw-wrap">
        <ArchitecturalBreadcrumb current="Curved window curtains" />
      </div>
      <ArchitecturalHero
        id="curved"
        eyebrow="Curved window curtains / 01"
        title="Curtains that follow"
        accent="the architecture."
        introduction="Specialist curtain systems for curved glazing. The track, the movement and the finished folds, considered together."
        alt="Ivory curtains and a separate voile at a curved glazed wall"
        layout="split"
      />
      <nav className="aw-jump aw-wrap" aria-label="In this guide">
        <a href="#understanding">The window</a>
        <a href="#movement">Movement</a>
        <a href="#cloth">Cloth & layers</a>
        <a href="#tracks">Track selection</a>
        <a href="#coordination">Installation</a>
        <a href="#questions">Questions</a>
      </nav>

      <Chapter
        number="01"
        title="Start with the curve, not just the width."
        id="understanding"
      >
        <p className="aw-intro">
          A curved window changes direction in plan. That might be a smooth bow
          in a living room, a glazed corner in an apartment or a broad curved
          wall in a hospitality space.
        </p>
        <p>
          First establish what is actually curved. Continuous glazing follows an
          arc; a faceted bay is made from straight sections. A rounded window
          head is a vertical arch, which presents a different curtain problem. A
          motorised rail that turns horizontally is not evidence that curtains
          can travel over an arch.
        </p>
        <p>
          The track may follow the glazing or take a simpler route farther into
          the room. That choice changes the space behind the fabric, how much
          floor area it occupies and where the curtains collect. Check
          inward-opening windows, door handles, radiators and furniture before
          settling on a line.
        </p>
        <p>
          For a curved route, width alone is not enough. Survey information must
          describe the curve, both ends, the ceiling, any straight returns and
          the intended hanging position. Existing drawings are useful; final
          setting-out follows measured assessment.
        </p>
        <Link className="aw-text-link" href="/window-types">
          Compare other window geometries ↗
        </Link>
      </Chapter>

      <section className="aw-movement" id="movement">
        <div className="aw-wrap aw-diagram-layout">
          <div>
            <p className="aw-kicker">02 / Plan the open position</p>
            <h2>
              The view matters.
              <br />
              <em>So does the stack.</em>
            </h2>
            <p>
              The closed curtain is only half the design. When open, its folds
              still need a home. A pair can gather at both ends; a one-way draw
              can reserve one side for the entire stack.
            </p>
            <p>
              Where glazing runs to the room’s edges, some glass may remain
              covered. We assess the actual heading, fabric, lining and fullness
              before agreeing stack space. There is no reliable universal
              percentage for every curved curtain.
            </p>
            <p>
              Compare the positions in this plan. These are possible
              arrangements to discuss, not predictions of a particular track’s
              travel or stacking capacity.
            </p>
          </div>
          <div className="aw-diagram-pair">
            <CurvePlan />
            <FinishedArrangement
              kind="curve"
              notes={[
                "Paired curtains frame the view. The finished folds occupy space in front of the glazing unless the track extends beyond it.",
                "The closed cloth follows the room-side route. This simplified perspective does not establish overlaps, light seals or a motor specification.",
                "A one-way draw concentrates the fabric at one end. Confirm that this larger stack is compatible with the route and nearby doors.",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="aw-cloth aw-wrap" id="cloth">
        <PortfolioDetail
          slug="norwich"
          caption="Genuine Apex installation · Norwich. A close view of cloth and folds on a shaped gable; this is material evidence, not a curved-track installation."
        />
        <div>
          <p className="aw-kicker">03 / Material, rhythm and depth</p>
          <h2>
            The cloth makes
            <br />
            <em>the curve visible.</em>
          </h2>
          <p>
            A supple cloth can describe a gentle arc, but fabric selection is
            also a construction decision. Compare drape, texture, seam positions
            and the bulk of the complete lined curtain. A lightweight-looking
            face fabric can still form a substantial finished treatment.
          </p>
          <h3>Choose a heading for the whole route</h3>
          <p>
            Wave creates a regular rhythm where the selected track and carrier
            system are compatible. Its folds need room behind and in front of
            the rail, especially through a bend. Pinch pleats give a more
            tailored top; pencil pleats offer a gathered appearance. None
            removes the need to assess fold depth and stack size on the actual
            curve.
          </p>
          <h3>Colour in changing light</h3>
          <p>
            Warm ivory can soften dark frames; olive, clay or deeper tones can
            make the curved wall a deliberate feature. Compare samples against
            the glazing in daylight and under evening lighting. A pale voile
            changes the perceived colour of an outer curtain, while a coloured
            lining also changes the view from outside.
          </p>
          <h3>Balance fullness and weight</h3>
          <p>
            Fullness changes the appearance when closed and the amount of cloth
            that stacks when open. More fabric, interlining or heavier linings
            also changes the load and handling. Tall drops require particular
            attention to fabric width, seams and the way the finished curtain
            hangs.
          </p>
          <div className="aw-inline-links">
            <Link href="/curtain-headings">Compare headings ↗</Link>
            <Link href="/curtain-fabrics">Explore fabrics ↗</Link>
          </div>
        </div>
      </section>

      <Chapter number="04" title="Daylight, privacy and the evening room.">
        <h3>Two layers need two coordinated routes</h3>
        <p>
          A separate voile can soften the view during the day while an outer
          curtain changes privacy and light control later. Plan independent
          tracks, opening directions and stacks. On a curve, each route has a
          different radius and length; folds and motors must not interfere with
          the neighbouring layer.
        </p>
        <p>
          Sheers do not guarantee privacy after dark when the interior is
          brighter than outside. For bedrooms or overlooked rooms, consider the
          evening condition as carefully as the daytime photograph.
        </p>
        <h3>Specify the lining as part of the curtain</h3>
        <p>
          Compare standard lining, blackout lining, thermal blackout options or
          a coloured lining where suitable for the chosen fabric and brief.
          Interlining adds another construction layer. Confirm the actual
          available product, appearance from outside, added weight and care
          requirements during selection.
        </p>
        <p>
          Blackout lining limits transmission through the lined fabric; it does
          not remove light around the perimeter. Top gaps, returns, meeting
          edges and the hem all matter. Thermal performance depends on the whole
          window and curtain arrangement, so a fabric description is not a
          guarantee for the room.
        </p>
        <Link className="aw-text-link" href="/curtain-linings">
          Understand curtain linings ↗
        </Link>
      </Chapter>

      <section className="aw-track-section" id="tracks">
        <div className="aw-wrap">
          <div className="aw-section-heading">
            <div>
              <p className="aw-kicker">
                05 / Manufacturer-backed starting points
              </p>
              <h2>
                A curved profile is
                <br />
                <em>the beginning of a system.</em>
              </h2>
            </div>
            <p>
              Apex supplies Forest curtain systems. These published capabilities
              guide selection; the suitability of an individual installation
              still depends on its complete specification.
            </p>
          </div>
          <TrackDetail />
          <div className="aw-radius-note">
            <h3>A bend radius is not the width of the window</h3>
            <p>
              Radius describes how tightly a track turns. A short corner bend
              and a continuously curved rail are different manufacturing
              conditions. Forest’s KS and CS continuous-curve drawings label a
              minimum diameter; the Shuttle series drawing labels a minimum
              radius. Those dimensions are not interchangeable. Each layer
              follows its own offset curve, so a voile and outer curtain cannot
              simply share one surveyed radius.
            </p>
            <p>
              Use the linked profile drawings when preparing a design brief. The
              supplier must confirm the selected rail, bending method and
              complete route before fabrication; a published bend figure does
              not establish clearance for moving folds or a recessed
              installation.
            </p>
          </div>
          <div className="aw-track-table">
            {curvedTrackEvidence.map((item) => (
              <article key={item.system}>
                <h3>{item.system}</h3>
                <div>
                  <p>{item.capability}</p>
                  <p className="aw-assessment">{item.assessment}</p>
                  <a
                    href={`${forestSource(item.source).url}#page=${item.page}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {forestSource(item.source).title}, p. {item.page} (PDF) ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="aw-caption">
            Official sources checked {technicalReviewDate}. Published bend
            limits and load figures describe specific manufacturer
            configurations, not approved fixing capacities or a guarantee for
            every curved route.
          </p>
          <div className="aw-two-columns">
            <div>
              <h3>Manual operation</h3>
              <p>
                Consider whether customers can reach and move the curtain
                comfortably without pulling across furniture or around an
                awkward corner. Weight, friction through the route and the stack
                position affect everyday use. A long track does not
                automatically call for one continuous curtain.
              </p>
            </div>
            <div>
              <h3>Motorised operation</h3>
              <p>
                FMS or FMS Plus with a suitable Shuttle assembly may be
                appropriate following assessment. Specify draw direction,
                controls and access together. Exact motor clearance, electrical
                requirements and control compatibility must be confirmed for the
                ordered system. Smart-home and building-management integration
                is assessed individually.
              </p>
            </div>
          </div>
          <Link className="aw-text-link" href="/motorised-curtain-systems">
            Explore motorised curtain systems ↗
          </Link>
        </div>
      </section>

      <section className="aw-film aw-wrap">
        <div>
          <p className="aw-kicker">Genuine Apex work / In motion</p>
          <h2>
            See what a voile
            <br />
            <em>changes in a room.</em>
          </h2>
          <p>{film.description}</p>
          <p>
            This existing tall, straight-glazing installation demonstrates
            motorised voile movement and changing daylight. It is not evidence
            of a curved-track installation or a particular motor specification.
          </p>
          <Link
            className="aw-text-link"
            href="/gallery/motorised-architectural-voiles"
          >
            Read the project story ↗
          </Link>
        </div>
        <figure>
          <video
            controls
            playsInline
            preload="none"
            poster={film.poster}
            aria-label="Apex motorised voile installation film"
            aria-describedby="curved-film-description"
          >
            <source src={film.src} type="video/mp4" />
            <a href={film.src}>Watch the motorised voile film</a>
          </video>
          <figcaption id="curved-film-description">
            Visual demonstration: pale voiles move across two tiers of glazing,
            progressively filtering the view. No spoken instruction is needed to
            follow the demonstration.
          </figcaption>
        </figure>
      </section>

      <section className="aw-coordination" id="coordination">
        <div className="aw-wrap aw-diagram-layout">
          <div>
            <p className="aw-kicker">06 / Build in the right provisions</p>
            <h2>
              Resolve the support.
              <br />
              <em>Leave room to maintain.</em>
            </h2>
            <p>
              A ceiling finish is not, by itself, evidence of suitable
              structural support. The substrate, support design, fixings and
              complete curtain assembly need project-specific assessment. Do not
              assume window frames or façade mullions can take curtain loads.
            </p>
            <p>
              Ceiling mounting can keep the route close to the architecture.
              Wall brackets may be an alternative where the supporting surface
              and stand-off are suitable. A curved pocket needs careful
              coordination of the actual profile, folds, motor and installation
              sequence; a generic recess dimension is not sufficient.
            </p>
            <p>
              The section distinguishes window height from finished curtain
              drop. The hanging point, finished floor and chosen hem clearance
              determine the latter. Keep access to motors, pulleys and track
              connections available after decoration.
            </p>
          </div>
          <SupportSection />
        </div>
      </section>

      <Chapter number="07" title="From an early drawing to a usable room.">
        <div className="aw-audience">
          <div>
            <h3>For homeowners</h3>
            <p>
              Photograph the full window, ceiling and both ends from safely
              accessible positions. Tell us which doors open, where furniture
              sits, when privacy matters and whether you prefer manual or
              motorised movement. Approximate dimensions are helpful, not a
              requirement for starting the conversation.
            </p>
          </div>
          <div>
            <h3>For architects, designers & developers</h3>
            <p>
              Share the plan curve, elevations, ceiling sections, support
              proposals and finished-floor information before pockets,
              electrical supplies and finishes are fixed. Coordinate
              responsibility for support design, electrical work, controls and
              access with the project team.
            </p>
          </div>
        </div>
        <p>
          Apex undertakes specialist curtain manufacture, manual and motorised
          track installation, motor setup, programming, operational testing,
          commissioning and customer handover. Where hardwiring is required, an
          appropriately qualified electrician undertakes it, including
          applicable electrical testing and certification.
        </p>
        <p>
          Before installation, confirm access, a suitable supporting structure
          and the agreed finishes. At handover, check the movement, controls,
          end positions and care information for the selected system.
        </p>
        <Link
          className="aw-text-link"
          href="/professionals/specifier-resources"
        >
          Use the existing technical planning resources ↗
        </Link>
        <h3>Plan aftercare before closing the ceiling</h3>
        <p>
          Release tiebacks and check the route is clear before operating
          curtains. Stop if movement or noise changes unexpectedly and ask for
          advice. High or heavy curtains need professional access planning for
          removal, cleaning coordination or servicing; availability is assessed
          individually. Do not climb to the track or adjust a motor yourself.
        </p>
        <Link className="aw-text-link" href="/curtain-care-and-styling">
          Curtain care and styling ↗
        </Link>
      </Chapter>

      <section className="aw-faq aw-wrap" id="questions">
        <div>
          <p className="aw-kicker">Before we begin</p>
          <h2>
            Questions about
            <br />
            <em>curved curtains.</em>
          </h2>
        </div>
        <div>
          {curvedFaqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <DressingReadLink windowId="curved" />
      <ArchitecturalConsultation
        window="curved"
        title="Let’s follow the curve of your room."
      />
      <nav
        className="aw-related aw-wrap"
        aria-label="Related architectural guidance"
      >
        <Link href="/window-types">← Architectural window library</Link>
        <Link href="/large-window-curtains">Wide and large windows ↗</Link>
        <Link href="/gallery">Genuine Apex projects ↗</Link>
      </nav>
    </main>
  );
}
