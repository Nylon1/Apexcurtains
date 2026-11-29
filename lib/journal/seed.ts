import {
  journalStories,
  journalSources,
  storyMarkdown,
  type JournalStory,
} from "./content";
import type { Draft, DraftFields } from "./model";

export const mediaLibrary = journalStories.map((s) => ({
  src: s.hero.src,
  kind: s.hero.kind as "genuine" | "concept",
  label: s.hero.caption,
  alt: s.hero.alt,
  articleRef: s.id,
}));
export function referenceDrafts(): Draft[] {
  return journalStories.map((s, i) => ({
    id: `25000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
    topicRef: `window:${s.windowId}:0`,
    articleRef: s.id,
    windowId: s.windowId,
    title: s.title,
    slug: s.slug,
    excerpt: s.dek,
    body: storyMarkdown(s),
    intent: `Room-side styling, proportion and everyday arrangements for ${s.windowId} glazing. Complement the existing technical guide without repeating its specification advice.`,
    sourceUrls: s.sourceIds.map((id) => journalSources[id].url),
    technicalNotes: s.states.map((state) => state.note).join("\n"),
    mediaSrc: s.hero.src,
    mediaKind: s.hero.kind as "genuine" | "concept",
    rightsConfirmed: false,
    rightsNote: "",
    intentReviewed: false,
    revision: 2,
    version: 1,
    reviews: [],
    status: "draft",
    updatedAt: "2026-11-29T23:00:00.000Z",
  }));
}
export function draftInput(d: Draft): DraftFields {
  const {
    topicRef,
    articleRef,
    windowId,
    title,
    slug,
    excerpt,
    body,
    intent,
    sourceUrls,
    technicalNotes,
    mediaSrc,
    mediaKind,
    rightsConfirmed,
    intentReviewed,
    rightsNote,
  } = d;
  return {
    topicRef,
    articleRef,
    windowId,
    title,
    slug,
    excerpt,
    body,
    intent,
    sourceUrls,
    technicalNotes,
    mediaSrc,
    mediaKind,
    rightsConfirmed,
    intentReviewed,
    rightsNote,
  };
}
// An editor can preview changed words with the established template. The public
// review edition stays unchanged until a separate publication is authorised.
export function storyForDraft(d: Draft): JournalStory | undefined {
  const base = journalStories.find((s) => s.id === d.articleRef);
  if (!base) return undefined;
  const media = mediaLibrary.find((m) => m.src === d.mediaSrc);
  const sections = d.body
    .split(/^## /m)
    .filter((s) => s.trim())
    .map((s, i) => ({
      id: `draft-section-${i}`,
      title: s.split("\n")[0].trim(),
      text: s.slice(s.indexOf("\n") + 1).trim(),
    }));
  return {
    ...base,
    title: d.title,
    dek: d.excerpt,
    slug: d.slug,
    posterTitle: d.title,
    headline:d.title===base.title?base.headline:d.title,
    sections,
    hero: {
      ...base.hero,
      src: d.mediaSrc,
      kind: d.mediaKind,
      alt: media?.alt || base.hero.alt,
      caption: media?.label || base.hero.caption,
    },
  };
}
