import { channels } from "./channels";
// Keep enquiry validation small. The article fixture agreement is checked in test:journal.
const articleIds = Array.from({length:25},(_,i)=>`AJ-${String(i+1).padStart(4,"0")}`);
export function journalContext(article: unknown, source: unknown) {
  if (typeof article !== "string" || !articleIds.includes(article))
    return undefined;
  return {
    articleRef: article,
    source:
      typeof source === "string" && channels.some((c) => c === source)
        ? source
        : "direct",
  };
}
export function journalReferralSource(value: unknown) {
  return typeof value === "string" && channels.some((c) => c === value)
    ? value
    : "direct";
}
