import type { Draft, QueueItem, Metric } from "./model";
import { hasReview } from "./model";
import type { Topic } from "./topics";
export function editorialOverview(
  drafts: Draft[],
  topics: Topic[],
  queue: QueueItem[],
  metrics: Metric[],
) {
  const launch = topics.filter((t) => t.launch);
  const research = launch.filter(
    (t) =>
      !drafts.some(
        (d) =>
          d.topicRef === t.id &&
          d.sourceUrls.length > 0 &&
          d.technicalNotes.trim(),
      ),
  );
  return {
    briefs: launch.length,
    research: research.length,
    drafts: drafts.length,
    awaitingReview: drafts.filter(
      (d) =>
        d.status !== "published" &&
        !(["technical", "editorial", "publication"] as const).every((k) =>
          hasReview(d, k),
        ),
    ).length,
    approved: drafts.filter((d) =>
      (["technical", "editorial", "publication"] as const).every((k) =>
        hasReview(d, k),
      ),
    ).length,
    technical: drafts.filter((d) => hasReview(d, "technical")).length,
    editorial: drafts.filter((d) => hasReview(d, "editorial")).length,
    publication: drafts.filter((d) => hasReview(d, "publication")).length,
    blocked: queue.filter(
      (q) => q.state === "blocked" || q.state === "reconciliation-required",
    ).length,
    delivered: queue.filter((q) => q.state === "published" && q.externalUrl)
      .length,
    slots: queue.length,
    next: queue
      .filter((q) => q.state !== "cancelled")
      .toSorted((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))[0],
    evidence: metrics.length,
  };
}
