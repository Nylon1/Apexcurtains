import { phaseTwoCatalogue } from "./phase-two-catalogue";
export const directoryPhotography: Record<
  string,
  { src: string; alt: string; label: string; position?: string }
> = Object.fromEntries([
  ...phaseTwoCatalogue.map(item => [item.id, { src: `/architectural-windows/${item.id}-concept.webp`, alt: `Illustrative ${item.title.toLowerCase()} curtain concept, not an Apex installation`, label: "Illustrative concept" }]),
  ...[
    "curved",
    "panoramic",
    "corner",
    "wraparound",
    "glass-facade",
    "triple-height",
    "arched",
    "atrium",
    "stairwell",
    "heritage-gothic",
  ].map((id) => [
    id,
    {
      src: `/architectural-windows/${id}-concept.webp`,
      alt: `Illustrative ${id.replaceAll("-", " ")} curtain concept, not an Apex installation`,
      label: "Illustrative concept",
    },
  ]),
  ...[
    ["apex", "jesmond-2", "Jesmond"],
    ["angled", "hemel-hempstead-6", "Hemel Hempstead"],
    ["gable", "hemel-hempstead-3", "Hemel Hempstead"],
    ["barn", "windermere-2", "Windermere"],
    ["large", "cotswold-1", "Cotswold"],
  ].map(([id, file, place]) => [
    id,
    {
      src: `/projects/portfolio/${file}.webp`,
      alt: `Genuine Apex curtain installation in ${place}`,
      label: `Apex / ${place}`,
      position:
        id === "gable" ? "50% 22%" : id === "angled" ? "50% 30%" : "50% 45%",
    },
  ]),
  [
    "triangular",
    {
      src: "/projects/peterborough-bedroom-blackout-curtains-peterborough.jpeg",
      alt: "Genuine Apex Peterborough curtains framing triangular upper glazing above bedroom doors",
      label: "Apex / Peterborough",
      position: "50% 5%",
    },
  ],
  [
    "double-height",
    {
      src: "/projects/tall-dining-room-curtains.jpg",
      alt: "Genuine Apex double-height dining room curtains",
      label: "Apex / Double-height dining room",
      position: "50% 20%",
    },
  ],
  [
    "oversized",
    {
      src: "/projects/tall-window-finished-room.webp",
      alt: "Genuine Apex curtains at tall black-framed glazing",
      label: "Apex / Tall black-framed window",
    },
  ],
]);
