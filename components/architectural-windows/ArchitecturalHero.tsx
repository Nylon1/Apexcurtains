import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";

export function ConceptImage({
  id,
  alt,
  eager = false,
}: {
  id: string;
  alt: string;
  eager?: boolean;
}) {
  const imageSrcSet = `/architectural-windows/${id}-768.avif 768w, /architectural-windows/${id}-1280.avif 1280w, /architectural-windows/${id}-concept.avif 1536w`;
  const imageSizes = "(max-width: 1100px) 90vw, 65vw";
  if (eager)
    preload(`/architectural-windows/${id}-concept.avif`, {
      as: "image",
      type: "image/avif",
      imageSrcSet,
      imageSizes,
      fetchPriority: "high",
    });
  return (
    <picture>
      <source type="image/avif" srcSet={imageSrcSet} sizes={imageSizes} />
      <Image
        src={`/architectural-windows/${id}-concept.webp`}
        width={1536}
        height={1024}
        alt={`Architectural concept, not an Apex installation: ${alt}`}
        unoptimized
        decoding={eager ? "sync" : "async"}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  );
}

export default function ArchitecturalHero({
  id,
  eyebrow,
  title,
  accent,
  introduction,
  alt,
  layout = "landscape",
}: {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  introduction: string;
  alt: string;
  layout?: "landscape" | "portrait" | "split";
}) {
  return (
    <section className={`aw-editorial-hero aw-hero-${layout} aw-wrap`}>
      <header className="aw-hero-heading">
        <p className="aw-kicker">{eyebrow}</p>
        <h1>
          {title} <em>{accent}</em>
        </h1>
      </header>
      <figure className="aw-editorial-image">
        <ConceptImage id={id} alt={alt} eager />
        <figcaption>
          Architectural concept · AI-generated illustration, not an Apex
          installation.
        </figcaption>
      </figure>
      <div className="aw-hero-introduction">
        <p className="aw-lead">{introduction}</p>
        <Link
          prefetch={false}
          className="aw-button"
          href={`/architectural-curtain-project-planner?window=${id}`}
        >
          Discuss your project <span aria-hidden="true">↗</span>
        </Link>
        <p className="aw-hero-note">
          An initial guide price, followed by a complimentary home consultation
          for measurements and fabric selection.
        </p>
      </div>
    </section>
  );
}
