import { channels } from "./model";
const articleIds = ["AJ-0001", "AJ-0002", "AJ-0003", "AJ-0004", "AJ-0005"];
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
