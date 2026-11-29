import type { WindowFamily, WindowGeometry } from "./catalogue";

export const architecturalFamilies: {
  id: string;
  name: WindowFamily;
  geometry: WindowGeometry;
  hint: string;
  title: string;
  text: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  project?: string;
  concept?: string;
}[] = [
  {
    id: "shaped",
    name: "Shaped",
    geometry: "apex",
    hint: "Peaks, slopes & arches",
    title: "Follow the roofline. Frame the view.",
    text: "Apex, triangular and gable-end curtains are central to our work. Explore changing drops, shaped headings and carefully placed stacks — with dedicated guidance for arches and historic glazing too.",
    src: "/projects/portfolio/jesmond-2.webp",
    width: 960,
    height: 1280,
    alt: "Genuine Apex installation at Jesmond: taupe curtains trace a peaked gable above full-height glazing and a separate voile layer",
    caption: "Jesmond · Genuine Apex installation",
    project: "/gallery/jesmond",
  },
  {
    id: "tall",
    name: "Tall",
    geometry: "triple",
    hint: "Height, light & volume",
    title: "Give height a softer presence.",
    text: "Long drops connect the levels of a room. Plan the cloth, track, operation and future access together, from a double-height home to an atrium or stairwell.",
    src: "/projects/tall-dining-room-curtains.jpg",
    width: 1085,
    height: 1280,
    alt: "Genuine Apex curtains and voiles across double-height dining-room glazing, with an upper gallery visible beside the window",
    caption: "Double-height dining room · Genuine Apex installation",
    project: "/gallery/double-height-dining-room",
  },
  {
    id: "wide",
    name: "Wide",
    geometry: "wide",
    hint: "Outlooks & open corners",
    title: "Keep the outlook. Consider the edges.",
    text: "Broad glazing asks where the curtains will gather, how doors stay clear and which views remain open. Compare panoramic windows, corners, wraparound rooms and glass façades.",
    src: "/architectural-windows/panoramic-concept.webp",
    width: 1536,
    height: 1024,
    alt: "Illustrative panoramic interior with a broad horizontal glazed wall, lake outlook and cream curtains at each end; not an Apex installation",
    caption:
      "Panoramic glazing · AI-generated architectural concept, not an Apex installation",
    concept: "panoramic",
  },
  {
    id: "curved",
    name: "Curved",
    geometry: "curve",
    hint: "Curves, bends & returns",
    title: "Let the curtain follow the room.",
    text: "A continuous curve, a corner and a sequence of returns need different track decisions. Explore the geometry, the folds and the opening arrangement before the ceiling is finished.",
    src: "/architectural-windows/curved-concept.webp",
    width: 1536,
    height: 1024,
    alt: "Illustrative curved glazed wall with a matching level curtain route and independent voile layer; not an Apex installation",
    caption:
      "Curved glazing · AI-generated architectural concept, not an Apex installation",
    concept: "curved",
  },
];
