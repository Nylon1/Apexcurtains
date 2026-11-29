import Link from "next/link";
import { ConceptImage } from "@/components/architectural-windows/ArchitecturalHero";
import WindowDirectory from "@/components/architectural-windows/WindowDirectory";
import {
  ArchitecturalBreadcrumb,
  ArchitecturalConsultation,
} from "@/components/architectural-windows/Editorial";
import WindowGeometry from "@/components/architectural-windows/WindowGeometry";
import { windowCatalogue, type WindowFamily } from "@/lib/architectural-windows/catalogue";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/seo-metadata";
import "@/components/architectural-windows/architectural-windows.css";

export default async function WindowTypesPage({ searchParams }: { searchParams: Promise<{ family?: string | string[] }> }) {
  const { family } = await searchParams;
  const families: WindowFamily[] = ["Shaped", "Tall", "Wide", "Curved", "Heritage", "Spaces"];
  const initialFamily = typeof family === "string" && families.includes(family as WindowFamily) ? family as WindowFamily : "All";
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Architectural Window Library",
    url: `${SITE_URL}/window-types`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: windowCatalogue
        .filter((item) => !item.forthcoming)
        .map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.title,
          url: `${SITE_URL}${item.href}`,
        })),
    },
  };
  return (
    <main className="aw-page aw-library">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Architectural Window Library", url: "/window-types" },
            ]),
          ),
        }}
      />
      <section className="aw-library-hero aw-wrap">
        <ArchitecturalBreadcrumb />
        <div className="aw-library-intro">
          <div className="aw-library-heading">
            <p className="aw-kicker">Apex / Architectural window library</p>
            <h1>
              Extraordinary windows.
              <br />
              <em>Considered curtains.</em>
            </h1>
          </div>
          <div className="aw-library-description">
            <p className="aw-lead">
              From a familiar gable to a sweeping curve, start with the
              architecture. Explore the curtain arrangements, track decisions
              and practical details behind a well-resolved room.
            </p>
            <a className="aw-text-link" href="#window-directory">
              Find your window <span aria-hidden="true">↓</span>
            </a>
          </div>
          <figure className="aw-library-photo">
            <ConceptImage
              id="curved"
              alt="Soft curtains following a curved glazed wall"
              eager
            />
            <figcaption>
              Architectural concept · AI-generated illustration, not an Apex
              installation.
            </figcaption>
          </figure>
        </div>
      </section>
      <WindowDirectory key={initialFamily} initialFamily={initialFamily} />
      <section className="aw-library-feature aw-wrap">
        <div className="aw-feature-number" aria-hidden="true">
          01
        </div>
        <div>
          <p className="aw-kicker">New architectural guide</p>
          <h2>
            Curtains that follow
            <br />
            <em>the curve.</em>
          </h2>
          <p>
            Where glazing turns through a room, the track route, open position
            and fabric need to be designed together. Explore continuous curves,
            separate layers and motorisation.
          </p>
          <Link className="aw-button" href="/curved-window-curtains">
            Explore curved window curtains ↗
          </Link>
        </div>
        <WindowGeometry kind="curve" />
      </section>
      <section className="aw-wrap aw-library-links">
        <div>
          <p className="aw-kicker">Beyond the shape</p>
          <h2>
            The whole system,
            <br />
            <em>thought through.</em>
          </h2>
        </div>
        <div>
          <Link href="/curtain-tracks">
            Track routes and mounting <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/motorised-curtain-systems">
            Motorised curtain operation <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/professionals/specifier-resources">
            Architectural planning resources <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/curtain-solutions">
            Privacy, lining and light control <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/gallery">
            Explore genuine Apex installations <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <ArchitecturalConsultation />
    </main>
  );
}
