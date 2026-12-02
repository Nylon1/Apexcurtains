import Image from "next/image";
import Link from "next/link";
import {
  articlePath,
  articleConsultation,
  COLLECTION_TITLE,
  COLLECTION_URL,
  dressingLinks,
  journalSources,
  journalStories,
  type JournalStory,
} from "@/lib/journal/content";
import { specialistProject } from "@/lib/specialist-editions";
import { ConceptImage } from "@/components/architectural-windows/ArchitecturalHero";
import DressingComparison from "./DressingComparison";
import {
  EditorialDetail,
  EditorialMaterial,
  EditorialDressing,
} from "./EditorialVisuals";
import type {VisualDirection} from "@/lib/journal/visuals";
import "./dressing.css";

export function StoryImage({
  story,
  eager = false,
}: {
  story: JournalStory;
  eager?: boolean;
}) {
  return story.hero.concept ? (
    <ConceptImage id={story.hero.concept} alt={story.hero.alt} eager={eager} />
  ) : (
    <Image
      src={story.hero.src}
      alt={story.hero.alt}
      width={story.hero.width}
      height={story.hero.height}
      sizes="(max-width: 850px) 90vw, 55vw"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
export default function DressingEdition({
  story,
  referralSource = "direct",
  visual,publishedAt,modifiedAt,
}: {
  story: JournalStory;
  referralSource?: string;
  visual?:VisualDirection;publishedAt?:string|null;modifiedAt?:string|null;
}) {
  const project = specialistProject(story.project.slug);
  const photo = project.media[0];
  const url = `https://www.apexcurtains.com${articlePath(story)}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: story.title,
      description: story.dek,
      ...(publishedAt?{datePublished:publishedAt}:{}),
      ...(modifiedAt?{dateModified:modifiedAt}:{}),
      mainEntityOfPage: url,
      image: [`https://www.apexcurtains.com${story.hero.src}`],
      author: { "@type": "Organization", name: "Apex Curtains" },
      publisher: {
        "@type": "Organization",
        name: "Apex Curtains",
        url: "https://www.apexcurtains.com",
      },
      isPartOf: {
        "@type": "CollectionPage",
        name: COLLECTION_TITLE,
        url: `https://www.apexcurtains.com${COLLECTION_URL}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", href: "/" },
        { name: "Advice", href: "/advice" },
        { name: COLLECTION_TITLE, href: COLLECTION_URL },
        { name: story.title, href: articlePath(story) },
      ].map((x, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: x.name,
        item: `https://www.apexcurtains.com${x.href}`,
      })),
    },
  ];
  return (
    <main className={`ed-page ed-${story.layout}`}>
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(s).replaceAll("<", "\\u003c"),
          }}
        />
      ))}
      <header className="ed-hero studio-wrap">
        <nav className="ed-crumbs" aria-label="Breadcrumb">
          <Link href="/advice">Advice</Link>
          <span aria-hidden="true">/</span>
          <Link href={COLLECTION_URL}>
            The Art of Dressing Architectural Windows
          </Link>
        </nav>
        <div className="ed-hero-grid">
          <div className="ed-hero-copy">
            <p className="ed-kicker">
              Apex Journal / Architecture and interiors
            </p>
            <h1>
              <span>{story.title}</span>
              {story.headline}
            </h1>
            <p className="ed-dek">{story.dek}</p>
            <a className="ed-text-link" href="#story">
              Read the story <span aria-hidden="true">↓</span>
            </a>
          </div>
          <figure className="ed-hero-photo">
            <StoryImage story={story} eager />
            <figcaption>
              {story.hero.caption}
              {story.hero.project && (
                <>
                  {" "}
                  <Link href={`/gallery/${story.hero.project}`}>
                    View the project
                  </Link>
                </>
              )}
            </figcaption>
          </figure>
        </div>
      </header>
      <div className="ed-article studio-wrap" id="story">
        <details className="ed-contents">
          <summary>In this story</summary>
          <nav aria-label="Article contents">
            {story.sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </nav>
        </details>
        {story.sections.map((section, i) => (
          <div key={section.id}>
            <section className="ed-chapter" id={section.id}>
              <div>
                <p className="ed-kicker">{String(i + 1).padStart(2, "0")}</p>
                <h2>{section.title}</h2>
              </div>
              <p>{section.text}</p>
            </section>
            {i === 0 && <EditorialDetail story={story} visual={visual} />}
            {i === 1 && <DressingComparison story={story} visual={visual} />}
            {i === 2 && <EditorialMaterial story={story} visual={visual} />}
            {i === 5 && <EditorialDressing story={story} visual={visual} />}
            {i === 3 && (
              <aside className="ed-palette">
                <div>
                  <p className="ed-kicker">A room palette</p>
                  <h2>Start with a feeling.</h2>
                  <p>
                    Illustrative colour directions, not product swatches.
                    Compare the actual fabric, lining, wall and flooring samples
                    in your room.
                  </p>
                </div>
                <ul>
                  {story.palette.map((c) => (
                    <li key={c.name}>
                      <span
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      <strong>{c.name}</strong>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        ))}
        <section className="ed-project">
          <figure>
            <Link href={`/gallery/${story.project.slug}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 800px) 90vw, 40vw"
              />
            </Link>
            <figcaption>
              Genuine Apex portfolio photography. {photo.caption}
            </figcaption>
          </figure>
          <div>
            <p className="ed-kicker">A real material story</p>
            <h2>{project.title}</h2>
            <p>{story.project.reason}</p>
            <Link
              className="ed-text-link"
              href={`/gallery/${story.project.slug}`}
            >
              Read the documented project
            </Link>
          </div>
        </section>
        <section className="ed-next">
          <p className="ed-kicker">From inspiration to your room</p>
          <h2>
            Make the next choice <em>with confidence.</em>
          </h2>
          <div className="ed-link-grid">
            <Link href={story.specialist}>
              {story.guideLabel||"Technical and installation guidance for this window"}
            </Link>
            {dressingLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <Link href={story.visualiser}>
              Explore colour in the room visualiser
            </Link>
          </div>
          {story.windowId !== "apex" && (
            <p className="ed-caption">
              The existing visualiser uses illustrative shaped-room scenes. Use
              it for colour inspiration; it does not model {story.windowId ? "this window geometry" : "your actual room"}
              or approve a track arrangement.
            </p>
          )}
          <Link
            className="ed-button"
            href={articleConsultation(story, referralSource)}
          >
            Discuss your room with Apex
          </Link>
          <p className="ed-caption">
            An initial guide price, followed by a complimentary home
            consultation for measurements and fabric selection.
          </p>
        </section>
        <details className="ed-references">
          <summary>Sources and the limits of this guidance</summary>
          <p>
            Styling choices are Apex editorial recommendations. Manufacturer
            references inform compatibility and material considerations, not
            approval of an individual installation.
          </p>
          <ul>
            {story.sourceIds.map((id) => (
              <li key={id}>
                <a href={journalSources[id].url}>{journalSources[id].title}</a>
                <p>{journalSources[id].basis}</p>
              </li>
            ))}
          </ul>
          <p>
            Research checked {story.researchDate||"29 November 2026"}. No universal fullness ratio,
            fixing capacity, track radius, motor clearance or performance
            guarantee is specified here.
          </p>
        </details>
        <nav
          className="ed-continue"
          aria-label="More architectural dressing stories"
        >
          <h2>Continue the collection.</h2>
          {journalStories
            .filter((s) => s.id !== story.id)
            .filter((s)=>!story.relatedArticles||story.relatedArticles.includes(s.id))
            .slice(0,4)
            .map((s) => (
              <Link href={articlePath(s)} key={s.id}>
                {s.title}
              </Link>
            ))}
          {story.relatedAdvice.map((slug) => (
            <Link href={`/advice/${slug}`} key={slug}>
              Related Advice: {slug.replaceAll("-", " ")}
            </Link>
          ))}
          <Link href={COLLECTION_URL}>All stories in this collection</Link>
        </nav>
      </div>
    </main>
  );
}
