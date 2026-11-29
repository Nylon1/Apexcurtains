export type WindowFamily = "Shaped" | "Tall" | "Wide" | "Curved";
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
  | "wide"
  | "facade"
  | "curve"
  | "corner"
  | "wrap";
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

// Published routes only. The nine future guides use clearly named existing guidance
// until the Curved reference is approved; they are not placeholder landing pages.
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
    description: "Three-sided glazing with an asymmetric fall.",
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
    family: ["Shaped"],
    geometry: "arch",
    description: "Preserve the arch or cover the whole opening.",
    href: "/curtain-tracks",
    forthcoming: true,
    linkLabel: "Read the track guide",
  },
  {
    id: "heritage-gothic",
    title: "Heritage & Gothic",
    family: ["Shaped"],
    geometry: "gothic",
    description: "Pointed arches, historic fabric and sensitive fixing.",
    href: "/curtain-tracks",
    forthcoming: true,
    linkLabel: "Read the track guide",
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
    href: "/tall-window-curtains",
    forthcoming: true,
    linkLabel: "Explore tall curtains",
  },
  {
    id: "atrium",
    title: "Atrium",
    family: ["Tall", "Wide"],
    geometry: "atrium",
    description: "Glazed internal volumes with several users and levels.",
    href: "/high-level-curtain-installation",
    forthcoming: true,
    linkLabel: "Explore high-level installation",
  },
  {
    id: "stairwell",
    title: "Stairwell",
    family: ["Tall"],
    geometry: "stair",
    description: "Keep movement, stairs and future access clear.",
    href: "/tall-window-curtains",
    forthcoming: true,
    linkLabel: "Explore tall curtains",
  },
  {
    id: "panoramic",
    title: "Panoramic",
    family: ["Wide"],
    geometry: "wide",
    description: "Balance broad views with practical stacking space.",
    href: "/large-window-curtains",
    forthcoming: true,
    linkLabel: "Explore large windows",
  },
  {
    id: "glass-facade",
    title: "Glass façade",
    family: ["Tall", "Wide"],
    geometry: "facade",
    description: "Coordinate curtains with the building envelope.",
    href: "/oversized-architectural-curtains",
    forthcoming: true,
    linkLabel: "Explore oversized curtains",
  },
  {
    id: "oversized",
    title: "Oversized",
    family: ["Tall", "Wide"],
    geometry: "wide",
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
    href: "/curtain-tracks",
    forthcoming: true,
    linkLabel: "Read the track guide",
  },
  {
    id: "wraparound",
    title: "Wraparound",
    family: ["Wide", "Curved"],
    geometry: "wrap",
    description: "Several elevations, opening zones and return bends.",
    href: "/oversized-architectural-curtains",
    forthcoming: true,
    linkLabel: "Explore oversized curtains",
  },
  {
    id: "barn",
    title: "Barn conversion",
    family: ["Shaped", "Tall"],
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
];

export const architecturalWindowLabels: Record<string, string> = {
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
};
export function resolveArchitecturalWindow(
  value: string | string[] | undefined,
): string {
  return typeof value === "string" &&
    Object.hasOwn(architecturalWindowLabels, value)
    ? architecturalWindowLabels[value]
    : "";
}
