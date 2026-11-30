import apex from "./story-apex.json";
import curved from "./story-curved.json";
import tall from "./story-double-height.json";
import panoramic from "./story-panoramic.json";
import arched from "./story-arched.json";
import {launchStories} from "./launch";
import type { AdvicePost } from "@/lib/advice-posts";
import { forestSource } from "@/lib/architectural-windows/technical";

export type JournalStory = {
  id: string;
  windowId: string;
  slug: string;
  title: string;
  headline: string;
  dek: string;
  layout: string;
  hero: {
    src: string;
    width: number;
    height: number;
    alt: string;
    kind: string;
    caption: string;
    project?: string;
    concept?: string;
  };
  specialist: string;
  visualiser: string;
  palette: { name: string; hex: string }[];
  project: { slug: string; reason: string };
  states: { id: string; label: string; title: string; note: string }[];
  sections: { id: string; title: string; text: string }[];
  sourceIds: string[];
  relatedAdvice: string[];
  socialHook: string;
  posterTitle: string;
  relatedArticles?: string[];
  researchDate?: string;
  research?: {readerTask:string;differentFrom:string;limits:string};
};
export const referenceStories = [
  apex,
  curved,
  tall,
  panoramic,
  arched,
] as JournalStory[];
export const journalStories=[...referenceStories,...launchStories];
export const COLLECTION_SLUG = "the-art-of-dressing-architectural-windows";
export const COLLECTION_URL = `/advice/${COLLECTION_SLUG}`;
export const COLLECTION_TITLE = "The Art of Dressing Architectural Windows";
export const journalSources: Record<
  string,
  { title: string; url: string; basis: string }
> = {
  ...Object.fromEntries(
    ["ks", "cs", "shuttle", "fabric-height"].map((id) => {
      const s = forestSource(id);
      return [
        id,
        {
          title: s.title,
          url: s.url,
          basis:
            "Existing governed manufacturer source. System suitability remains project-specific.",
        },
      ];
    }),
  ),
  fes: {
    title: "Forest Wave System",
    url: "https://www.forestgroup.com/en/products/fes-forest-easyfold-system",
    basis:
      "Compatible wave hardware and horizontally curved tracks. Not an approval for operation on a slope or vertical arch.",
  },
  pt: {
    title: "Prestigious Textiles: fabric and lining guidance",
    url: "https://www.prestigious.co.uk/faqs/",
    basis:
      "Fabric selection, lining, light and pattern considerations. General advice is not a specification for a complete installed curtain.",
  },
};
export function storyBySlug(slug: string) {
  return journalStories.find((s) => s.slug === slug);
}
export function storyById(id: string) {
  return journalStories.find((s) => s.id === id);
}
export function journalEdition(id:string){
  if(!storyById(id))throw new Error("Unknown Journal article.");
  return referenceStories.some(s=>s.id===id)?"R02":"R03";
}
export function storyMarkdown(s: JournalStory) {
  return s.sections
    .map((section) => `## ${section.title}\n\n${section.text}`)
    .join("\n\n");
}
export function storyPost(
  s: JournalStory,
  index = journalStories.indexOf(s),
): AdvicePost {
  return {
    id: String(-8101 - index),
    title: s.title,
    slug: s.slug,
    category: "Style",
    excerpt: s.dek,
    content: storyMarkdown(s),
    image_url: s.hero.src,
    published: true,
    featured: false,
    meta_title: `${s.title} | Apex Curtains`,
    meta_description: s.dek,
    related_service: s.specialist.slice(1),
  };
}
// A review-branch edition of the existing Advice inventory. No CMS rows are written.
// The established apex URL is replaced in this view, never duplicated.
export function journalCmsTakesPrecedence(row: {
  slug?: string | null;
  updated_at?: string | null;
}) {
  if (!row.slug || !storyBySlug(row.slug)) return false;
  // Preserve later work in the existing Advice CMS. Only the audited apex record
  // has a pre-existing edition; all later CMS editions take precedence.
  if (row.slug !== apex.slug) return true;
  return (
    !!row.updated_at &&
    Date.parse(row.updated_at.replace(" ", "T")) >
      Date.parse("2026-11-27T14:00:20.366Z")
  );
}
export function withJournalEditions<
  T extends { slug?: string | null; updated_at?: string | null },
>(posts: T[], suppressed: string[] = []): (T | AdvicePost)[] {
  const slugs = new Set(journalStories.map((s) => s.slug));
  const cmsSlugs = new Set(
    posts.filter(journalCmsTakesPrecedence).map((p) => p.slug),
  );
  return [
    ...posts.filter(
      (p) => !p.slug || !slugs.has(p.slug) || cmsSlugs.has(p.slug),
    ),
    ...journalStories
      .filter((s) => !cmsSlugs.has(s.slug) && !suppressed.includes(s.slug))
      .map((s) => storyPost(s)),
    {
      id: "-8190",
      title: COLLECTION_TITLE,
      slug: COLLECTION_SLUG,
      category: "Collection",
      published: true,
      excerpt:
        "Twenty-five considered approaches to shape, scale, light and the way a room is lived in.",
      content: "",
      image_url: apex.hero.src,
    },
  ];
}
export function articlePath(s: JournalStory) {
  return `/advice/${s.slug}`;
}
export function articleConsultation(s: JournalStory, source = "direct") {
  return `/architectural-curtain-project-planner?${new URLSearchParams({ journal: s.id, source, window: s.windowId })}`;
}
export const dressingLinks = [
  { href: "/curtain-fabrics", label: "Fabric and texture" },
  { href: "/curtain-linings", label: "Lining and light" },
  { href: "/curtain-headings", label: "Headings and fullness" },
  { href: "/curtain-tiebacks", label: "Tiebacks and silhouette" },
  { href: "/curtain-colours-and-tones", label: "Colour in the room" },
  { href: "/curtain-care-and-styling", label: "Dressing and care" },
];
