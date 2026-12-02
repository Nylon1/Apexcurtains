import oslo from "@/lib/oslo-fabrics.json";
import {launchRecords} from "./launch";
import {next25Visuals} from "./next25-visuals";

export type EditorialMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  kind: "genuine" | "concept";
  href?: string;
  focus?: [number, number];
};
export type VisualDirection = {
  eyebrow: string;
  question: string;
  coverLines: string[];
  lessons: [string, string, string];
  detailTitle: string;
  detailText: string;
  dressingTitle: string;
  dressingSteps: [string, string, string];
  detail: EditorialMedia;
  room: EditorialMedia;
  texture: string;
  study?: string;
};
const jesmond: EditorialMedia = {
  src: "/projects/portfolio/jesmond-detail-3.webp",
  width: 1500,
  height: 2000,
  alt: "Close view of the grouped folds and tieback on the shaped Jesmond curtain",
  caption:
    "Jesmond. Genuine Apex installation detail. The shaped outer panel is distinct from the independent voile layer.",
  kind: "genuine",
  href: "/gallery/jesmond",
  focus: [0.68, 0.38],
};
const hemel: EditorialMedia = {
  src: "/projects/portfolio/hemel-hempstead-5.webp",
  width: 1500,
  height: 2000,
  alt: "Gathered heading, even curtain folds and a matching fabric tieback at Hemel Hempstead",
  caption:
    "Hemel Hempstead. Genuine Apex heading and tieback detail at a sloping window. A material reference, not evidence of another window geometry.",
  kind: "genuine",
  href: "/gallery/hemel-hempstead",
  focus: [0.58, 0.4],
};
const twilight: EditorialMedia = {
  src: "/projects/portfolio/twilight-1.webp",
  width: 720,
  height: 1280,
  alt: "Twilight installation with a translucent voile behind the heavier grey curtains",
  caption:
    "Twilight. Genuine Apex layering reference. The cloth and voile are shown as installed; this is not an installation of the article's window geometry.",
  kind: "genuine",
  href: "/gallery/twilight",
};
const textile: EditorialMedia = {
  src: "/atelier-images/fabric-swatch-still-life.webp",
  width: 1536,
  height: 1024,
  alt: "Illustrative arrangement of neutral, olive and ink textile swatches with sewing scissors",
  caption:
    "Illustrative textile still life. Not identified product samples or a photograph of an Apex installation.",
  kind: "concept",
};
export const journalVisuals: Record<string, VisualDirection> = {
  "AJ-0001": {
    eyebrow: "Shape / silhouette / privacy",
    question: "What happens above the curtain line?",
    coverLines: [
      "Frame the gable",
      "Make the lower layer work",
      "Dress the folds, gently",
    ],
    lessons: [
      "A fixed frame is not a travelling curtain.",
      "Decide which upper glazing stays exposed.",
      "Release reachable tiebacks before moving a separate curtain.",
    ],
    detailTitle: "The shape is in the make-up.",
    detailText:
      "Look closely at the Jesmond folds. The cloth follows the upper line while its leading edge sweeps into a tieback. The separate lower layer has a different job. A pretty open photograph does not establish full-window night-time coverage.",
    dressingTitle: "Keep the silhouette. Balance the folds.",
    dressingSteps: [
      "From the floor, look at the whole leading edge before touching the cloth.",
      "At a safely reachable height, let the visible folds sit beside one another without pulling the shaped heading.",
      "If the upper drape has moved, feels caught or needs high-level adjustment, ask Apex to assess it.",
    ],
    detail: jesmond,
    room: {
      src: "/projects/portfolio/jesmond-1.webp",
      width: 960,
      height: 1280,
      alt: "Jesmond's genuine shaped outer curtains with the lower voile partly drawn",
      caption:
        "Jesmond. Genuine Apex photograph of the independent lower voile, partly drawn. The upper triangle remains visible.",
      kind: "genuine",
      href: "/gallery/jesmond",
    },
    texture: "linen",
  },
  "AJ-0002": {
    eyebrow: "Curvature / rhythm / resting space",
    question: "Where do curtains go when they open?",
    coverLines: [
      "Follow the sweep",
      "Give the stacks a home",
      "Let the heading set the rhythm",
    ],
    lessons: [
      "A horizontal curve is different from an arch.",
      "Allow room for folds at the ends of the sweep.",
      "Confirm heading and carrier compatibility together.",
    ],
    detailTitle: "Read the cloth at close range.",
    detailText:
      "A curtain seen across a curved room also needs to reward a close view. Compare weave, lining and the depth of the gathered folds. This Hemel Hempstead photograph demonstrates a genuine fabric finish, not a curved track installation.",
    dressingTitle: "Check the rhythm through the turn.",
    dressingSteps: [
      "Release any reachable tieback before operating the curtain along its assessed route.",
      "Arrange only the lower reachable folds gently, following the established heading rhythm.",
      "Stop if the curtain catches through a turn. Do not pull harder or adjust carriers yourself.",
    ],
    detail: hemel,
    room: textile,
    texture: "hemp",
  },
  "AJ-0003": {
    eyebrow: "Height / human scale / atmosphere",
    question: "Can a tall room still feel intimate?",
    coverLines: [
      "Give height a human scale",
      "Choose texture that reads from below",
      "Plan reachable everyday use",
    ],
    lessons: [
      "View the curtains from both occupied levels.",
      "Judge the complete lined curtain, not a small swatch alone.",
      "Keep high-level dressing and servicing professional.",
    ],
    detailTitle: "A small fold, a large impression.",
    detailText:
      "A defined heading and a calm fall can give a tall curtain plane a readable rhythm. The Jesmond detail shows the scale of a genuine gathered panel. Its shaped construction is not a specification for the full-height level study above.",
    dressingTitle: "Dress what you can safely reach.",
    dressingSteps: [
      "Judge the overall hang from the floor and any normal occupied gallery, without leaning over a balustrade.",
      "Make only gentle lower-fold adjustments from a safely accessible position.",
      "Leave high headings, heavy panels and track servicing to an assessed professional visit.",
    ],
    detail: jesmond,
    room: twilight,
    texture: "ivory",
  },
  "AJ-0004": {
    eyebrow: "Outlook / proportion / everyday movement",
    question: "How much of the view stays open?",
    coverLines: [
      "Keep the outlook generous",
      "Draw the open position first",
      "Consider the room after dark",
    ],
    lessons: [
      "Stacks still occupy space in front of the view.",
      "Keep doors and circulation clear of the cloth.",
      "A sheer does not guarantee evening privacy.",
    ],
    detailTitle: "Let the layers do different jobs.",
    detailText:
      "The Hemel Hempstead detail shows how deeper folds gather into a tieback. Use it to consider cloth volume and the leading edge, not as evidence of a panoramic installation. The separate Twilight image below illustrates the visual relationship between a voile and a heavier outer layer.",
    dressingTitle: "Protect the view and the operating route.",
    dressingSteps: [
      "Before opening a door or moving curtains, check the resting cloth and any reachable tiebacks.",
      "Let the stack gather in its intended space, with the leading edge away from door hardware.",
      "If fabric keeps entering a walking route, ask Apex to reassess its dressing or resting position.",
    ],
    detail: hemel,
    room: twilight,
    texture: "sandstone",
  },
  "AJ-0005": {
    eyebrow: "Arch / reveal / evening coverage",
    question: "Frame the arch, or cover it after dark?",
    coverLines: [
      "Let the curve remain legible",
      "Choose a deliberate operating line",
      "Make privacy part of the composition",
    ],
    lessons: [
      "A level track can sit above the crown.",
      "Leaving the upper arch exposed is a privacy decision.",
      "Do not assume carriers travel around a vertical arch.",
    ],
    detailTitle: "The sweep of a leading edge.",
    detailText:
      "The Hemel Hempstead tieback demonstrates how a real leading edge meets a soft gather. It is a dressing reference at sloping glazing, not a claimed arched installation. The arched study uses a level operating line above the crown.",
    dressingTitle: "Frame the reveal without forcing the cloth.",
    dressingSteps: [
      "Stand back and compare the leading edges with the architectural outline.",
      "At a safe reachable position, make light adjustments to the lower folds without tightening the tieback around them.",
      "Release the tieback before operating a moving curtain. Do not reach for high hooks or reshape the heading yourself.",
    ],
    detail: hemel,
    room: textile,
    texture: "parchment",
  },
};
export function fabricReference(name: string) {
  return oslo.find((f) => f.name.toLowerCase() === name)!;
}
for (const [id, lines] of Object.entries({
  "AJ-0001": [
    "Fixed drapes frame. Separate curtains move.",
    "Agree the exposed upper glazing.",
    "Release tiebacks before curtain operation.",
  ],
  "AJ-0002": [
    "Use a level route, curved in plan.",
    "Give end stacks their own space.",
    "Match the heading to the carriers.",
  ],
  "AJ-0003": [
    "Judge the room from both levels.",
    "Review the whole lined curtain.",
    "Keep high-level dressing professional.",
  ],
  "AJ-0004": [
    "Draw the open stacks first.",
    "Keep door routes clear.",
    "Test privacy with the lights on.",
  ],
  "AJ-0005": [
    "A level track can sit above the crown.",
    "Agree whether the upper arch stays exposed.",
    "A vertical arch is not a travelling route.",
  ],
}))
  journalVisuals[id].lessons = lines as [string, string, string];
journalVisuals["AJ-0001"].study = "/journal/r02/apex-study.webp";
journalVisuals["AJ-0002"].study = "/journal/r02/curved-study.webp";
journalVisuals["AJ-0003"].study = "/journal/r02/double-height-study.webp";
journalVisuals["AJ-0004"].study = "/journal/r02/panoramic-study.webp";
journalVisuals["AJ-0005"].study = "/journal/r02/arched-study.webp";
for(const entry of launchRecords){
 const {detailRef,roomRef,...direction}=entry.visual;
 journalVisuals[entry.id]={...direction,texture:direction.texture.toLowerCase(),lessons:direction.lessons as [string,string,string],dressingSteps:direction.dressingSteps as [string,string,string],detail:journalVisuals[detailRef].detail,room:journalVisuals[roomRef].room,study:`/journal/r03/${entry.windowId}-study${entry.windowId==="sawtooth"||entry.windowId==="bow"?"-v2":""}.webp`};
}
Object.assign(journalVisuals,next25Visuals);
