import { tallArchitecturalPages } from "./tall-pages";
import { shapedArchitecturalPages } from "./shaped-pages";
import type { WindowGeometry } from "./catalogue";
export type ArchitecturalPage = {
  id: string;
  route: string;
  name: string;
  title: string;
  accent: string;
  lead: string;
  description: string;
  alt: string;
  geometry: WindowGeometry;
  layout: "landscape" | "portrait" | "split";
  theme: string;
  understanding: { title: string; paragraphs: string[] };
  options: { title: string; text: string }[];
  movement: [string, string, string];
  diagram: { title: string; keys: string[] };
  materials: { title: string; paragraphs: string[] };
  engineering: { title: string; paragraphs: string[]; sources: string[] };
  preparation: { title: string; paragraphs: string[] };
  project: { slug: string; caption: string };
  detail: { slug: string; caption: string };
  faqs: { question: string; answer: string }[];
  related: { href: string; label: string }[];
};

const wideArchitecturalPages: ArchitecturalPage[] = [
  {
    id: "panoramic",
    route: "/panoramic-window-curtains",
    name: "Panoramic Window Curtains",
    title: "Keep the view.",
    accent: "Compose the room.",
    lead: "Broad glazing deserves more than a longer curtain. Plan the folds, door access and open positions around the outlook you want to keep.",
    description:
      "Curtains for panoramic glazing: broad views, independent opening zones, stack-back, fabric construction and Forest track coordination.",
    alt: "Wide lakeside glazing framed by pale curtain stacks beyond both ends",
    geometry: "wide",
    layout: "landscape",
    theme: "horizon",
    understanding: {
      title: "A wide view is a sequence of decisions.",
      paragraphs: [
        "Panoramic glazing stretches the eye across a landscape, terrace or city view. It may be one large fixed pane, a line of sliding doors or several windows joined by narrow mullions. The defining issue is the breadth of the outlook, rather than simply the height or weight of the curtain.",
        "Identify which parts of the glass matter most from the sofa, dining table and entrance. A perfectly symmetrical pair of curtains can leave its stacks over the best view. Moving the split or dividing the opening into zones can be more useful than insisting on a single pair.",
        "Door leaves, handles and ventilation openings remain working parts of the room. Show the normal route to the garden on the plan, including furniture. A curtain that looks generous when closed must also leave a practical route when gathered.",
      ],
    },
    options: [
      {
        title: "One broad pair",
        text: "A centre-opening pair makes a calm, continuous backdrop after dark. Both end stacks need space; where side walls are short, accept and illustrate the amount of glass that will stay covered. The centre meeting position need not coincide with a door handle.",
      },
      {
        title: "Independent bays",
        text: "Separate panels can align with mullions or door groups. One bay can remain open for access while another filters low sun. Extra leading edges and intermediate stacks become part of the elevation, so position them deliberately.",
      },
      {
        title: "Voile and evening curtain",
        text: "An independent sheer layer can soften the outlook without closing the lined curtains. Allow for both layers to park without pushing the outer folds into the room. Daytime filtering is different from privacy in a brightly lit room after dark.",
      },
    ],
    movement: [
      "The end stacks preserve a central view but still cover some width. Survey side-wall space before promising an entirely clear opening.",
      "A centre meet creates one broad textile surface. Pattern matching, leading edges and perimeter light gaps become particularly visible across this width.",
      "A one-way draw can favour a garden door at the opposite end. The entire fabric stack must fit at the chosen parking side.",
    ],
    diagram: {
      title: "Elevation / protect the door and the view",
      keys: [
        "Glazing and door bays: identify the everyday access opening.",
        "End stacks: reserve actual space based on the complete curtain construction.",
        "Track extension: assess support beyond the glass before using it as parking space.",
      ],
    },
    materials: {
      title: "A broad surface changes a fabric.",
      paragraphs: [
        "View a larger sample in the room: a quiet texture can read differently across several metres of cloth. Warm neutrals can soften the boundary to a garden, while darker colours make a strong evening wall. Pattern repeats, seam positions and fabric direction should be considered across the complete elevation.",
        "Wave headings can give a regular rhythm where the specified carriers and fold depth suit the track. Pinch pleats introduce a more tailored cadence; pencil pleats create a softer gathered top. Fullness is a design choice with consequences for bulk, curtain mass and open width, not a fixed ratio to apply to every panoramic window.",
        "Standard lining adds body; blackout or thermal blackout products may suit bedrooms, subject to the selected construction. Coloured linings affect the exterior view. Interlining adds thickness and weight. None of these choices removes light at the top, sides or meeting edge, and no room-wide thermal result is assumed.",
        "Wide curtains may require joined fabric widths. Agree visible seams, pattern continuity and handling before manufacture. A very broad sheer still needs its own weight, care and stack assessment; its light appearance does not make the assembly weightless.",
      ],
    },
    engineering: {
      title: "Length, joins and drive belong together.",
      paragraphs: [
        "Forest CS is a hand-drawn starting point for assessment where a reachable curtain can be moved comfortably. For a long motorised route, FMS or FMS Plus and a selected Shuttle assembly need to be considered with the full curtain mass, opening direction and track joints. A headline maximum track length is not a design approval for a heavy one-way curtain.",
        "A straight elevation can still contain obstructions or changes in ceiling line. Confirm joint locations, support at the actual substrate and carrier travel across connections. Plan the manufacturing and delivery lengths around the building access route, not only the finished window width.",
        "Motorisation can make daily use easier, but the user still needs a clear opening strategy. Decide whether separate bays share a command or operate independently. Exact power, motor clearance and third-party controls are confirmed for the ordered equipment.",
      ],
      sources: ["cs", "shuttle", "motor-manual"],
    },
    preparation: {
      title: "Make space before the ceiling is finished.",
      paragraphs: [
        "Coordinate the track line with ceiling structure, recessed lighting and ventilation. A recessed pocket needs space for the chosen profile, moving folds, any second layer and access to the drive; the width of a rail alone is not a pocket dimension.",
        "For homeowners, useful initial photographs show the whole wall and both ends. For architects and developers, add the door schedule, reflected ceiling plan and support proposal. Final curtain drop is measured from the selected hanging point to the agreed hem position, rather than copied from the glazing height.",
        "Allow a practical route to remove and rehang the finished curtains later. Wide assemblies can be heavy even at an ordinary ceiling height. Cleaning suitability is assessed for the face fabric, lining and complete construction; large panels should not be removed without an agreed handling plan.",
      ],
    },
    project: {
      slug: "cotswold",
      caption:
        "Genuine Apex work / Cotswold. The broader glazed doorway shows how stacks frame an outlook. This is a gable installation, not a claimed panoramic-track project.",
    },
    detail: {
      slug: "coventry-cottage-wave-pleat-curtains",
      caption:
        "Genuine Apex cloth detail / Coventry. Fold rhythm and material appearance, not evidence of this proposed panoramic configuration.",
    },
    faqs: [
      {
        question: "Can the whole panoramic view stay clear?",
        answer:
          "Only if the track route, supporting surfaces and available stack space allow it. Where glazing reaches both corners, some glass may remain behind the gathered fabric. We assess the open position explicitly.",
      },
      {
        question: "Should sliding doors have separate curtains?",
        answer:
          "Often it is useful to compare separate zones with a single pair. The best arrangement depends on which door is used, where the stacks can sit and how the room is furnished.",
      },
      {
        question: "Does a wide window always need motorisation?",
        answer:
          "No. Reach, finished curtain mass and comfortable everyday operation matter more than width alone. Motor and manual options are assessed against the complete arrangement.",
      },
    ],
    related: [
      { href: "/large-window-curtains", label: "Large-window guidance" },
      {
        href: "/oversized-architectural-curtains",
        label: "Oversized curtain manufacture",
      },
    ],
  },
  {
    id: "corner",
    route: "/corner-window-curtains",
    name: "Corner Window Curtains",
    title: "Two views.",
    accent: "One considered corner.",
    lead: "Continue around the glass or let each wall work independently. The corner, the folds and the opening sequence decide the solution.",
    description:
      "Plan corner window curtains with continuous or independent tracks, bend geometry, overlapping layers, practical stacks and specialist surveying.",
    alt: "Two glazed walls meeting at a corner with taupe curtains and an independent sheer",
    geometry: "corner",
    layout: "split",
    theme: "junction",
    understanding: {
      title: "The corner is a working junction.",
      paragraphs: [
        "Corner glazing brings two orientations into a room. A narrow framed junction, a structural column and a visually open glass-to-glass corner create different conditions for curtains. Start by identifying what stands between the two planes and how the windows or doors open.",
        "An internal room corner is not a zero-radius track bend. A curved rail occupies space away from the glazing junction; the travelling folds occupy more. An outward-projecting glazed corner needs its own route assessment rather than a mirrored assumption.",
        "The rooms beyond the glass may need different treatment. A voile on an overlooked side and an open garden-facing side can be more useful than identical settings on both walls. Consider privacy from diagonal viewpoints, especially after dark.",
      ],
    },
    options: [
      {
        title: "Continuous bent track",
        text: "A curtain can follow a compatible horizontal bend where the route and complete system are approved. This gives visual continuity, but the folds and leading carrier must negotiate the corner. A single stack may travel a long way from its parking point.",
      },
      {
        title: "Two independent tracks",
        text: "Each elevation can open separately and serve a different privacy need. Resolve how the curtain edges meet: a simple butt joint can leave a diagonal light gap, while an overlap needs coordinated stand-off and room for the two headings.",
      },
      {
        title: "A deliberately open corner",
        text: "Parking curtains away from the junction keeps the architectural corner visible. It may require stacks at outer ends, independent drives or a revised split. Check that any doorway at an outer end remains usable.",
      },
    ],
    movement: [
      "Open stacks sit at the outer ends to expose the junction. A column, handle or open door may change these parking positions.",
      "Closed curtains meet or pass around the corner according to the selected route. The illustration does not imply a light-tight corner detail.",
      "One-sided parking needs sufficient space for fabric from both elevations and supplier confirmation of the complete travelling route.",
    ],
    diagram: {
      title: "Plan / a bend or two separate routes",
      keys: [
        "Blue glazing meets at the architectural corner; the track stands clear on the room side.",
        "Continuous rounded route: assess bend radius and fold clearance.",
        "Independent routes: coordinate end positions and overlap without colliding headings.",
      ],
    },
    materials: {
      title: "Let the fabric turn comfortably.",
      paragraphs: [
        "Choose a cloth that can form the intended folds through the turn. A bulky interlined curtain and a light voile describe a corner differently. Evaluate the finished assembly rather than judging flexibility from an unlined face-fabric sample.",
        "Wave headings need room on both sides of the rail, particularly on the inside of a bend. Pinch pleats give defined leading edges; pencil pleats can give a softer corner. Carrier and heading selection must agree with the actual track and opening direction.",
        "One colour can connect the two walls; a tonal change can mark separate uses. Consider how sunlight from different orientations changes the apparent shade and sheen. Pattern continuity around a corner should be discussed with seam and panel positions before cutting.",
        "Independent voiles add daytime flexibility, but both track offsets change at the corner. Standard, blackout, thermal blackout or coloured lining can be considered for the outer curtain. Lining weight, evening privacy and perimeter light gaps still need assessment.",
      ],
    },
    engineering: {
      title: "A bend needs an envelope.",
      paragraphs: [
        "Forest documents local and reverse bends for KS and CS. CS continuous curving is specifically distinguished from CS Recess. The Shuttle series documents bent FMS and FMS Plus arrangements, excluding the recess profile from that bending statement. Do not specify a recessed motorised corner simply because an exposed profile can turn.",
        "Survey the angle, straight lengths on each side and the supporting surfaces. The manufacturer’s local bend radius is not a clearance allowance for fabric, motors or a second track. A diagram of a right angle should never be sent for manufacture as if it described the actual curved rail.",
        "A reachable, modest manual arrangement may suit a quiet bedroom. A larger or inaccessible corner may benefit from motorisation after load and route assessment. Decide whether two tracks operate independently or together, and retain access to both end assemblies.",
      ],
      sources: ["ks", "cs", "shuttle"],
    },
    preparation: {
      title: "Resolve the junction before decorating.",
      paragraphs: [
        "The ceiling must provide a suitable supporting route around the corner. Plasterboard, façade framing and decorative cornice cannot be assumed to support the assembly. The designer and installer need the actual substrate and proposed fixing interface.",
        "A corner pocket must account for the turning folds as well as the rail. Coordinate lights, detectors, access panels and the position of each motor. Required electrical supplies and controls should be agreed before the ceiling closes, using the selected equipment documentation.",
        "Show both elevations in initial photographs, including the floor and any doors. During consultation, agree the corner meeting detail, stack positions and finished drop. Keep access for cleaning and replacement; never pull hard against a curtain that catches at the turn.",
      ],
    },
    project: {
      slug: "beeston",
      caption:
        "Genuine Apex work / Beeston. Coordinated adjacent windows and separate layers offer interior evidence; the record does not establish a continuous corner track.",
    },
    detail: {
      slug: "cambridge-apex-curtains-cambridge",
      caption:
        "Genuine Apex detail / Cambridge. Fabric gathered at a tieback illustrates cloth volume, not a measured corner stack.",
    },
    faqs: [
      {
        question: "Can a curtain travel around a 90-degree corner?",
        answer:
          "A suitable system may follow a rounded horizontal bend. The actual angle, radius, straight lengths, folds, load and drive must be assessed. It cannot turn through a sharp zero-radius junction.",
      },
      {
        question: "Are separate corner tracks a compromise?",
        answer:
          "They can be a deliberate choice for independent privacy and easier parking. Their meeting edges and offsets need careful coordination to avoid gaps or interference.",
      },
      {
        question: "Can both layers use the same bend?",
        answer:
          "Each layer follows a different offset route. The inner and outer radii, folds and stack positions must be coordinated rather than copied from one track.",
      },
    ],
    related: [
      { href: "/curved-window-curtains", label: "Curved track geometry" },
      {
        href: "/wraparound-window-curtains",
        label: "Glazing across several walls",
      },
    ],
  },
  {
    id: "wraparound",
    route: "/wraparound-window-curtains",
    name: "Wraparound Window Curtains",
    title: "A room surrounded",
    accent: "by light.",
    lead: "Design curtains around several elevations without losing doors, views or the ability to change one part of the room at a time.",
    description:
      "Curtains for wraparound glazing: multi-wall routes, independent zones, multiple bends, voile layers, support and motorisation planning.",
    alt: "Garden pavilion with glazing on three walls, soft sage curtains and an intermediate stack",
    geometry: "wrap",
    layout: "landscape",
    theme: "garden",
    understanding: {
      title: "Several walls. Several ways to use them.",
      paragraphs: [
        "Wraparound glazing extends across adjoining walls, often around a garden room, pavilion or open-plan living area. Unlike one isolated corner, it creates several changes of direction and a sequence of doors, piers and viewpoints.",
        "Map the room’s daily use before drawing a continuous track. Morning sun, an overlooked boundary and the main garden door may all occur on different sides. A useful curtain scheme can filter one elevation while leaving another completely open.",
        "A continuous visual line does not require one enormous moving curtain. Intermediate parking positions at solid piers can reduce travel and preserve access. Conversely, a pier that looks suitable in a photograph may have too little depth or inadequate support for the gathered fabric.",
      ],
    },
    options: [
      {
        title: "Independent elevations",
        text: "Separate tracks give each wall its own opening sequence and servicing point. Align the headings to preserve a coherent interior. The extra ends need deliberate overlap or return details where glazing meets.",
      },
      {
        title: "Selected continuous turns",
        text: "Join only the elevations that benefit from shared movement. The complete bent route still needs supplier approval. This can preserve a quiet continuous corner while keeping a frequently used door on its own track.",
      },
      {
        title: "Separate daytime layers",
        text: "Independent voiles can filter different orientations while outer curtains remain parked. Plan every layer’s stack and controls; placing several motors in one corner can create a congested and inaccessible end zone.",
      },
    ],
    movement: [
      "End stacks are a simplified starting point. A real wraparound room may need additional parking at solid piers to preserve door access.",
      "Closed panels create an enclosing textile boundary. Several independently moving panels may produce this appearance without a single continuous rail.",
      "One-way parking across several turns is a feasibility question, not a default. Multiple bends and the complete load require supplier assessment.",
    ],
    diagram: {
      title: "Plan / independent opening zones",
      keys: [
        "Three glazed elevations: retain access at the main doorway.",
        "Separate track zones can stop at solid piers rather than accumulating bends.",
        "Stack locations and motor service ends must remain accessible after furnishing.",
      ],
    },
    materials: {
      title: "Continuity without uniformity.",
      paragraphs: [
        "A restrained palette can connect several elevations while letting the landscape dominate. Compare samples on each orientation: grazing sunlight can emphasise weave and sheen on one wall but not another. Matching batch and fabric direction help the finished scheme read consistently.",
        "A repeating wave can connect straight runs when carrier spacing and turning clearance suit the selected system. Pinch pleats can organise panels at piers; pencil pleats offer softer gathering. The heading should support the opening strategy rather than force every wall into the same panel width.",
        "Calculate cloth and lining for each operating zone. Fullness, seams and interlining add mass as well as visual richness. A heavy continuous curtain may be less practical than several coordinated panels, particularly where cleaning access or handling space is restricted.",
        "Voiles can soften daytime contrast but do not promise night privacy. Standard, blackout, thermal blackout and coloured linings should be compared against room use and the view from outside. Light can still enter at multiple corners and meeting edges; a lined curtain is not a complete blackout-room specification.",
      ],
    },
    engineering: {
      title: "Do not multiply a single-bend promise.",
      paragraphs: [
        "Forest’s KS, CS and FMS/FMS Plus bending information establishes specific profile capabilities. It does not approve an arbitrary sequence of turns around a room. Confirm each bend, reverse bend, straight section and joint on one coordinated drawing.",
        "Motor suitability depends on the entire route and curtain assembly. Adding lengths and bends can change resistance and usable configurations. A published maximum for one arrangement must not be repeated as the capacity of a multi-wall system.",
        "Manual operation can be appropriate for short accessible zones. Larger interconnected runs may benefit from separate motors and agreed group control. Third-party automation, power connections and failure or isolation arrangements are assessed for the selected equipment and building.",
      ],
      sources: ["ks", "cs", "shuttle", "motor-manual"],
    },
    preparation: {
      title: "Coordinate the room as one drawing.",
      paragraphs: [
        "Architects and developers should show the ceiling support, glazing junctions, lighting, ventilation and access panels on the same plan. A perimeter pocket must accommodate changing routes, curtain folds and service access; a constant decorative slot is not necessarily sufficient.",
        "For an early guide price, send a short sequence of photographs around the room, a rough plan and the doors used most often. Surveying establishes angles, ceiling levels, actual hanging positions and the clearance between moving layers.",
        "Maintenance should remain possible one zone at a time. Agree where large panels can be lowered and handled, how drives can be reached and whether furniture must move. Do not use a ladder placed between glazed walls or pull a jammed curtain through several corners.",
      ],
    },
    project: {
      slug: "rickmansworth",
      caption:
        "Genuine Apex work / Rickmansworth. Coordinated cloth choices across rooms show interior continuity. This is not evidence of a multi-bend wraparound installation.",
    },
    detail: {
      slug: "norwich",
      caption:
        "Genuine Apex detail / Norwich. The close view shows gathered cloth and its depth on a shaped gable, not a wraparound rail.",
    },
    faqs: [
      {
        question: "Can one motor operate the whole room?",
        answer:
          "That cannot be assumed. Route length, bends, curtain construction and the selected drive determine feasibility. Several independently controlled zones may be more practical.",
      },
      {
        question: "Will separate tracks look disconnected?",
        answer:
          "Not necessarily. Consistent heading height, cloth and deliberate meeting details can make independent tracks read as one interior scheme.",
      },
      {
        question: "Can I keep one garden door clear?",
        answer:
          "The opening and stack plan can prioritise a frequently used door. Identify it before track selection so the fabric does not collect in the access route.",
      },
    ],
    related: [
      { href: "/corner-window-curtains", label: "Corner junctions" },
      {
        href: "/panoramic-window-curtains",
        label: "Broad-view stack planning",
      },
    ],
  },
];

export const architecturalPages: ArchitecturalPage[] = [
  ...wideArchitecturalPages,
  ...tallArchitecturalPages,
  ...shapedArchitecturalPages,
];
