export const creativeConcepts = {
  cover: {
    name: "Luxury editorial cover",
    purpose: "An immersive photograph and a strong editorial invitation.",
  },
  education: {
    name: "Educational visual poster",
    purpose: "Three useful decisions, supported by a large window photograph.",
  },
  comparison: {
    name: "Curtain styling comparison",
    purpose:
      "The same architectural setting, open and closed, with explicit coverage limits.",
  },
  detail: {
    name: "Architectural and fabric detail study",
    purpose: "A real curtain detail and a labelled supplier texture reference.",
  },
  question: {
    name: "Question-led discovery",
    purpose: "A specific reader question, a clear image and a reason to read.",
  },
} as const;
export type CreativeConcept = keyof typeof creativeConcepts;
