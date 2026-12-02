import Link from "next/link";
import {
  articlePath,
  COLLECTION_TITLE,
  COLLECTION_URL,
  journalStories,
} from "@/lib/journal/content";
import "./connections.css";

export function DressingReadLink({ windowId }: { windowId: string }) {
  const review=process.env.VERCEL_ENV==="preview"||(process.env.JOURNAL_WEBSITE_PREVIEW==="1"&&process.env.VERCEL_ENV!=="production");
  const story = journalStories.find((s) => s.windowId === windowId && (!s.releaseState||review));
  if (!story) return null;
  return (
    <aside
      className="ed-connection studio-wrap"
      aria-label="Related curtain styling article"
    >
      <p>From the Apex Journal</p>
      <h2>How will the room feel?</h2>
      <Link href={articlePath(story)}>{story.title}</Link>
      <Link href={COLLECTION_URL}>
        Explore the architectural dressing collection
      </Link>
    </aside>
  );
}
export function DressingGateway() {
  return (
    <aside
      className="ed-connection studio-wrap"
      aria-label="Architectural curtain styling stories"
    >
      <p>Materials in the room</p>
      <h2>{COLLECTION_TITLE}</h2>
      <nav aria-label="Curtain dressing articles">
        {journalStories.slice(0,5).map((s) => (
          <Link key={s.id} href={articlePath(s)}>
            {s.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
export function DressingCollectionPromo() {
  return (
    <aside className="ed-connection ed-collection-promo studio-wrap">
      <p>Apex Journal / A collection</p>
      <h2>{COLLECTION_TITLE}</h2>
      <p>
        Shape, scale, cloth and the way a room is lived in. Explore visual
        stories for architectural glazing.
      </p>
      <Link href={COLLECTION_URL}>Discover the collection</Link>
    </aside>
  );
}
