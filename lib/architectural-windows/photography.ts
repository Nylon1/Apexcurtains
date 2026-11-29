export const directoryPhotography: Record<
  string,
  { src: string; alt: string; label: string }
> = Object.fromEntries([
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
    ["triangular", "hemel-hempstead-3", "Hemel Hempstead"],
    ["angled", "solihull-5", "Solihull"],
    ["gable", "norwich-1", "Norwich"],
    ["barn", "windermere-2", "Windermere"],
    ["large", "cotswold-1", "Cotswold"],
  ].map(([id, file, place]) => [
    id,
    {
      src: `/projects/portfolio/${file}.webp`,
      alt: `Genuine Apex curtain installation in ${place}`,
      label: `Apex / ${place}`,
    },
  ]),
  [
    "double-height",
    {
      src: "/projects/tall-dining-room-curtains.jpg",
      alt: "Genuine Apex double-height dining room curtains",
      label: "Apex / Double-height dining room",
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
