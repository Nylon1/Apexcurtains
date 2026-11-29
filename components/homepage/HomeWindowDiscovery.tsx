import Image from "next/image";
import Link from "next/link";
import WindowFamilyTabs from "./WindowFamilyTabs";
import WindowGeometry from "@/components/architectural-windows/WindowGeometry";
import { architecturalFamilies } from "@/lib/architectural-windows/discovery";
import { windowCatalogue } from "@/lib/architectural-windows/catalogue";
import { phaseTwoIds } from "@/lib/architectural-windows/phase-two-catalogue";
import "./architectural-discovery.css";

export default function HomeWindowDiscovery() {
  return (
    <section
      className="home-library"
      id="discover-your-window"
      aria-labelledby="window-discovery-title"
    >
      <header className="home-library-heading studio-wrap">
        <div>
          <p className="home-library-eyebrow">
            The Architectural Window Library
          </p>
          <h2 id="window-discovery-title">
            Extraordinary windows.
            <br />
            <em>Considered curtains.</em>
          </h2>
        </div>
        <div>
          <p>
            Apex, triangular and gable-end expertise, with specialist guidance
            for tall, wide and curved architectural glazing.
          </p>
          <Link href="/window-types" prefetch={false}>
            Explore the complete library <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <div className="home-library-stage studio-wrap">
        <WindowFamilyTabs
          families={architecturalFamilies.map(
            ({ id, name, hint, geometry }) => ({
              id,
              name,
              hint,
              icon: <WindowGeometry kind={geometry} />,
            }),
          )}
        >
          {architecturalFamilies.map((family) => (
            <div className="home-library-scene" key={family.id}>
              <figure className="home-library-photo">
                <picture>
                  {family.concept && (
                    <source
                      type="image/avif"
                      srcSet={`/architectural-windows/${family.concept}-768.avif 768w, /architectural-windows/${family.concept}-1280.avif 1280w, /architectural-windows/${family.concept}-concept.avif 1536w`}
                      sizes="90vw"
                    />
                  )}
                  <Image
                    src={family.src}
                    alt={family.alt}
                    width={family.width}
                    height={family.height}
                    loading="lazy"
                    fetchPriority="low"
                    unoptimized={!!family.concept}
                    sizes={family.concept ? "90vw" : "(max-width: 800px) 90vw, 56vw"}
                  />
                </picture>
                <figcaption>
                  {family.project ? (
                    <Link href={family.project} prefetch={false}>
                      {family.caption} <span aria-hidden="true">↗</span>
                    </Link>
                  ) : (
                    family.caption
                  )}
                </figcaption>
              </figure>
              <div className="home-library-story">
                <p className="home-library-eyebrow">
                  {family.name} / {family.hint}
                </p>
                <h3>{family.title}</h3>
                <p>{family.text}</p>
                <nav aria-label={`${family.name} window guides`}>
                  {windowCatalogue
                    .filter((window) => window.family.includes(family.name) &&
                      (!phaseTwoIds.has(window.id) || ["trapezoidal", "mezzanine", "glass-box-extension", "bow"].includes(window.id)))
                    .map((window) => (
                      <Link key={window.id} href={window.href} prefetch={false}>
                        <span>{window.title}</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    ))}
                </nav>
              </div>
            </div>
          ))}
        </WindowFamilyTabs>
      </div>
      <footer className="home-library-footer studio-wrap">
        <p>
          Shape, height and width can overlap. Start with the architecture
          closest to yours.
        </p>
        <Link href="/architectural-curtain-project-planner" prefetch={false}>
          Not sure where to begin? Discuss your window{" "}
          <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </section>
  );
}
