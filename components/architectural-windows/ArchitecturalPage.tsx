import type { Metadata } from "next";
import Link from "next/link";
import type { ArchitecturalPage as PageContent } from "@/lib/architectural-windows/pages";
import ArchitecturalHero from "./ArchitecturalHero";
import ArchitecturalStudy from "./ArchitecturalStudy";
import FinishedArrangement from "./FinishedArrangement";
import PhaseTwoFinishedArrangement from "./PhaseTwoFinishedArrangement";
import { phaseTwoIds } from "@/lib/architectural-windows/phase-two-catalogue";
import TrackDetail from "./TrackDetail";
import {
  ArchitecturalBreadcrumb,
  ArchitecturalConsultation,
  Chapter,
  PortfolioDetail,
} from "./Editorial";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { specialistProject } from "@/lib/specialist-editions";
import {
  forestSource,
  technicalReviewDate,
} from "@/lib/architectural-windows/technical";
import "./architectural-windows.css";
import { DressingReadLink } from "@/components/advice/dressing/DressingConnections";

export function architecturalMetadata(page: PageContent): Metadata {
  return {
    title: page.name,
    description: page.description,
    alternates: { canonical: page.route },
    openGraph: {
      title: page.name,
      description: page.description,
      url: page.route,
      images: [
        {
          url: `/architectural-windows/${page.id}-concept.webp`,
          width: 1536,
          height: 1024,
          alt: `Illustrative concept, not an Apex installation: ${page.alt}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.name,
      description: page.description,
      images: [`/architectural-windows/${page.id}-concept.webp`],
    },
  };
}
function Materials({ page }: { page: PageContent }) {
  return (
    <section
      className={`aw-cloth aw-wrap ${page.layout === "portrait" ? "aw-materials-reverse" : ""}`}
      id="materials"
    >
      <PortfolioDetail slug={page.detail.slug} caption={page.detail.caption} />
      <div>
        <p className="aw-kicker">Cloth / colour / construction</p>
        <h2>{page.materials.title}</h2>
        {page.materials.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <div className="aw-inline-links">
          <Link href="/curtain-fabrics">Fabrics ↗</Link>
          <Link href="/curtain-headings">Headings ↗</Link>
          <Link href="/curtain-linings">Linings ↗</Link>
          <Link href="/curtain-colours-and-tones">Colours ↗</Link>
        </div>
      </div>
    </section>
  );
}
function Engineering({ page }: { page: PageContent }) {
  return (
    <section className="aw-track-section" id="track-planning">
      <div className="aw-wrap">
        <div className="aw-section-heading">
          <div>
            <p className="aw-kicker">Track / support / operation</p>
            <h2>{page.engineering.title}</h2>
          </div>
          <p>
            Apex supplies Forest curtain systems. Manufacturer capabilities
            guide selection; suitability for an individual installation requires
            assessment of the complete arrangement.
          </p>
        </div>
        <div className="aw-track-editorial">
          <div>
            {page.engineering.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <TrackDetail />
        </div>
        <div className="aw-source-links">
          {page.engineering.sources.map((id) => (
            <a
              key={id}
              href={`${forestSource(id).url}${id === "ks" || id === "cs" ? "#page=3" : id === "shuttle" ? "#page=9" : ""}`}
            >
              {forestSource(id).title} (PDF) ↗
            </a>
          ))}
        </div>
        <p className="aw-caption">
          Official documentation checked {technicalReviewDate}. Exact load,
          support, recess, motor envelope and electrical requirements must be
          confirmed for the selected project. These are preliminary planning
          notes, not approved construction specifications.
        </p>
        {page.id === "heritage-gothic" && (
          <a
            className="aw-text-link"
            href="https://historicengland.org.uk/advice/your-home/maintain-repair/windows/"
          >
            Historic England: care of older windows ↗
          </a>
        )}
        {["triple-height", "atrium", "stairwell"].includes(page.id) && (
          <a
            className="aw-text-link"
            href="https://www.hse.gov.uk/work-at-height/step-by-step-guide.htm"
          >
            HSE: planning work at height ↗
          </a>
        )}
      </div>
    </section>
  );
}
export default function ArchitecturalPage({ page }: { page: PageContent }) {
  const filmSlug =
    page.id === "stairwell"
      ? "two-storey-curtain-installation"
      : page.id === "triple-height"
        ? "tall-black-framed-window"
        : page.id === "atrium"
          ? "motorised-architectural-voiles"
          : null;
  const film = filmSlug ? specialistProject(filmSlug).film : null;
  const Arrangement = phaseTwoIds.has(page.id) ? PhaseTwoFinishedArrangement : FinishedArrangement;
  const schemas = [
    articleSchema({
      headline: page.name,
      description: page.description,
      url: page.route,
    }),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Architectural Window Library", url: "/window-types" },
      { name: page.name, url: page.route },
    ]),
    faqSchema(page.faqs),
  ];
  const tall = [
    "triple-height",
    "atrium",
    "stairwell",
    "glass-facade",
  ].includes(page.id);
  return (
    <main className={`aw-page aw-edition aw-edition-${page.theme}`}>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div className="aw-wrap">
        <ArchitecturalBreadcrumb current={page.name} />
      </div>
      <ArchitecturalHero
        id={page.id}
        eyebrow={page.name}
        title={page.title}
        accent={page.accent}
        introduction={page.lead}
        alt={page.alt}
        layout={page.layout}
      />
      <nav className="aw-jump aw-wrap" aria-label="In this guide">
        <a href="#the-window">The architecture</a>
        <a href="#arrangements">Curtain arrangements</a>
        <a href="#materials">Cloth & colour</a>
        <a href="#track-planning">Technical planning</a>
        <a href="#questions">Questions</a>
      </nav>
      <Chapter number="01" title={page.understanding.title} id="the-window">
        {page.understanding.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </Chapter>
      <section className="aw-configurations aw-wrap" id="arrangements">
        <p className="aw-kicker">Compare the possibilities</p>
        <h2>
          More than one way <em>to dress the window.</em>
        </h2>
        {page.options.map((option, i) => (
          <article key={option.title}>
            <span aria-hidden="true">0{i + 1}</span>
            <h3>{option.title}</h3>
            <p>{option.text}</p>
          </article>
        ))}
      </section>
      <section className="aw-movement">
        <div className="aw-wrap aw-arrangement-studies">
          <ArchitecturalStudy
            kind={page.id}
            title={page.diagram.title}
            keys={page.diagram.keys}
          />
          <Arrangement
            kind={page.geometry}
            notes={page.movement}
            single={!["atrium", "wraparound", "split-level"].includes(page.id)}
          />
        </div>
      </section>
      {tall ? <Engineering page={page} /> : <Materials page={page} />}
      <section className="aw-evidence aw-wrap">
        <div>
          <p className="aw-kicker">Genuine Apex work / Relevant experience</p>
          <h2>
            From the <em>Apex portfolio.</em>
          </h2>
          <p>{page.project.caption}</p>
          <p>
            The architectural concept at the top of this guide illustrates a
            possible interior. This separate project record documents actual
            Apex work and is linked for the specific evidence described.
          </p>
          <Link className="aw-text-link" href={`/gallery/${page.project.slug}`}>
            Explore this installation ↗
          </Link>
        </div>
        <PortfolioDetail
          slug={page.project.slug}
          caption="Existing Apex portfolio record. Follow the project for its photographs, context and available film."
        />
      </section>
      {tall ? <Materials page={page} /> : <Engineering page={page} />}
      {film && (
        <section className="aw-film aw-wrap">
          <div>
            <p className="aw-kicker">Genuine Apex work / Film</p>
            <h2>
              See the cloth <em>in the room.</em>
            </h2>
            <p>{film.description}</p>
            <p>
              This existing tall-window project shows the stated fitting or
              material detail. It is not presented as a completed{" "}
              {page.id === "triple-height" ? "triple-height" : page.id}{" "}
              installation, or as a specification for your building.
            </p>
            <Link className="aw-text-link" href={`/gallery/${filmSlug}`}>
              See the documented project ↗
            </Link>
          </div>
          <figure>
            <video
              controls
              playsInline
              preload="none"
              poster={film.poster}
              aria-label="Genuine Apex installation film"
              aria-describedby={`${page.id}-film-description`}
            >
              <source src={film.src} type="video/mp4" />
              <a href={film.src}>Watch the installation film</a>
            </video>
            <figcaption id={`${page.id}-film-description`}>
              Visual demonstration: {film.description} No spoken instruction is
              needed to follow the demonstration.
            </figcaption>
          </figure>
        </section>
      )}
      <Chapter number="02" title={page.preparation.title} id="preparation">
        {page.preparation.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <Link
          className="aw-text-link"
          href="/professionals/specifier-resources"
        >
          Use the architectural planning resources ↗
        </Link>
      </Chapter>
      <section className="aw-scope aw-wrap">
        <h2>
          From early advice <em>to handover.</em>
        </h2>
        <div>
          <p>
            Apex undertakes specialist curtain manufacturing, manual and
            motorised track installation, motor setup, programming, operational
            testing, commissioning and customer handover. Required electrical
            hardwiring, including applicable testing and certification, is
            undertaken by an appropriately qualified electrician. Third-party
            smart-home and building-management integration is assessed
            individually.
          </p>
          <p>
            Start with photographs, approximate dimensions, location and how you
            want the room to work. We can provide an initial guide price, then
            arrange a complimentary home consultation for measurements and
            fabric selection. Early photographic advice is not a final
            fabrication or installation specification.
          </p>
          <Link className="aw-text-link" href="/services/measure-consultation">
            Explore the consultation journey ↗
          </Link>
        </div>
      </section>
      <section className="aw-faq aw-wrap" id="questions">
        <div>
          <p className="aw-kicker">Before you specify</p>
          <h2>
            Your window. <em>Your questions.</em>
          </h2>
        </div>
        <div>
          {page.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <ArchitecturalConsultation
        window={page.id}
        title={`Let’s consider your ${page.id === "heritage-gothic" ? "historic" : page.id.replaceAll("-", " ")} window.`}
      />
      <nav className="aw-related aw-wrap" aria-label="Related guidance">
        <Link href="/window-types">All architectural window types ↗</Link>
        {page.related.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label} ↗
          </Link>
        ))}
        <Link href="/gallery">Genuine Apex projects ↗</Link>
      </nav>
      <DressingReadLink windowId={page.id} />
    </main>
  );
}
