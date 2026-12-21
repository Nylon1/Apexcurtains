import approvedBay from "@/lib/installation-curved-bay.json";
import approvedLayered from "@/lib/installation-layered-windows.json";
import lShapedBedroom from "@/lib/installation-l-shaped-bedroom.json";
import fourWindowWall from "@/lib/installation-four-window-wall.json";
import pelmetBox from "@/lib/installation-pelmet-box.json";
import wideWallCurtains from "@/lib/installation-wide-wall-curtains.json";
import sevenMetreMotorised from "@/lib/installation-seven-metre-motorised.json";
import curvedMotorisedRoom from "@/lib/installation-curved-motorised-room.json";
import archedVoile from "@/lib/installation-arched-voile.json";
import voilesBehindArches from "@/lib/installation-voiles-behind-arches.json";
import type { Project } from "@/lib/gallery-projects";
import type { PortfolioStory } from "@/lib/portfolio-types";

const installationStudies: Record<string, PortfolioStory> = {
  "tall-curtains-curved-residential-bay": approvedBay as PortfolioStory,
  "tall-layered-curtains-and-voiles": approvedLayered as PortfolioStory,
  "tall-l-shaped-bedroom-curtains-and-voiles": lShapedBedroom as PortfolioStory,
  "four-window-curtain-stack-back": fourWindowWall as PortfolioStory,
  "tall-wave-curtains-pelmet-box": pelmetBox as PortfolioStory,
  "wide-wall-heavy-pinch-pleat-curtains": wideWallCurtains as PortfolioStory,
  "seven-metre-layered-motorised-curtains": sevenMetreMotorised as PortfolioStory,
  "wide-curved-motorised-pencil-pleat-curtains": curvedMotorisedRoom as PortfolioStory,
  "lightweight-voile-following-arched-window": archedVoile as PortfolioStory,
  "voiles-behind-decorative-arches": voilesBehindArches as PortfolioStory,
};

export const publishedInstallationStudies: Record<string, PortfolioStory> = Object.fromEntries(
  Object.entries(installationStudies).filter(([, story]) => story.caseStudy?.status === "approved"),
);

export function isUnpublishedInstallationStudy(slug: string): boolean {
  return installationStudies[slug]?.caseStudy?.status === "draft";
}

/** Drafts never join the published portfolio, its filters or its sitemap. */
export function getInstallationReview(slug: string, studies = installationStudies): Project | null {
  const reviewEnvironment = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";
  const story = studies[slug];
  if (!story || story.caseStudy?.status !== "draft" || !reviewEnvironment) return null;
  return {
    id: -1001, slug, title: story.title, location: story.label,
    category: story.category, room: story.room, heading: "", lining: "",
    image_url: story.media[0].src, summary: story.summary,
    brief: "", challenge: "", solution: "", result: "", tags: story.themes, story,
  };
}
