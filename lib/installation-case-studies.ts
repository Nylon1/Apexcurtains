import draft from "@/lib/installation-case-study-draft.json";
import type { Project } from "@/lib/gallery-projects";
import type { PortfolioStory } from "@/lib/portfolio-types";
import { applyPortfolioStory } from "@/lib/portfolio";

export const installationDraftSlug = "tall-curtains-curved-residential-bay";

/** Drafts never join the published portfolio, its filters or its sitemap. */
export function getInstallationReview(slug: string): Project | null {
  const reviewEnvironment = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";
  if (slug !== installationDraftSlug || !reviewEnvironment) return null;
  const story = draft as PortfolioStory;
  return applyPortfolioStory({
    id: -1001, slug, title: story.title, location: story.label,
    category: story.category, room: story.room, heading: "", lining: "",
    image_url: story.media[0].src, summary: story.summary,
    brief: "", challenge: "", solution: "", result: "", tags: story.themes,
  }, story);
}
