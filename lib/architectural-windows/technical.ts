import resources from "@/lib/specifier-resources.json";

// One source register shared with the existing professional library. Verification
// hashes and research decisions are recorded in docs/architectural-window-review.
export const technicalReviewDate = "29 November 2026";
export function forestSource(id: string) {
  const source = resources.sources.find((item) => item.id === id);
  if (!source) throw new Error(`Unregistered Forest reference: ${id}`);
  return source;
}
export const curvedTrackEvidence = [
  {
    system: "KS · hand drawn",
    capability:
      "Forest documents curved and reverse-curved routes, with special shapes available for assessment.",
    assessment:
      "Confirm the surveyed route, carrier arrangement, heading and complete curtain weight. An arch-shaped track needs a separate operating strategy.",
    source: "ks",
    page: 3,
  },
  {
    system: "CS · hand drawn",
    capability:
      "Forest distinguishes local bends from continuous curving; the continuous-curving provision is for CS rail, not CS Recess.",
    assessment:
      "Confirm the exact profile before designing a curved ceiling pocket. A recess product is not automatically interchangeable with an exposed track.",
    source: "cs",
    page: 3,
  },
  {
    system: "FMS / FMS Plus · motorised",
    capability:
      "Forest describes bent and continuously curved FMS and FMS Plus tracks, excluding the recess profile from that bending statement.",
    assessment:
      "Approve the whole route with the supplier: bends, length, draw direction, curtain mass, selected Shuttle motor and access. A straight-track load rating does not establish curved-system suitability.",
    source: "shuttle",
    page: 9,
  },
];

export const curvedFaqs = [
  {
    question: "Can curtains follow a curved window?",
    answer:
      "A suitable track can follow a curve in plan, subject to the measured route, available bending method, curtain construction and support. A faceted bay or a vertical arch needs a different assessment. Photographs help start the conversation; they do not establish an approved radius or installation specification.",
  },
  {
    question: "Can a curved curtain track be motorised?",
    answer:
      "Forest documents curved FMS and FMS Plus track options. The complete route, curtain weight, draw arrangement and selected Shuttle motor must be assessed together. Availability of a curved profile does not mean every curve, recess or curtain load can be motorised.",
  },
  {
    question: "Can I have a separate voile and curtain?",
    answer:
      "Two independent tracks can provide separate daytime and evening settings where the available space allows. Both routes, folds, stacks, end positions and any motors need to be coordinated so the layers do not rub or block access.",
  },
  {
    question: "Will the curtains clear all of the glass when open?",
    answer:
      "That depends on the space available beyond the glazing and the bulk of the finished curtains. Where there is no side wall, the stacks may remain in front of part of the glass. We agree an open-position plan as well as a closed-position plan.",
  },
  {
    question: "Will blackout lining make the room completely dark?",
    answer:
      "Blackout lining controls light through the lined fabric. Light can still enter around the top, sides, floor and meeting edges. The curved route, returns and overlaps need to be considered together; complete room blackout is not assumed.",
  },
  {
    question: "What should I send for an initial guide price?",
    answer:
      "Send an overall room photograph, views of the ceiling and both ends of the window, and any approximate dimensions or drawings you already have. Include how the room is used and whether you want curtains, voiles or both. We can provide a guide price and arrange a complimentary home consultation for measurements and fabric selection.",
  },
];
