import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { specialistProject } from "@/lib/specialist-editions";

export function ArchitecturalBreadcrumb({ current }: { current?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="aw-crumbs">
      <Link href="/">Home</Link>
      {current ? (
        <>
          <Link href="/window-types" prefetch={false}>Architectural window library</Link>
          <span aria-current="page">{current}</span>
        </>
      ) : (
        <span aria-current="page">Architectural window library</span>
      )}
    </nav>
  );
}
export function Chapter({
  number,
  title,
  children,
  id,
}: {
  number: string;
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="aw-chapter aw-wrap" id={id}>
      <div className="aw-chapter-title">
        <p className="aw-kicker">{number} / Considered together</p>
        <h2>{title}</h2>
      </div>
      <div className="aw-chapter-body">{children}</div>
    </section>
  );
}
export function PortfolioDetail({
  slug,
  index = 0,
  caption,
}: {
  slug: string;
  index?: number;
  caption: string;
}) {
  const project = specialistProject(slug);
  const media = project.media[index];
  return (
    <figure className="aw-project-photo">
      <Link href={`/gallery/${slug}`}>
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          sizes="(max-width: 760px) 90vw, 42vw"
          alt={media.alt}
        />
      </Link>
      <figcaption>
        {caption}{" "}
        <Link href={`/gallery/${slug}`}>Read the {project.label} story ↗</Link>
      </figcaption>
    </figure>
  );
}
export function ArchitecturalConsultation({
  window = "",
  title = "Start with the room you have.",
}: {
  window?: string;
  title?: string;
}) {
  const href = `/architectural-curtain-project-planner${window ? `?window=${window}` : ""}`;
  return (
    <section className="aw-consultation">
      <div className="aw-wrap">
        <p className="aw-kicker">A conversation before a specification</p>
        <h2>{title}</h2>
        <p>
          Send photographs, approximate dimensions and what you want the
          curtains to do. We can provide a guide price, then arrange a
          complimentary home consultation for measurements and fabric selection.
        </p>
        <div className="aw-actions">
          <Link className="aw-button" href={href}>
            Discuss your project <span aria-hidden="true">↗</span>
          </Link>
          <Link className="aw-text-link" href="/services/measure-consultation">
            What happens at a consultation ↗
          </Link>
        </div>
        <small>
          Initial advice and photographic information are preliminary. Final
          details follow the survey and project-specific assessment.
        </small>
      </div>
    </section>
  );
}
