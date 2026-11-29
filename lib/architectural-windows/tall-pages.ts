import type { ArchitecturalPage } from "./pages";
export const tallArchitecturalPages: ArchitecturalPage[] = [
  {
    id: "glass-facade",
    route: "/glass-facade-curtains",
    name: "Glass Façade Curtains",
    title: "Soften the glass.",
    accent: "Respect the building.",
    lead: "Coordinate the interior curtain with the façade, structure and everyday use of the space. A refined finish begins at the building interface.",
    description:
      "Glass façade curtain planning for homes and commercial buildings: modular bays, independent support, fabric, motor controls and maintenance access.",
    alt: "Contemporary reception with a mullion grid, structural columns and separately curtained glazed bays",
    geometry: "facade",
    layout: "landscape",
    theme: "structure",
    understanding: {
      title: "The envelope and the curtain have different jobs.",
      paragraphs: [
        "A glass façade is part of the building envelope. Its mullions, transoms, opening vents and perimeter interfaces have responsibilities that go beyond providing a view. An interior curtain must be coordinated with them without assuming they can accept new loads or penetrations.",
        "This category concerns the relationship between curtain zones and a repeated façade system. It can include homes, offices, hospitality or residential developments. A large domestic window may instead need the simpler broad-view approach in the panoramic guide.",
        "Decide which façade bays correspond to actual rooms and activities. A shared reception, a private meeting area and a bedroom need different degrees of filtering and privacy. Curtains should respond to occupation as well as the visible structural grid.",
      ],
    },
    options: [
      {
        title: "One panel group per bay",
        text: "Align independent groups with selected mullions or structural columns. This can let occupants adjust one area without changing the whole frontage. Confirm that parked fabric does not cover vents, controls or required access points.",
      },
      {
        title: "Continuous interior line",
        text: "A level track can visually connect several façade bays where independent building support exists. Curtain panel divisions and drive zones can still be separate. Movement joints and changes in structure must be coordinated rather than bridged by assumption.",
      },
      {
        title: "Layered privacy zones",
        text: "A sheer inner layer can soften daylight while an opaque outer layer changes the room after dark. Consider the exterior appearance across neighbouring units and agree layer offsets, stack positions and responsibilities with the project team.",
      },
    ],
    movement: [
      "Open stacks can align with solid columns, but the column face is not automatically an approved fixing surface.",
      "Closed bays can provide different settings across the façade. The sketch illustrates coverage, not verified glare, thermal or fire performance.",
      "A single parking side can obscure several façade bays. Compare this with independently operated zones before specifying a long drive.",
    ],
    diagram: {
      title: "Section / keep support independent of assumptions",
      keys: [
        "Building structure: the project team confirms a suitable support and fixing interface.",
        "Façade and ventilation zone: do not assume curtain loads can be transferred to mullions.",
        "Curtain, drive and access zone: coordinate service space before ceiling finishes are fixed.",
      ],
    },
    materials: {
      title: "Read the cloth from both sides of the glass.",
      paragraphs: [
        "A light stone or warm grey textile can temper a reflective grid; a deeper colour can define individual occupied zones. Review samples from inside and, where possible, from outside. Backlit voiles and coloured linings can change the apparent consistency of an elevation.",
        "Wave headings can echo the façade rhythm where the chosen track and fold clearance allow. Pinch pleats provide a tailored alternative at discrete bays. Pencil pleats can soften a more residential interior. Agree fullness and stack depth with the ceiling layout rather than treating the heading as a last decorative choice.",
        "Standard lining, blackout, thermal blackout and interlining produce different bulk and weight. Light control depends on side returns, top gaps and meeting edges as well as the fabric. Curtains should not be described as solving building overheating or acoustic requirements without a project-specific assessment.",
        "Commercial briefs may require documented fabric performance and cleaning arrangements. The responsible design team should identify applicable requirements; the chosen fabric and complete curtain construction then need evidence against that brief. No generic fire classification is implied by the appearance or marketing name of a textile.",
      ],
    },
    engineering: {
      title: "Specify the assembly, not just a profile.",
      paragraphs: [
        "Forest CS provides a manual system for assessment; FMS or FMS Plus and a selected Shuttle motor provide motorised options. Their published characteristics do not authorise connection to the façade. The complete curtain mass, route, operating zones and structural interface must be resolved together.",
        "Recessed profiles and ceiling pockets are different coordination tasks. A recess product does not establish the space needed for the motor, brackets, folds or replacement. Confirm actual components and access against the current manufacturer drawings before the ceiling package is released.",
        "Where controls connect to a building-management or smart-home system, define who supplies the interface, who programs it and how operation is tested. Apex assesses third-party integration individually. Required hardwiring and applicable electrical testing and certification are undertaken by an appropriately qualified electrician.",
      ],
      sources: ["cs", "shuttle", "recess-gen2", "motor-manual"],
    },
    preparation: {
      title: "Bring the curtain into the coordination meeting.",
      paragraphs: [
        "Architects and developers should provide façade elevations, sections, the reflected ceiling plan, opening-vent information and relevant access requirements. Contractors need the agreed support interface before closing ceilings. Do not drill through façade framing on the basis of a curtain sketch.",
        "For occupied homes, begin with photographs of the whole glazed wall and any existing ceiling recess. A specialist survey checks usable mounting positions, obstructions, fabric drop and how people reach controls. Early advice remains preliminary until these details are confirmed.",
        "Plan removal and servicing without disturbing façade seals or permanent ceiling finishes. On tall elevations, access equipment and the handling of heavy curtains require an agreed professional plan. Keep fabric clear of opening vents and stop operation if movement becomes obstructed.",
      ],
    },
    project: {
      slug: "manchester-airport-lounge",
      caption:
        "Genuine Apex work / Manchester Airport lounge. Tracks and cloth coordinated with ceiling details and partitions; no façade engineering or BMS performance is inferred.",
    },
    detail: {
      slug: "norwich",
      caption:
        "Genuine Apex fabric detail / Norwich. A shaped gable demonstrates cloth and folds, not a curtain-wall fixing design.",
    },
    faqs: [
      {
        question: "Can tracks fix directly to façade mullions?",
        answer:
          "Only if the project’s responsible parties assess and approve that specific interface. The availability of a track bracket does not establish the strength, permission or weathering implications of a façade fixing.",
      },
      {
        question: "Can curtains connect to building management controls?",
        answer:
          "Integration is assessed individually against the ordered motor and control interface. Responsibilities for wiring, programming and end-to-end testing must be agreed.",
      },
      {
        question: "Will curtains resolve solar overheating?",
        answer:
          "Fabric and coverage can change perceived light and comfort, but a building’s thermal performance requires its own assessment. No generic overheating or energy-saving claim is made.",
      },
    ],
    related: [
      {
        href: "/professionals/specifier-resources",
        label: "Architectural coordination documents",
      },
      {
        href: "/oversized-architectural-curtains",
        label: "Large curtain assemblies",
      },
    ],
  },
  {
    id: "triple-height",
    route: "/triple-height-window-curtains",
    name: "Triple-Height Window Curtains",
    title: "Three levels.",
    accent: "One remarkable volume.",
    lead: "An uninterrupted fall of cloth can connect several storeys. It also makes handling, support and future access part of the design from the beginning.",
    description:
      "Triple-height curtain guidance: continuous or zoned treatments, finished drop, complete curtain weight, motorisation and professional high-level access.",
    alt: "Three-storey hall with two gallery edges and a towering rectangular window framed by bronze curtains",
    geometry: "triple",
    layout: "portrait",
    theme: "vertical",
    understanding: {
      title: "Height changes more than the length of the cloth.",
      paragraphs: [
        "Triple-height glazing connects three occupied levels or opens one room through a comparable building volume. The number of storeys is descriptive, not a standard curtain dimension. Survey the actual hanging point, floor levels, gallery edges and the intended base of the curtain.",
        "A continuous curtain can emphasise the full volume, while separate treatments can give each level more control. These choices affect the architecture when open as well as closed. Intermediate stacks may interrupt the glazing, but can reduce the size of individual assemblies.",
        "A photograph cannot establish a safe maximum drop. Fabric construction, lining, track load, building support, installation access and future removal are linked. At this scale, a seemingly small change in fullness or material can alter handling and operating requirements.",
      ],
    },
    options: [
      {
        title: "Continuous full-height pair",
        text: "A single fall of cloth makes the height legible and avoids horizontal heading lines across the glass. It needs an agreed plan for manufacture, transport, lifting, dressing, operation and eventual removal of the complete panels.",
      },
      {
        title: "Separate level zones",
        text: "Tracks at appropriate structural levels can serve different rooms or galleries independently. This changes the elevation and creates additional top and meeting gaps. It is an architectural choice, not simply a smaller version of the continuous treatment.",
      },
      {
        title: "Full-height voile with selected privacy",
        text: "A light-looking sheer can connect the volume while opaque curtains serve only the occupied zones that need them. Even a voile has a substantial area at this height; assess its complete mass and independent maintenance requirements.",
      },
    ],
    movement: [
      "Paired stacks emphasise the full drop and leave the centre open. Keep their depth clear of galleries, furniture and glazing access.",
      "Continuous closure gives a tall textile plane. The drawing does not establish a maximum drop, approved load or room-blackout performance.",
      "One large stack concentrates the entire panel volume and load at one side. Its handling and motor suitability need individual assessment.",
    ],
    diagram: {
      title: "Elevation / height, hanging point and future access",
      keys: [
        "Two intermediate floor edges establish three levels; storey count is not a measurement.",
        "Finished curtain drop begins at the agreed hanging point, not automatically at the top of the glass.",
        "Reserve a professional installation and future removal route through the occupied building.",
      ],
    },
    materials: {
      title: "Make the long fall intentional.",
      paragraphs: [
        "Fabric width, direction and seam layout become prominent on a very long drop. Review how the chosen textile is intended to hang and whether its construction is suitable for the dimensions. A small swatch cannot demonstrate the behaviour of a finished multi-storey panel.",
        "A restrained colour can unify the volume; a deeper tone can make the curtain a strong vertical element. Assess it from the ground and upper levels. Sheen, pattern repeats and seams may read differently from each viewing height.",
        "Pinch pleats can give a defined architectural top; a compatible wave heading can create regular vertical movement. Pencil pleats offer a gathered treatment. Each changes fullness, stack depth and the distribution of cloth. Do not choose a heading before considering how the completed panel will be handled and dressed.",
        "Standard, blackout, thermal blackout or coloured linings need to be included in the complete weight calculation. Interlining adds further bulk. Blackout lining does not close gaps around a very tall perimeter. Separate voiles offer flexible light filtering but do not guarantee privacy when the interior is brighter outside.",
      ],
    },
    engineering: {
      title: "No universal maximum height.",
      paragraphs: [
        "Forest’s motorised track documentation is organised around specified track and drive configurations, not the label triple-height. FMS or FMS Plus with a selected Shuttle assembly must be assessed against the complete panel mass, route, draw direction and intended use. Manual operation also needs a realistic reach and effort assessment.",
        "The track is only one part of the load path. The designer and installer need to agree support, substrate and fixings for the complete assembly. Neither a published rail capacity nor a motor rating approves the ceiling structure or an installation method.",
        "Controls should be usable from the normal occupied level. Confirm supply, isolation, programming and any third-party interface for the ordered system. Retain a route to reach and replace the motor or pulley after the room is furnished.",
      ],
      sources: ["shuttle", "motor-manual", "fabric-height"],
    },
    preparation: {
      title: "Plan the second installation as well as the first.",
      paragraphs: [
        "The original access equipment may leave the site before the building is occupied. Ask how curtains will later be removed for cleaning, how the track will be serviced and where large panels can be laid out safely. A gallery edge is not automatically an authorised working platform.",
        "Architects and developers should coordinate support and power before ceiling closure and allow for access-equipment entry, floor protection and lifting routes. Homeowners can provide overall photographs from safely accessible positions and any available drawings; there is no need to climb to obtain measurements.",
        "Final surveying establishes the hanging point, floor variation and agreed hem clearance. Professional installation includes the approved operating setup and handover. Stop using a system that catches or moves unusually and seek assessment rather than pulling on a tall curtain.",
      ],
    },
    project: {
      slug: "double-height-dining-room",
      caption:
        "Genuine Apex work / Double-height dining room. This shows a two-level room and layered curtains; it is not presented as a completed triple-height installation.",
    },
    detail: {
      slug: "tall-black-framed-window",
      caption:
        "Genuine Apex detail / Tall black-framed window. Cloth and heading evidence at tall glazing; no three-storey dimensions or load rating are inferred.",
    },
    faqs: [
      {
        question: "What is the maximum curtain drop?",
        answer:
          "There is no universal figure for every fabric, track and building. The complete construction, weight, support, access and operating system require project-specific assessment.",
      },
      {
        question: "Can the curtains be cleaned in place?",
        answer:
          "Care depends on the complete fabric and lining specification and safe access. Do not assume an in-situ cleaning method is suitable; removal and professional cleaning coordination may be needed.",
      },
      {
        question: "Is motorisation essential?",
        answer:
          "It is often worth assessing for inaccessible or heavy curtains, but suitability is established from the whole system. A motor does not remove the need for maintenance access.",
      },
    ],
    related: [
      {
        href: "/tall-window-curtains",
        label: "Tall and double-height curtains",
      },
      {
        href: "/high-level-curtain-installation",
        label: "High-level installation planning",
      },
    ],
  },
  {
    id: "atrium",
    route: "/atrium-window-curtains",
    name: "Atrium Window Curtains",
    title: "Bring softness",
    accent: "into the volume.",
    lead: "Vertical curtains can give a shared atrium more privacy and a calmer interior, provided circulation, ventilation and maintenance remain part of the brief.",
    description:
      "Atrium curtains for vertical glazing: shared-space zoning, layered fabrics, track support, control responsibilities and professional maintenance access.",
    alt: "Glazed-roof atrium with galleries and curtains on the vertical glazed wall only",
    geometry: "atrium",
    layout: "landscape",
    theme: "volume",
    understanding: {
      title: "An atrium is a shared space, not just a tall window.",
      paragraphs: [
        "An atrium brings daylight into an internal volume, often around galleries, stairs or several occupied levels. Curtains on its vertical glazing can change the relationship between public and private areas. The glazed roof is a separate design problem; this guide does not specify overhead curtain or roof-shading systems.",
        "People may look into the space from above, across a gallery and through an adjacent room. Privacy therefore needs to be assessed from several viewpoints. A treatment that screens a seated area at ground level may leave it visible from an upper walkway.",
        "Circulation and building services can be as important as the view. Doors, maintenance routes, ventilation openings and the project fire strategy must be understood before deciding where fabric can move or remain stacked.",
      ],
    },
    options: [
      {
        title: "Vertical perimeter bays",
        text: "Curtain groups can follow selected vertical glazing bays while leaving circulation routes open. Independent zones help different occupants adjust their surroundings without closing the whole atrium edge.",
      },
      {
        title: "A continuous soft backdrop",
        text: "A larger curtain can unify an uninterrupted vertical wall where support, panel construction and access are suitable. Establish whether the curtain is intended to move regularly or serve a more occasional setting.",
      },
      {
        title: "Layers at occupied zones",
        text: "Voiles can filter daylight while opaque curtains provide selected privacy. Their coverage should be tested against views from galleries and adjoining rooms. Do not allow a layer to obstruct access to a vent or building control.",
      },
    ],
    movement: [
      "Open stacks sit beside the vertical glazing. Galleries and circulation remain separate from the curtain parking zone.",
      "Closed coverage concerns vertical glazing only. Roof glass, smoke control and building performance require separate specialist design.",
      "One-sided parking may concentrate fabric beside an access route; compare independent bays before choosing it.",
    ],
    diagram: {
      title: "Section / keep the shared space usable",
      keys: [
        "Roof glazing remains outside this vertical-curtain study.",
        "Independent curtain zones serve occupied levels and vertical glazing.",
        "Gallery circulation and a professional servicing route must remain available.",
      ],
    },
    materials: {
      title: "Consider every viewpoint.",
      paragraphs: [
        "A warm pale textile can make a large hard-surfaced space feel quieter visually; a deeper colour can define a private zone. Assess the reverse face and lining from galleries and neighbouring rooms. A curtain may be visible from more sides than in a domestic window recess.",
        "Wave, pinch pleat and pencil pleat headings each create different rhythm and stack depth. Match the chosen heading to the track and available space. Deep folds and a large fullness allowance can occupy circulation space if the parking zone has not been designed.",
        "Voiles provide filtered daylight and softer visual separation, not assured privacy under all lighting conditions. Standard lining, blackout, thermal blackout or coloured lining may suit particular occupied areas. The complete construction changes weight, cleaning requirements and how the curtain looks from behind.",
        "Where the brief has fire, acoustic or thermal requirements, obtain the applicable project criteria and evidence for the selected construction. An attractive textile or a supplier’s generic description does not demonstrate compliance for the atrium. No acoustic rating or smoke-control function is claimed here.",
      ],
    },
    engineering: {
      title: "Agree who controls each zone.",
      paragraphs: [
        "Forest CS can be assessed for reachable manual bays; FMS or FMS Plus with a selected Shuttle motor may suit inaccessible or frequently operated curtains. Evaluate load, route and use for each bay, including how several systems operate together.",
        "Shared spaces need clear control ownership. Define who can move curtains, how groups are selected and how any building-management connection is commissioned. Do not assume an ordinary curtain drive can fulfil a life-safety or smoke-control function.",
        "Track brackets require a confirmed building support interface. Recesses and motor positions must be coordinated with service access, lighting and ventilation. Manufacturer drawings describe products; they do not approve the complete atrium installation.",
      ],
      sources: ["cs", "shuttle", "motor-manual"],
    },
    preparation: {
      title: "Design access into the occupied building.",
      paragraphs: [
        "Early information should include plans and sections, circulation routes, the relevant fire and services brief and how the space is managed. The project team should identify constraints before curtains are included in a ceiling or façade package.",
        "A specialist survey checks actual mounting positions, clearances and finished drops. The access plan must consider floor levels, loading restrictions and the route for equipment. Customers should provide photographs from safe positions rather than attempting high-level measurements.",
        "Plan cleaning, removal and motor replacement with the building operator. Work may need to be coordinated around public use. Future service availability and the method of access remain subject to individual assessment; a high curtain should not be taken down by occupants.",
      ],
    },
    project: {
      slug: "manchester-airport-lounge",
      caption:
        "Genuine Apex work / Manchester Airport lounge. Relevant evidence of curtain coordination in a shared interior; this is not an atrium or life-safety case study.",
    },
    detail: {
      slug: "motorised-architectural-voiles",
      caption:
        "Genuine Apex work / Architectural voiles. Two-level voile movement and material appearance, not an atrium control specification.",
    },
    faqs: [
      {
        question: "Does this guide cover the glazed roof?",
        answer:
          "No. It concerns curtains on vertical glazing. Overhead glazing, roof access and any shading solution require a separate technical brief and assessment.",
      },
      {
        question: "Can curtains form a smoke barrier?",
        answer:
          "No such function is established by these curtain systems or illustrations. The building’s responsible fire-design specialists must define and approve any life-safety requirements.",
      },
      {
        question: "Can different occupants operate separate areas?",
        answer:
          "Independent zones can be considered. Agree the control locations, user permissions in the selected control system and any building-management responsibilities during design.",
      },
    ],
    related: [
      { href: "/glass-facade-curtains", label: "Façade interfaces" },
      {
        href: "/high-level-curtain-installation",
        label: "Access and installation",
      },
    ],
  },
];
