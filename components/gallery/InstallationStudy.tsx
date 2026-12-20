import type { InstallationCaseStudy } from "@/lib/portfolio-types";

export function InstallationSpecification({ study }: { study: InstallationCaseStudy }) {
  return (
    <section className="installation-specification studio-wrap" aria-labelledby="specification-title">
      <div>
        <p className="portfolio-eyebrow">The project at a glance</p>
        <h2 id="specification-title">Apex project specification</h2>
        <p>Case study reference {study.reference}</p>
      </div>
      <table>
        <caption>Confirmed information for this installation</caption>
        <tbody>{study.specifications.map((item) => (
          <tr key={item.label}><th scope="row">{item.label}</th><td>{item.value}</td></tr>
        ))}</tbody>
      </table>
    </section>
  );
}

export default function InstallationStudy({ study }: { study: InstallationCaseStudy }) {
  return (
    <div className="installation-study studio-wrap" id="project-story">
      <nav aria-label="In this case study" className="installation-contents">
        <p className="portfolio-eyebrow">Inside the installation</p>
        <ol>{study.chapters.map((chapter) => (
          <li key={chapter.id}><a href={`#${chapter.id}`}>{chapter.label}</a></li>
        ))}</ol>
      </nav>
      <div className="installation-chapters">
        {study.chapters.map((chapter) => (
          <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-title`}>
            <p className="portfolio-eyebrow">{chapter.context === "coordination" ? "Coordination guidance" : chapter.label}</p>
            <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
            {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {chapter.points && <ul className="installation-points">{chapter.points.map((point) => <li key={point.title}><strong>{point.title}</strong> {point.text}</li>)}</ul>}
          </section>
        ))}
        <aside className="installation-evidence" aria-label="About the project evidence">
          <p>{study.evidenceNote}</p>
          {study.reviewer && <p>Technical review: {study.reviewer.name}</p>}
          {study.publishedAt && <p>Published <time dateTime={study.publishedAt}>{new Date(study.publishedAt).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" })}</time></p>}
        </aside>
      </div>
    </div>
  );
}
