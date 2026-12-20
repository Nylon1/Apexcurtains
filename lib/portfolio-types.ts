export type ProjectMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Optional display crop; the enlargement viewer retains the full original framing. */
  heroFraming?: { aspectRatio: number; position: string };
};

export type InstallationCaseStudy = {
  /** Editorial identifier, distinct from a customer's job or order reference. */
  reference: string;
  status: "draft" | "approved";
  seoDescription: string;
  specifications: {
    label: string;
    value: string;
    evidence: "owner-confirmed" | "project-record" | "photograph";
  }[];
  chapters: {
    id: string;
    label: string;
    title: string;
    paragraphs: string[];
    points?: { title: string; text: string }[];
    /** General coordination guidance must not read as an as-built project claim. */
    context?: "project" | "coordination";
  }[];
  evidenceNote: string;
  consultationHref: string;
  reviewer?: { name: string; url?: string };
  publishedAt?: string;
  updatedAt?: string;
};

export type PortfolioStory = {
  title: string;
  label: string;
  summary: string;
  category: string;
  room: string;
  themes: string[];
  technical: { title: string; text: string };
  interior: { title: string; text: string };
  facts: { label: string; value: string }[];
  media: ProjectMedia[];
  film?: { src: string; poster: string; description: string };
  services: { href: string; label: string }[];
  caseStudy?: InstallationCaseStudy;
};

export type PortfolioEdition = {
  projects: Record<string, PortfolioStory>;
  archive: Record<string, PortfolioStory>;
};
