import type { ArchitecturalPage } from "./pages";
export const shapedArchitecturalPages: ArchitecturalPage[] = [
  {
    id: "arched",
    route: "/arched-window-curtains",
    name: "Arched Window Curtains",
    title: "Frame the arch.",
    accent: "Keep its character.",
    lead: "Reveal the curved head, cover the whole opening or separate the upper shape from the moving curtain. Begin with the architecture you want to see.",
    description:
      "Arched window curtain arrangements: above-crown tracks, springing-line options, fixed shaped treatments, fabric, privacy and surveying.",
    alt: "Rounded stone arch framed by blue-grey curtains on a straight track above the crown",
    geometry: "arch",
    layout: "split",
    theme: "arch",
    understanding: {
      title: "A vertical arch is not a curved track in plan.",
      paragraphs: [
        "An arched window has a curved upper outline in elevation. It may be a shallow segment, a full semicircle or part of a historic opening with a deep reveal. Its crown is the highest point; the springing line is where the curved head begins above the vertical sides.",
        "Those landmarks help compare curtain arrangements. A level track above the crown can let a rectangular curtain cover the whole opening. A lower track can preserve the arch above it, but leaves that upper glazing outside the moving curtain’s coverage.",
        "A track that can be bent horizontally around a bay does not automatically permit curtains to travel vertically over an arch. The shape of a rail, the way fabric is supported and its method of operation are separate questions.",
      ],
    },
    options: [
      {
        title: "Level track above the crown",
        text: "A conventional horizontal opening can reveal the complete arch when curtains are parked far enough to either side. Check the wall above the crown, ceiling clearance and side-stack space. The closed curtain creates a rectangular textile plane in front of the shaped window.",
      },
      {
        title: "Track at the springing line",
        text: "A level lower track can preserve the curved head as a permanent architectural feature. It will not cover the arch after dark. This can suit a room where upper light is welcome, but needs a separate privacy and light-control decision.",
      },
      {
        title: "Fixed shaped upper treatment",
        text: "A shaped or restrained upper panel can follow the arch while lower curtains provide movement. Fixing and release details must be designed for the actual shape. Do not assume this treatment can open like an ordinary centre-draw pair.",
      },
    ],
    movement: [
      "This illustration uses a level track above the crown. Side stacks expose the arch where sufficient wall space exists.",
      "A rectangular curtain on an above-crown track can cover the complete opening. Perimeter gaps still require attention.",
      "A one-way draw may suit an asymmetric room, but the larger stack must not conceal the architectural feature you intend to retain.",
    ],
    diagram: {
      title: "Elevation / three ways to treat the arch",
      keys: [
        "Above the crown: a level moving curtain can cover the entire opening.",
        "At the springing line: upper glass remains uncovered by the lower curtain.",
        "Fixed shaped upper panel: separate its restraint and maintenance from the moving lower treatment.",
      ],
    },
    materials: {
      title: "Use cloth to underline the shape.",
      paragraphs: [
        "A quiet pale textile can let stonework or joinery remain the focus. Deeper colours create a more deliberate frame; a patterned cloth can compete with ornate glazing unless its scale is considered. Assess the sample beside the reveal and under the room’s evening lighting.",
        "Pinch pleats suit a tailored level heading, pencil pleats give a gathered appearance, and a compatible wave heading can provide a contemporary contrast. A shaped fixed panel needs its own manufacturing and hanging strategy; the same heading cannot simply be carried around the arch without assessment.",
        "A voile can soften the lower opening, but a straight voile track leaves any upper arch outside its coverage. If two complete layers are wanted above the crown, coordinate their offsets and parking positions so the arch remains visible in the open setting.",
        "Standard, blackout, thermal blackout and coloured linings change weight and appearance. Interlining can give body but increases bulk. Blackout-lined lower curtains do not darken uncovered upper glass; this limitation should be understood before fabric selection.",
      ],
    },
    engineering: {
      title: "Separate shape from movement.",
      paragraphs: [
        "Forest KS documentation shows special shaped possibilities for assessment. That is not a statement that a powered curtain can climb over a vertical arch. A shaped rail requires a specific agreed support and operating arrangement, which may involve fixed or restrained panels.",
        "For a level rail above or below the arch, manual KS or CS and motorised FMS/FMS Plus options can be assessed against the actual span, fabric mass and support. The selected Shuttle assembly, controls and service access must be confirmed for any motorised proposal.",
        "Survey the depth of the reveal, the crown, both springing points and available side walls. An arch may not be symmetrical or perfectly circular. Do not derive a fabrication template from a front-facing photograph or assume the left side can be mirrored.",
      ],
      sources: ["ks", "cs", "shuttle"],
    },
    preparation: {
      title: "Protect the reveal and the future access.",
      paragraphs: [
        "A level track above the crown needs a suitable supporting surface without interfering with cornices, decorative stone or opening lights. A ceiling-mounted alternative changes the curtain drop and stand-off. Agree support and any recess before finishing work.",
        "For architects, a measured elevation and reveal section are more useful than a width alone. Homeowners can send overall photographs and approximate dimensions from safe positions. Final manufacturing information follows specialist surveying.",
        "Fixed shaped panels still need a way to be released, cleaned and rehung. At height, those tasks require professional access planning. If the building is historic or protected, the proposed fixing method and any necessary permissions need separate project assessment.",
      ],
    },
    project: {
      slug: "jesmond",
      caption:
        "Genuine Apex work / Jesmond. Shaped outer curtains and a level sheer layer illustrate separate treatment of upper geometry and lower light; the window is a gable, not an arch.",
    },
    detail: {
      slug: "pinch-pleat-curtains-oxford-oxford",
      caption:
        "Genuine Apex work / Oxford. Pleated cloth and tied-back folds at a gable are material evidence, not an arched-track installation.",
    },
    faqs: [
      {
        question: "Can I keep the arch visible when curtains are closed?",
        answer:
          "A lower level track can leave the upper arch exposed, but that glass then remains outside the curtain’s privacy and light-control coverage. Compare that trade-off with a full above-crown treatment.",
      },
      {
        question: "Can a motorised curtain follow the arch itself?",
        answer:
          "Do not assume so. Horizontal bending capability does not establish vertical travel. A specific shaped operating system would require supplier confirmation; level-track or fixed-upper alternatives should be assessed.",
      },
      {
        question: "Are photographs enough to make an arched curtain?",
        answer:
          "Photographs help with initial advice, but measured geometry, mounting positions and an agreed construction are needed before manufacture.",
      },
    ],
    related: [
      {
        href: "/heritage-gothic-window-curtains",
        label: "Pointed arches and historic fabric",
      },
      { href: "/curved-window-curtains", label: "Curved glazing in plan" },
    ],
  },
  {
    id: "stairwell",
    route: "/stairwell-window-curtains",
    name: "Stairwell Window Curtains",
    title: "Light on the stairs.",
    accent: "Space to move.",
    lead: "A stairwell curtain must work with changing floor levels, handrails and everyday circulation. Plan the safe position before choosing the cloth.",
    description:
      "Stairwell curtain planning: clear stairs and landings, safe stack positions, specialist access, motorised operation and fabric construction.",
    alt: "Tall stairwell window with ivory curtains parked beside a clear flat landing",
    geometry: "stair",
    layout: "portrait",
    theme: "passage",
    understanding: {
      title: "The floor beneath the window is not one level.",
      paragraphs: [
        "Stairwell glazing can sit beside a flight, above a half landing or across several levels. The window may look straightforward in elevation while the space below it is difficult to reach. A single width and height do not describe the practical curtain problem.",
        "Map the stairs, landings, balustrades, handrails and doors before choosing a stack position. Fabric should not trail across steps, interfere with a handrail or narrow the route people use. The required circulation and escape arrangements remain part of the building’s design brief.",
        "A nearby landing does not automatically make a high track safely accessible. Installation, dressing and maintenance need a professional assessment of the actual working position and equipment, not an improvised ladder arrangement.",
      ],
    },
    options: [
      {
        title: "Curtain within a clear recess",
        text: "Where a full-height recess ends at a safe flat area, a curtain can be kept away from the flight. Confirm its moving folds and open stack as well as its closed face. A deep heading can project beyond an apparently generous reveal.",
      },
      {
        title: "Asymmetric parking",
        text: "A one-way draw may park fabric at the side away from a handrail or door. The larger single stack needs sufficient depth and a suitable support route. This is often more useful to compare than an automatically symmetrical pair.",
      },
      {
        title: "Selected glazing coverage",
        text: "A shorter or zoned treatment may address an overlooked landing without introducing a long panel beside the flight. Agree which glass remains exposed and how privacy changes from other levels before deciding on the finished drop.",
      },
    ],
    movement: [
      "Paired stacks are only appropriate where both sides are clear of the stair and handrail. The building layout may favour another arrangement.",
      "The closed fabric must remain within an agreed envelope and clear of circulation. Its lower edge cannot be set by glazing height alone.",
      "One-way parking can reserve the opposite side for the stair or door. Confirm the larger stack and any moving leading edge stay within the safe curtain zone.",
    ],
    diagram: {
      title: "Section / protect the route through the stair",
      keys: [
        "Stair flight and handrail: keep the everyday circulation zone free of fabric.",
        "Window-side curtain envelope: assess both moving folds and the parked stack.",
        "Flat landing and professional access: do not infer safe ladder access from this sketch.",
      ],
    },
    materials: {
      title: "A controlled hem. A considered texture.",
      paragraphs: [
        "A warm neutral or soft colour can connect different floor levels without dominating a narrow space. Check the reverse face from the upper landing. Strong patterns and sheen may look different when seen from below, so evaluate more than a front-on sample view.",
        "Pinch pleats can hold a defined top; pencil pleats can soften the window; wave headings need a compatible track and sufficient fold depth. A compact-looking heading does not eliminate the need to check the moving envelope next to the handrail.",
        "Avoid choosing a decorative puddled hem for a circulation area. The agreed lower edge must respect the actual floor or landing and any nearby flight. Long fabric should not be tied out of the way as a substitute for a properly designed arrangement.",
        "Voiles may filter an overlooked landing, but nighttime privacy requires its own assessment. Standard, blackout, thermal blackout or coloured lining changes weight and bulk. Interlining adds more. Select the complete construction with safe operation, cleaning and the intended coverage in mind.",
      ],
    },
    engineering: {
      title: "Reach and access govern operation.",
      paragraphs: [
        "A manual Forest KS or CS arrangement is only useful if the customer can operate it from a safe normal position without leaning over a balustrade or reaching from steps. Consider curtain mass and the direction of pull as well as nominal track capacity.",
        "FMS or FMS Plus with a suitable Shuttle assembly may allow operation from a landing or adjacent room. Confirm the ordered system’s power and control requirements, along with the motor replacement route. Motorisation does not make inaccessible maintenance disappear.",
        "The supporting wall or ceiling must be assessed for the complete assembly. Do not assume a handrail, window frame or decorative reveal can carry curtain loads. Recesses must allow installation, folds and servicing rather than simply conceal the rail.",
      ],
      sources: ["ks", "cs", "shuttle", "motor-manual"],
    },
    preparation: {
      title: "Survey from safe positions.",
      paragraphs: [
        "Send a whole-stair photograph, views from accessible landings and any floor plans. Include the door swing and the side used for circulation. Do not climb or lean out to obtain an exact high-level measurement; the specialist survey establishes it.",
        "Architects and contractors should coordinate the support, electrical route and access-equipment plan before the stair finishes and balustrades are complete. Protecting finished timber, glass and floors can materially affect the installation method.",
        "Future removal, cleaning and rehanging may require professional access. Keep the curtain clear of the route and stop operation if it catches. Contact Apex for assessment of unusual movement; do not attempt to release high carriers or adjust a motor from the stair.",
      ],
    },
    project: {
      slug: "two-storey-curtain-installation",
      caption:
        "Genuine Apex work / Two-storey fitting. Relevant evidence of high-level fitting and finished curtains; the record does not identify a stairwell installation.",
    },
    detail: {
      slug: "hemel-hempstead",
      caption:
        "Genuine Apex work / Hemel Hempstead. A shaped room illustrates careful curtain boundaries; it is not evidence of a safe stairwell clearance.",
    },
    faqs: [
      {
        question: "Can curtains hang beside an open stair flight?",
        answer:
          "Only after the curtain envelope, support and circulation requirements are assessed. Fabric must not trail onto steps or interfere with handrails and normal movement.",
      },
      {
        question: "Can I measure from a ladder on the stairs?",
        answer:
          "Do not attempt high-level measurements using improvised access. Send photographs and approximate information from safe positions; specialist surveying establishes the final dimensions.",
      },
      {
        question: "Would a remote solve the access problem?",
        answer:
          "It may solve everyday reach, but professional installation, cleaning and servicing access still have to be planned.",
      },
    ],
    related: [
      {
        href: "/high-level-curtain-installation",
        label: "Professional access planning",
      },
      { href: "/curtain-care-and-styling", label: "Safe curtain care" },
    ],
  },
  {
    id: "heritage-gothic",
    route: "/heritage-gothic-window-curtains",
    name: "Heritage & Gothic Window Curtains",
    title: "Honour the detail.",
    accent: "Make the room liveable.",
    lead: "Pointed arches, tracery and historic surfaces call for a sensitive curtain arrangement, with the fixing strategy considered as carefully as the fabric.",
    description:
      "Curtains for heritage and Gothic windows: pointed arches, tracery, sensitive support, shaped treatments, fabric selection and specialist surveying.",
    alt: "Pointed stone arch and tracery framed by dark olive curtains on a level track above the crown",
    geometry: "gothic",
    layout: "split",
    theme: "heritage",
    understanding: {
      title: "Start with what should remain visible.",
      paragraphs: [
        "Heritage windows can combine pointed arches, stone tracery, timber frames and deep uneven reveals. They may be found in converted chapels, period houses or other historic buildings. A Gothic outline is a visual category, not proof of a particular construction, date or protection status.",
        "Identify the important features before deciding where fabric should sit. The crown, tracery and carved surround may deserve to remain visible when curtains are open. A curtain can frame the architecture without being forced to copy every line of it.",
        "Existing surfaces may be fragile or conceal earlier work. Confirm the building’s status and the acceptability of proposed interventions with the responsible project advisers. The ability to make a shaped track does not establish permission to fix it to historic fabric.",
      ],
    },
    options: [
      {
        title: "Level track beyond the surround",
        text: "A horizontal curtain can cover the complete opening while allowing the pointed arch to be revealed when parked. This needs suitable support and side space outside the feature. A separate supporting arrangement may be considered where the historic reveal should remain untouched.",
      },
      {
        title: "Lower moving curtain",
        text: "A level track beneath the pointed head can leave tracery visible at all times. It also leaves the upper glass outside the curtain’s privacy and light-control coverage. This is a deliberate compromise to discuss for bedrooms or brightly lit interiors.",
      },
      {
        title: "Restrained shaped treatment",
        text: "Fixed or specially restrained panels can follow a pointed outline where appropriate. Their supports, release method and cleaning access require individual design. Do not assume that a shaped upper panel can travel over the point like a horizontal curtain.",
      },
    ],
    movement: [
      "The illustration uses a level track above the pointed crown. Stacks frame the surround rather than demonstrate a fixing into the stone.",
      "An above-crown rectangular treatment can cover the opening. Coverage does not imply a seal against a draughty or irregular reveal.",
      "Asymmetric parking may preserve a decorative feature on one side. Its support and impact on the historic room need careful assessment.",
    ],
    diagram: {
      title: "Elevation / retain the pointed head and its surround",
      keys: [
        "Pointed crown and tracery: record irregular geometry rather than assuming symmetry.",
        "Level supporting route above the feature: position and fixing method require approval.",
        "Stand-off and parking space: keep cloth clear of delicate details and permit future removal.",
      ],
    },
    materials: {
      title: "Texture in conversation with the building.",
      paragraphs: [
        "Velvet, textured weaves or quieter linen-like cloths can each suit a historic interior, depending on scale and use. Rich olive or deep earth tones can frame pale stone; warm ivory can make a lighter intervention. These are design possibilities, not claims about a fabric’s period authenticity or suitability for every environment.",
        "Pinch pleats can give a tailored architectural rhythm, while pencil pleats provide a softer gathered top. A level wave treatment can be considered as a contemporary contrast where its system and proportions suit the room. A shaped fixed heading requires separate construction decisions.",
        "Review face fabric and lining together. Standard lining, blackout, thermal blackout, coloured lining and interlining differ in appearance, bulk and mass. An upper arch left uncovered will still admit light; heavier cloth is not a substitute for understanding perimeter gaps.",
        "Moisture, cold glass and direct sunlight can affect curtain care and appearance. Keep fabric clear of damp surfaces and agree the manufacturer’s care instructions for the complete construction. Voiles can soften views but should not be pressed against delicate tracery or assumed to provide privacy after dark.",
      ],
    },
    engineering: {
      title: "Product capability is only part of suitability.",
      paragraphs: [
        "Forest KS documentation includes special shapes for assessment. A pointed or curved profile does not demonstrate powered travel over a vertical head. Compare fixed shaped work with a level manual or motorised route before committing to an outline.",
        "A level CS, FMS or FMS Plus arrangement may be considered where support and complete curtain load are suitable. Any selected Shuttle assembly requires confirmed power, controls and servicing access. Concealed wiring should be coordinated with the building’s conservation requirements rather than chased into historic fabric by default.",
        "The fixing interface needs project-specific investigation. No generic anchor, bracket spacing or load figure approves work into old masonry, timber or plaster. Historic England’s window guidance is a useful starting point for care of original materials, but the decisions for this building require its own advisers.",
      ],
      sources: ["ks", "cs", "shuttle"],
    },
    preparation: {
      title: "Record, discuss, then detail.",
      paragraphs: [
        "Provide photographs of the whole opening and close views of the surround, together with available drawings and any relevant conservation information. Measured surveying should record deviations, reveal depth and proposed hanging points without treating a photograph as a fabrication template.",
        "Architects, designers and contractors should agree the support strategy, necessary permissions and who approves interventions before manufacturing. Describe a proposal as removable or reversible only after assessing what fixing and later removal would actually do to the existing fabric.",
        "Allow for future cleaning and access to restrained upper panels or motors. Large heavy curtains should not be removed by occupants. Professional removal, cleaning coordination and rehanging can be assessed individually without assuming every historic site has a straightforward access route.",
      ],
    },
    project: {
      slug: "windermere",
      caption:
        "Genuine Apex work / Windermere. Curtains coordinated with timber beams demonstrate attention to existing architecture. This is not a claimed Gothic or conservation-approved installation.",
    },
    detail: {
      slug: "rickmansworth",
      caption:
        "Genuine Apex work / Rickmansworth. Colour and material evidence from existing rooms, not proof of a heritage fixing method.",
    },
    faqs: [
      {
        question: "Does a listed building need a particular curtain fixing?",
        answer:
          "The appropriate method and any permissions depend on the building and proposed intervention. Confirm these with the responsible project advisers; no generic fixing is approved by this guide.",
      },
      {
        question: "Can a pointed arch remain visible?",
        answer:
          "Yes, options include parking a full above-crown curtain outside the surround or using a lower track that leaves the head exposed. The second option does not cover the upper glass for privacy or light control.",
      },
      {
        question: "Can modern motorisation be concealed?",
        answer:
          "It may be possible following assessment of the level route, support, wiring, controls and service access. Concealment must not remove maintenance access or assume permission to alter historic surfaces.",
      },
    ],
    related: [
      { href: "/arched-window-curtains", label: "Rounded arch arrangements" },
      {
        href: "/professionals/architects",
        label: "Architectural planning guidance",
      },
    ],
  },
];
