import Image from "next/image";
import Link from "next/link";
import { architecturalFamilies } from "@/lib/architectural-windows/discovery";
import { windowCatalogue } from "@/lib/architectural-windows/catalogue";
import "./architectural-discovery.css";

function LinkArrow() {
  return (
    <svg className="home-library-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function HomeWindowDiscovery() {
  return (
    <section className="home-library" id="discover-your-window" aria-labelledby="window-discovery-title">
      <header className="home-library-heading studio-wrap">
        <div>
          <p className="home-library-eyebrow">The Architectural Window Library</p>
          <h2 id="window-discovery-title">Extraordinary windows.<br /><em>Considered curtains.</em></h2>
        </div>
        <div>
          <p>Apex, triangular and gable-end expertise, with specialist curtain guidance for every architectural window below.</p>
          <Link href="/window-types" prefetch={false}>Explore the complete library <LinkArrow /></Link>
        </div>
      </header>
      <div className="home-library-grid studio-wrap">
        {architecturalFamilies.map((family) => (
          <article className={`home-library-group home-library-${family.id}`} key={family.id} aria-labelledby={`home-family-${family.id}`}>
            <Link className="home-library-category" href={`/window-types?family=${family.name}#window-directory`} prefetch={false}>
              <div className="home-library-photo">
                <picture>
                  {family.concept && <source type="image/avif" srcSet={`/architectural-windows/${family.concept}-480.avif 480w, /architectural-windows/${family.concept}-768.avif 768w, /architectural-windows/${family.concept}-1280.avif 1280w, /architectural-windows/${family.concept}-concept.avif 1536w`} sizes="(max-width: 1100px) 44vw, 28vw" />}
                  <Image src={family.src} alt={family.alt} width={family.width} height={family.height} loading="lazy" fetchPriority="low" unoptimized={!!family.concept} sizes="(max-width: 1100px) 44vw, 28vw" />
                </picture>
              </div>
              <h3 id={`home-family-${family.id}`}>{family.title} <LinkArrow /></h3>
              <p>{family.description}</p>
            </Link>
            <p className="home-library-caption">{family.caption}</p>
            <nav className="home-library-guide-links" aria-label={`${family.title} window guides`}>
              {family.windowIds.map((id) => {
                const window = windowCatalogue.find((item) => item.id === id)!;
                return <Link key={id} href={window.href} prefetch={false}>{window.title}<span className="home-library-guide-icon"><LinkArrow /></span></Link>;
              })}
            </nav>
          </article>
        ))}
      </div>
      <footer className="home-library-footer studio-wrap">
        <p>All 38 window guides, grouped to help you find your starting point. Shapes and spaces can overlap.</p>
        <Link href="/architectural-curtain-project-planner" prefetch={false}>Discuss your window <LinkArrow /></Link>
      </footer>
    </section>
  );
}
