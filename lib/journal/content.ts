import apex from "./story-apex.json";
import curved from "./story-curved.json";
import tall from "./story-double-height.json";
import panoramic from "./story-panoramic.json";
import arched from "./story-arched.json";
import {launchStories} from "./launch";
import {next25Stories} from "./next25";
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
  editorialCategory?: string;
  comparisonKind?: string;
  guideLabel?: string;
  releaseState?: "draft";
};
export const referenceStories = [
  apex,
  curved,
  tall,
  panoramic,
  arched,
] as JournalStory[];
export const journalStories=[...referenceStories,...launchStories,...next25Stories];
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
  historic:{title:"Historic England: living in a listed building",url:"https://historicengland.org.uk/advice/your-home/owning-historic-property/listed-building/",basis:"Identify significant fabric and seek appropriate conservation advice. This editorial does not determine consent requirements for an individual project or jurisdiction."},
  dulux:{title:"Dulux: colour and north- or south-facing rooms",url:"https://www.dulux.co.uk/en/expert-help/dr-dulux-how-decorate-north-south-facing-rooms",basis:"A paint manufacturer's qualitative colour perspective. Applying it to a curtain palette is an Apex editorial recommendation, not a measured lighting result or fabric colour guarantee."},
  velvet:{title:"Fischbacher 1819: velvet production and care",url:"https://fischbacher1819.com/en/news/velvet-production-and-care",basis:"Pile construction and direction affect appearance. This independent textile reference is not an assertion that Apex supplies the cited collection or that its care instructions apply to another fabric."},
};
export function storyBySlug(slug: string) {
  return journalStories.find((s) => s.slug === slug);
}
export function storyById(id: string) {
  return journalStories.find((s) => s.id === id);
}
export function journalEdition(id:string){
  if(!storyById(id))throw new Error("Unknown Journal article.");
  if(next25Stories.some(s=>s.id===id))return "R04";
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
