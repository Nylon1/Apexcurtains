import type { Metadata } from "next";
import Link from "next/link";
import { COLLECTION_URL, articlePath, storyBySlug } from "@/lib/journal/content";
import { publishedJournalRows } from "@/lib/journal/cms";
import { journalCategories } from "@/lib/journal/cms-format";
import { StoryImage } from "@/components/advice/dressing/DressingEdition";
import "@/components/advice/dressing/dressing.css";
import "./journal-index.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "Apex Journal | The Art of Dressing Architectural Windows" },
  description: "Explore architectural curtain styling, fabric, privacy and the way rooms are lived in. Original Apex Journal stories for extraordinary windows.",
  alternates: { canonical: COLLECTION_URL },
  openGraph: { title: "Apex Journal", description: "The art of dressing architectural windows.", url: COLLECTION_URL, type: "website", images: [{ url: "/projects/portfolio/jesmond-2.webp", alt: "Genuine Apex installation at Jesmond" }] },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ window?: string | string[]; category?: string | string[] }> }) {
  const params = await searchParams;
  const all = (await publishedJournalRows()).flatMap(row => {
    const story = storyBySlug(row.slug);
    return story ? [{ row, story: { ...story, title: row.title || story.title, dek: row.excerpt || story.dek } }] : [];
  });
  const selectedWindow = typeof params.window === "string" && all.some(s => s.story.windowId === params.window) ? params.window : "";
  const selectedCategory = typeof params.category === "string" && journalCategories.some(c => c === params.category) ? params.category : "";
  const stories = all.filter(s => (!selectedWindow || s.story.windowId === selectedWindow) && (!selectedCategory || s.row.category === selectedCategory));
  const windowIds=[...new Set(all.map(s=>s.story.windowId).filter(Boolean))];
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Apex Journal", url: `https://www.apexcurtains.com${COLLECTION_URL}`, mainEntity: { "@type": "ItemList", itemListElement: stories.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.story.title, url: `https://www.apexcurtains.com${articlePath(s.story)}` })) } };
  return <main className="ed-page journal-index">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
    <header className="studio-wrap journal-masthead">
      <Link className="ed-text-link" href="/advice">Advice</Link>
      <p className="ed-kicker">Architecture / Cloth / Everyday living</p>
      <h1>Apex <em>Journal.</em></h1>
      <div className="journal-intro"><h2>The art of dressing<br />architectural windows.</h2><p>Look beyond the glazing. Explore the folds, materials, changing light and small decisions that make an exceptional room comfortable to live in.</p></div>
    </header>
    {all[0] && <figure className="studio-wrap journal-cover"><StoryImage story={all[0].story} eager /><figcaption>{all[0].story.hero.caption} <Link href={articlePath(all[0].story)}>Read the opening story</Link></figcaption></figure>}
    <section className="studio-wrap journal-browse" aria-labelledby="journal-browse-title">
      <div className="journal-browse-heading"><h2 id="journal-browse-title">Find your next perspective.</h2><p>{all.length ? `${all.length} stories, written around the way a room is used.` : "The collection is being prepared. Explore the window library or discuss your room with Apex."}</p></div>
      <form method="get" action={COLLECTION_URL} className="journal-filters">
        <label>Window type<select name="window" defaultValue={selectedWindow}><option value="">All window types</option>{windowIds.map(id => <option key={id} value={id}>{id.replaceAll("-", " ")}</option>)}</select></label>
        <label>Editorial category<select name="category" defaultValue={selectedCategory}><option value="">All editorial categories</option>{journalCategories.map(c => <option key={c}>{c}</option>)}</select></label>
        <button type="submit" className="ed-button">Explore stories</button>
        {(selectedWindow || selectedCategory) && <Link className="ed-text-link" href={COLLECTION_URL}>Show all stories</Link>}
      </form>
      <p className="ed-caption" role="status">{stories.length} {stories.length === 1 ? "story" : "stories"} in this view</p>
      <div className="journal-story-grid">{stories.map(({ story, row }) => <article className="ed-collection-story journal-story" key={story.id}>
        <Link className="journal-story-photo" href={articlePath(story)} aria-label={story.title}><StoryImage story={story} /></Link>
        <p className="ed-kicker">{row.category} / {story.windowId ? story.windowId.replaceAll("-", " ") : "Room styling"}</p>
        <h2><Link href={articlePath(story)}>{story.headline}</Link></h2><p>{story.dek}</p>
        <p className="ed-caption">{story.hero.kind === "genuine" ? "Genuine Apex installation photograph" : "AI-generated architectural concept, not an Apex installation"}</p>
        <Link className="ed-text-link" href={articlePath(story)}>Read the story <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
    </section>
    <section className="ed-next studio-wrap"><p className="ed-kicker">From an idea to your room</p><h2>Begin with your architecture.</h2><p>Explore technical guidance for 38 window categories, or share photographs and approximate dimensions for an initial guide price and a complimentary home consultation.</p><Link className="ed-button" href="/architectural-curtain-project-planner">Discuss your room with Apex</Link><Link className="ed-text-link" href="/window-types">Explore the Architectural Window Library</Link></section>
  </main>;
}
