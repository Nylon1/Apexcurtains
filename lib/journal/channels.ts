// Shared attribution identifiers. No article bodies or Studio code in enquiry bundles.
export const channels = [
  "facebook",
  "instagram",
  "pinterest",
  "linkedin",
  "x",
  "google-business",
  "tiktok",
  "youtube",
] as const;
export type Channel = (typeof channels)[number];
