import type { WindowFamily } from "./catalogue";

// Homepage groups reference the existing catalogue; no duplicate guide records.
export const architecturalFamilies: {
  id: string; name: WindowFamily; title: string; description: string;
  src: string; alt: string; width: number; height: number; caption: string;
  concept?: string; windowIds: string[];
}[] = [
  {
    id: "shaped", name: "Shaped", title: "Shaped & Geometric",
    description: "Apex, triangular, angled and distinctive feature windows.",
    src: "/projects/pinch-pleat-curtains-oxford-oxford.jpeg", width: 1600, height: 1200,
    alt: "Genuine Oxford Apex installation with curtains following both slopes of a glazed gable",
    caption: "Oxford · Genuine Apex installation",
    windowIds: ["apex", "triangular", "angled", "gable", "trapezoidal", "circular", "half-moon", "polygonal", "sawtooth"],
  },
  {
    id: "tall", name: "Tall", title: "Tall & Multi-Level",
    description: "Double-height rooms, atriums, mezzanines and high windows.",
    src: "/architectural-windows/triple-height-concept.webp", width: 1536, height: 1024,
    alt: "Illustrative triple-height rectangular glazing with long curtains and two upper galleries establishing the height",
    caption: "AI-generated concept · Not an Apex installation", concept: "triple-height",
    windowIds: ["double-height", "triple-height", "atrium", "stairwell", "mezzanine", "clerestory", "split-level"],
  },
  {
    id: "wide", name: "Wide", title: "Wide & Expansive",
    description: "Panoramic glazing, glass façades and expansive openings.",
    src: "/architectural-windows/panoramic-concept.webp", width: 1536, height: 1024,
    alt: "Illustrative broad panoramic glazed wall with cream curtains stacked at either end",
    caption: "AI-generated concept · Not an Apex installation", concept: "panoramic",
    windowIds: ["panoramic", "glass-facade", "oversized", "large", "glass-box-extension", "retractable-glass-wall", "pivot-door"],
  },
  {
    id: "curved", name: "Curved", title: "Curved & Multi-Angle",
    description: "Curved, corner, wraparound, bow and bay windows.",
    src: "/architectural-windows/curved-concept.webp", width: 1536, height: 1024,
    alt: "Illustrative curved glazed wall with a matching curtain route and independent voile layer",
    caption: "AI-generated concept · Not an Apex installation", concept: "curved",
    windowIds: ["curved", "corner", "wraparound", "bow", "oversized-bay"],
  },
  {
    id: "heritage", name: "Heritage", title: "Heritage & Period",
    description: "Arched, Gothic, Palladian and Georgian architecture.",
    src: "/architectural-windows/heritage-gothic-concept.webp", width: 1536, height: 1024,
    alt: "Illustrative pointed Gothic stone window with a level curtain track above the arch",
    caption: "AI-generated concept · Not an Apex installation", concept: "heritage-gothic",
    windowIds: ["arched", "heritage-gothic", "palladian", "georgian-sash", "dormer"],
  },
  {
    id: "spaces", name: "Spaces", title: "Architectural Spaces",
    description: "Penthouses, conversions, courtyards and specialist interiors.",
    src: "/architectural-windows/industrial-conversion-concept.webp", width: 1536, height: 1024,
    alt: "Illustrative industrial conversion with exposed brick, steel beams and curtains beside large factory windows",
    caption: "AI-generated concept · Not an Apex installation", concept: "industrial-conversion",
    windowIds: ["barn", "industrial-conversion", "penthouse", "courtyard", "orangery"],
  },
];
