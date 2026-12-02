import { phaseTwoCatalogue } from "./phase-two-catalogue";
export type WindowFamily = "Shaped" | "Tall" | "Wide" | "Curved" | "Heritage" | "Spaces";
export type WindowGeometry =
  | "apex"
  | "triangle"
  | "slope"
  | "arch"
  | "gothic"
  | "tall"
  | "triple"
  | "atrium"
  | "stair"
  | "oversized"
  | "wide"
  | "facade"
  | "curve"
  | "corner"
  | "wrap"
  | "trapezoidal" | "circular" | "half-moon" | "polygonal" | "sawtooth"
  | "mezzanine" | "clerestory" | "industrial-conversion" | "penthouse" | "split-level"
  | "courtyard" | "orangery" | "glass-box-extension" | "retractable-glass-wall" | "pivot-door"
  | "bow" | "oversized-bay" | "palladian" | "georgian-sash" | "dormer";
export type WindowEntry = {
  id: string;
  title: string;
  family: WindowFamily[];
  geometry: WindowGeometry;
  description: string;
  href: string;
  forthcoming?: boolean;
  linkLabel?: string;
};

// Existing categories retain their URLs; the architectural collection adds distinct guides.
export const windowCatalogue: WindowEntry[] = [
  {
    id: "apex",
    title: "Apex",
    family: ["Shaped"],
    geometry: "apex",
    description: "A peak, two slopes and a shaped curtain line.",
    href: "/apex-curtains",
  },
  {
    id: "triangular",
    title: "Triangular",
    family: ["Shaped"],
    geometry: "triangle",
    description: "Triangular glazing, shaped heads and changing curtain drops.",
    href: "/triangular-window-curtains",
  },
  {
    id: "angled",
    title: "Angled",
    family: ["Shaped"],
    geometry: "slope",
    description: "Single slopes and offset rooflines.",
    href: "/angled-window-curtains",
  },
  {
    id: "gable",
    title: "Gable end",
    family: ["Shaped", "Tall"],
    geometry: "apex",
    description: "The full glazed end of a vaulted room.",
    href: "/gable-end-curtains",
  },
  {
    id: "arched",
    title: "Arched",
    family: ["Shaped", "Heritage"],
    geometry: "arch",
    description: "Preserve the arch or cover the whole opening.",
    href: "/arched-window-curtains",
  },
  {
    id: "heritage-gothic",
    title: "Heritage & Gothic",
    family: ["Shaped", "Heritage"],
    geometry: "gothic",
    description: "Pointed arches, historic fabric and sensitive fixing.",
    href: "/heritage-gothic-window-curtains",
  },
  {
    id: "double-height",
    title: "Tall & double-height",
    family: ["Tall"],
    geometry: "tall",
    description: "Long curtain drops and two-storey rooms.",
    href: "/tall-window-curtains",
  },
  {
    id: "triple-height",
    title: "Triple-height",
    family: ["Tall"],
    geometry: "triple",
    description: "Coordinate multiple levels, access and fabric weight.",
    href: "/triple-height-window-curtains",
  },
  {
    id: "atrium",
    title: "Atrium",
    family: ["Tall", "Wide", "Spaces"],
    geometry: "atrium",
    description: "Glazed internal volumes with several users and levels.",
    href: "/atrium-window-curtains",
  },
  {
    id: "stairwell",
    title: "Stairwell",
    family: ["Tall"],
    geometry: "stair",
    description: "Keep movement, stairs and future access clear.",
    href: "/stairwell-window-curtains",
  },
  {
    id: "panoramic",
    title: "Panoramic",
    family: ["Wide"],
    geometry: "wide",
    description: "Balance broad views with practical stacking space.",
    href: "/panoramic-window-curtains",
  },
  {
    id: "glass-facade",
    title: "Glass façade",
    family: ["Tall", "Wide"],
    geometry: "facade",
    description: "Coordinate curtains with the building envelope.",
    href: "/glass-facade-curtains",
  },
  {
    id: "oversized",
    title: "Oversized",
    family: ["Tall", "Wide"],
    geometry: "oversized",
    description: "Consider scale, construction and operation together.",
    href: "/oversized-architectural-curtains",
  },
  {
    id: "curved",
    title: "Curved",
    family: ["Curved"],
    geometry: "curve",
    description: "Curtains that follow glazing as it turns through the room.",
    href: "/curved-window-curtains",
  },
  {
    id: "corner",
    title: "Corner",
    family: ["Wide", "Curved"],
    geometry: "corner",
    description: "One continuous route or two independent curtains.",
    href: "/corner-window-curtains",
  },
  {
    id: "wraparound",
    title: "Wraparound",
    family: ["Wide", "Curved"],
    geometry: "wrap",
    description: "Several elevations, opening zones and return bends.",
    href: "/wraparound-window-curtains",
  },
  {
    id: "barn",
    title: "Barn conversion",
    family: ["Shaped", "Tall", "Heritage", "Spaces"],
    geometry: "apex",
    description: "Exposed structure, vaulted ceilings and generous glazing.",
    href: "/barn-conversion-curtains",
  },
  {
    id: "large",
    title: "Large windows",
    family: ["Wide"],
    geometry: "wide",
    description: "Wide openings, patio doors and full-height glass.",
    href: "/large-window-curtains",
  },
  ...phaseTwoCatalogue,
];

export const architecturalWindowLabels: Record<string, string> = {
  ...Object.fromEntries(phaseTwoCatalogue.map(item => [item.id, item.title])),
  apex: "Apex or gable",
  gable: "Apex or gable",
  triangular: "Triangular",
  angled: "Single slope or angled",
  "double-height": "Double-height",
  curved: "Curved or bay",
  panoramic: "Panoramic",
  corner: "Corner",
  wraparound: "Wraparound",
  "glass-facade": "Glass façade",
  "triple-height": "Triple-height",
  arched: "Arched",
  atrium: "Atrium",
  stairwell: "Stairwell",
  "heritage-gothic": "Heritage or Gothic",
  barn: "Barn conversion",
  large: "Large windows",
  oversized: "Oversized architectural glazing",
};
export function resolveArchitecturalWindow(
  value: string | string[] | undefined,
): string {
  return typeof value === "string" &&
    Object.hasOwn(architecturalWindowLabels, value)
    ? architecturalWindowLabels[value]
    : "";
}
