import { windowCatalogue } from "@/lib/architectural-windows/catalogue";

export const editions = [
  "Apex Architecture",
  "Apex Interiors",
  "Apex Fabric Journal",
  "Apex Colour Studio",
  "Apex Masterclass",
  "Apex Professional",
] as const;
export const capacityTargets = {
  articles: 10000,
  images: 50000,
  creatives: 40000,
  videos: 5000,
};
export const departments = [
  {
    id: "windows",
    name: "Architectural windows",
    target: 760,
    edition: editions[0],
  },
  {
    id: "dressing",
    name: "Dressing and styling",
    target: 150,
    edition: editions[4],
  },
  {
    id: "fabric",
    name: "Fabrics and textures",
    target: 200,
    edition: editions[2],
  },
  {
    id: "colour",
    name: "Colour combinations",
    target: 180,
    edition: editions[3],
  },
  {
    id: "interiors",
    name: "Interior design styles",
    target: 150,
    edition: editions[1],
  },
  {
    id: "tracks",
    name: "Tracks and motorisation",
    target: 100,
    edition: editions[5],
  },
  {
    id: "linings",
    name: "Linings and light",
    target: 100,
    edition: editions[2],
  },
  {
    id: "rooms",
    name: "Room-by-room inspiration",
    target: 150,
    edition: editions[1],
  },
  {
    id: "property",
    name: "Architecture and property",
    target: 150,
    edition: editions[0],
  },
  {
    id: "seasonal",
    name: "Seasonal living",
    target: 100,
    edition: editions[1],
  },
  {
    id: "headings",
    name: "Headings and fullness",
    target: 80,
    edition: editions[4],
  },
  {
    id: "professional",
    name: "Architects and designers",
    target: 150,
    edition: editions[5],
  },
  {
    id: "care",
    name: "Installation and maintenance",
    target: 100,
    edition: editions[4],
  },
  {
    id: "innovation",
    name: "Design trends and innovation",
    target: 30,
    edition: editions[0],
  },
  {
    id: "commercial",
    name: "Commercial and hospitality",
    target: 100,
    edition: editions[5],
  },
];
const angle: Record<string, string> = {
  apex: "The gable silhouette and the privacy layer are different design decisions",
  triangular: "Keep a triangular outline readable beside everyday furniture",
  angled: "Balance an asymmetric slope without forcing equal curtain drops",
  gable: "Connect a vaulted room, a broad view and a useful evening layer",
  arched: "Reveal the arch by day and agree full or partial coverage at night",
  "heritage-gothic":
    "Frame a pointed arch without hiding its architectural detail",
  "double-height": "Judge scale from the floor and the upper gallery",
  "triple-height": "Bring a three-level glazed volume back to a human scale",
  atrium: "Separate the privacy needs of rooms facing a shared glazed volume",
  stairwell:
    "Balance a vertical view with safe circulation and unreachable fabric",
  panoramic:
    "Keep the outlook, the end stacks and door traffic in the same brief",
  "glass-facade":
    "Give a transparent building envelope an inhabited evening appearance",
  oversized: "Give a large curtain plane a deliberate rhythm and resting place",
  curved:
    "Read the whole sweep, including the ends and the furniture beside it",
  corner:
    "Treat two elevations as one room without assuming one operating route",
  wraparound: "Coordinate several views while preserving usable door zones",
  barn: "Place soft cloth beside retained beams and a strong roofline",
  large: "Make broad residential glazing useful in both open and closed states",
  trapezoidal: "Resolve unequal jamb heights with a deliberate visual balance",
  circular:
    "Choose between exposing the circle and covering a rectangular area",
  "half-moon": "Decide whether the fanlight stays visible after dark",
  polygonal:
    "Separate a faceted outline from the chosen curtain operating line",
  sawtooth: "Keep rooflights distinct from the vertical glazing being dressed",
  mezzanine: "Design a curtain layer that reads from two occupied levels",
  clerestory:
    "Decide which high light should stay open without an inaccessible tieback",
  "industrial-conversion":
    "Soften brick and steel with cloth without claiming an acoustic rating",
  penthouse:
    "Coordinate a wide outlook, terrace access and night-time exposure",
  "split-level": "Relate one curtain line to different finished floor levels",
  courtyard: "Consider the views between rooms, not just the view outside",
  orangery:
    "Dress the vertical perimeter without implying curtain coverage of the lantern",
  "glass-box-extension":
    "Give a transparent corner a supported room-side curtain position",
  "retractable-glass-wall":
    "Give moving glass and curtain stacks separate parking space",
  "pivot-door": "Keep cloth outside the full sweep on both sides of a pivot",
  bow: "Keep the projecting bay and its seat useful when fabric is gathered",
  "oversized-bay": "Make deep returns and several end stacks feel intentional",
  palladian: "Balance the arched centre with the lower side lights",
  "georgian-sash":
    "Keep sash movement and a generous curtain proportion compatible",
  dormer:
    "Use limited headroom without assuming a sloping curtain operating line",
};
const lenses = [
  "A complete styling brief",
  "The open arrangement",
  "Evening privacy",
  "A daytime voile layer",
  "Colour beside the wall",
  "Texture seen from a distance",
  "A heading in the room",
  "Fullness and the resting stack",
  "Tieback choices",
  "Furniture and circulation",
  "Lighting after dark",
  "Summer glare as a design brief",
  "Winter comfort considerations",
  "Pattern and fabric joins",
  "Lining and the finished silhouette",
  "A bedroom interpretation",
  "A living-room interpretation",
  "A professional design brief",
  "Accessible everyday operation",
  "Dressing and long-term care",
];
export type Topic = {
  id: string;
  department: string;
  edition: string;
  windowId?: string;
  title: string;
  intent: string;
  audience: string;
  status: "candidate" | "briefed";
  launch: boolean;
  research: string;
  differentiation: string;
  urlStatus: string;
};
const launchWindows = [
  "apex",
  "curved",
  "double-height",
  "panoramic",
  "arched",
  "triangular",
  "angled",
  "gable",
  "trapezoidal",
  "circular",
  "half-moon",
  "polygonal",
  "sawtooth",
  "mezzanine",
  "clerestory",
  "industrial-conversion",
  "penthouse",
  "split-level",
  "courtyard",
  "orangery",
  "glass-box-extension",
  "retractable-glass-wall",
  "pivot-door",
  "bow",
  "oversized-bay",
];
const generalSubjects: Record<string, string[]> = {
  dressing: [
    "Balanced curtain folds",
    "A natural open stack",
    "Tiebacks beside a doorway",
    "Layered sheers",
    "Pencil pleat character",
    "Pinch pleat rhythm",
    "Wave dressing",
    "A floor-touching hem",
    "A clear moving hem",
    "A curtain leading edge",
    "Professional initial dressing",
    "Reachable daily adjustments",
    "Asymmetric curtain frames",
    "A calm closed backdrop",
    "Curtain layers in small rooms",
  ],
  fabric: [
    "Linen character",
    "Linen blends",
    "Cotton texture",
    "Velvet pile",
    "Recycled polyester",
    "Open woven sheers",
    "Textured plains",
    "Pattern repeats",
    "Wide-width fabrics",
    "Directional cloth",
    "Fabric joins",
    "Lining compatibility",
    "Delicate textiles",
    "Upholstery coordination",
    "Embroidery",
    "Weave scale",
    "Material sampling",
    "Sunlight exposure",
    "Fabric care records",
    "Cloth viewed from both sides",
  ],
  colour: [
    "Warm white",
    "Chalk",
    "Ivory",
    "Oat",
    "Mushroom",
    "Stone",
    "Taupe",
    "Sage",
    "Olive",
    "Pine",
    "Charcoal",
    "Ink",
    "Terracotta",
    "Rust",
    "Muted rose",
    "Clay",
    "Ochre",
    "Lake grey",
  ],
  interiors: [
    "Quiet minimalism",
    "Contemporary country",
    "Mid-century rooms",
    "Modern classic interiors",
    "Soft industrial rooms",
    "Natural-material interiors",
    "Urban lofts",
    "Coastal rooms",
    "Layered traditional rooms",
    "Restrained luxury",
    "Eclectic interiors",
    "Warm modernism",
    "Timber-led interiors",
    "Stone-led rooms",
    "Colour-led rooms",
  ],
  tracks: [
    "Level manual tracks",
    "Curved routes in plan",
    "Independent curtain layers",
    "One-way opening",
    "Centre opening",
    "Recess coordination",
    "Motor service access",
    "An agreed control brief",
    "Commissioning and handover",
    "Complete curtain weight",
  ],
  linings: [
    "Standard lining",
    "Blackout lining",
    "Thermal lining",
    "Interlining",
    "Voile and lining roles",
    "Edge light",
    "Lining viewed outside",
    "Lining care",
    "Additional fabric bulk",
    "Privacy after dark",
  ],
  rooms: [
    "A living room",
    "A bedroom",
    "A dining room",
    "A home office",
    "A nursery",
    "A guest room",
    "A kitchen living space",
    "A reading corner",
    "A landing",
    "A studio",
    "A garden-facing room",
    "An apartment",
    "A family room",
    "An accessible room",
    "A multi-use room",
  ],
  property: [
    "A new-build home",
    "A barn conversion",
    "An urban conversion",
    "A townhouse",
    "A coastal home",
    "A glass extension",
    "A loft",
    "A courtyard home",
    "A rural house",
    "A modern apartment",
    "A period apartment",
    "A penthouse",
    "A timber house",
    "A stone house",
    "A compact home",
  ],
  seasonal: [
    "Low winter sun",
    "Long summer evenings",
    "Spring daylight",
    "Autumn colour",
    "Evening lamps",
    "Holiday guest rooms",
    "A seasonal textile palette",
    "Sunlight care",
    "Ventilation and fabric",
    "A year-round curtain brief",
  ],
  headings: [
    "Single pinch pleat",
    "Double pinch pleat",
    "Triple pinch pleat",
    "Pencil pleat",
    "Compatible wave headings",
    "Heading samples",
    "A defined leading edge",
    "Open-stack proportions",
  ],
  professional: [
    "A concept-stage brief",
    "A design-development review",
    "A coordinated ceiling",
    "A curtain pocket",
    "A structural interface",
    "An electrical brief",
    "A fabric approval",
    "A contractor handover",
    "A maintenance plan",
    "A specification review",
    "A client presentation",
    "An installation programme",
    "A project photo brief",
    "A control schedule",
    "A material library",
  ],
  care: [
    "Curtain dust removal",
    "Fabric-specific cleaning",
    "A lined-curtain care record",
    "High-level removal",
    "Professional rehanging",
    "Motorised daily use",
    "A caught leading edge",
    "Unusual track movement",
    "Voile care",
    "Sunlight and fabric ageing",
  ],
  innovation: [
    "Recycled-content textiles",
    "Repairable curtain hardware",
    "Independent layered control",
    "A digitally coordinated brief",
    "Long-life textile choices",
    "Accessible controls",
  ],
  commercial: [
    "A hotel bedroom",
    "A hotel lounge",
    "A restaurant",
    "A meeting room",
    "A reception space",
    "A serviced apartment",
    "A hospitality suite",
    "A workplace lounge",
    "A public-facing interior",
    "A mixed-use development",
  ],
};
const contexts = [
  "a daylight-led scheme",
  "an evening-use brief",
  "a material comparison",
  "a furniture plan",
  "a privacy conversation",
  "a maintenance brief",
  "a sample review",
  "a colour decision",
  "an operation plan",
  "a consultation checklist",
];
export function buildTopicRegister(): Topic[] {
  const topics: Topic[] = [];
  for (const window of windowCatalogue)
    lenses.forEach((lens, i) => {
      const launch = i === 0 && launchWindows.includes(window.id);
      topics.push({
        id: `window:${window.id}:${i}`,
        department: "windows",
        edition: editions[0],
        windowId: window.id,
        title:
          i === 0
            ? `Dressing ${window.title.toLowerCase()} windows: ${angle[window.id].charAt(0).toLowerCase()}${angle[window.id].slice(1)}`
            : `${window.title}: ${lens.toLowerCase()}`,
        intent: `${angle[window.id]}. Reader task: ${lens.toLowerCase()}.`,
        audience:
          i === 17
            ? "Architects and interior designers"
            : "Homeowners and interior designers",
        status: launch ? "briefed" : "candidate",
        launch,
        research: `Review the ${window.title.toLowerCase()} authority page, existing Advice and approved project evidence. Verify the exact geometry, coverage and operation before illustrating a treatment.`,
        differentiation:
          i === 0
            ? "A room-side editorial about appearance and daily use. Technical selection remains on the specialist page."
            : "Check whether this should be a section of the parent dressing article rather than a separate URL. Search demand has not been verified.",
        urlStatus:
          window.id === "apex" && i === 0
            ? "Reuse established Advice URL"
            : "No public URL reserved before intent review",
      });
    });
  for (const department of departments.filter((d) => d.id !== "windows")) {
    const subjects = generalSubjects[department.id];
    for (let i = 0; i < department.target; i++) {
      const subject = subjects[i % subjects.length],
        context = contexts[Math.floor(i / subjects.length) % contexts.length];
      topics.push({
        id: `${department.id}:${i}`,
        department: department.id,
        edition: department.edition,
        title: `${subject}: ${context}`,
        intent: `Help a reader make ${context} around ${subject.toLowerCase()}.`,
        audience: ["professional", "commercial", "tracks"].includes(
          department.id,
        )
          ? "Professional specifiers"
          : "Homeowners and interior designers",
        status: "candidate",
        launch: false,
        research:
          "A planning combination, not a researched article. Check original evidence, supplier guidance, existing content and demand before commissioning.",
        differentiation:
          "Unvalidated editorial opportunity. Consolidate related intents and reject combinations without a distinct reader benefit.",
        urlStatus: "No public URL reserved",
      });
    }
  }
  return topics;
}
export const launchOrder = launchWindows.map((id) => `window:${id}:0`);
export function normaliseIntent(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter(
      (w) =>
        w.length > 2 &&
        ![
          "the",
          "and",
          "for",
          "with",
          "curtains",
          "curtain",
          "windows",
          "window",
          "how",
          "your",
        ].includes(w),
    );
}
export function similarTopics(
  title: string,
  topics: Topic[],
  exclude?: string,
) {
  const words = new Set(normaliseIntent(title));
  if (!words.size) return [];
  return topics
    .filter((t) => t.id !== exclude)
    .map((t) => {
      const other = new Set(normaliseIntent(t.title));
      const overlap = [...words].filter((w) => other.has(w)).length;
      return {
        topic: t,
        score: overlap / Math.max(1, words.size + other.size - overlap),
      };
    })
    .filter((x) => x.score >= 0.42)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}
