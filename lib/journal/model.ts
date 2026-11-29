import { z } from "zod";
import { journalStories } from "./content";
import { windowCatalogue } from "@/lib/architectural-windows/catalogue";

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
export const formats = {
  portrait: { name: "Portrait post", width: 1080, height: 1350 },
  square: { name: "Square post", width: 1080, height: 1080 },
  story: { name: "Story and vertical title card", width: 1080, height: 1920 },
  pin: { name: "Pinterest pin", width: 1000, height: 1500 },
  landscape: { name: "Landscape link preview", width: 1200, height: 630 },
} as const;
export type Format = keyof typeof formats;
export type Role = "editor" | "technical" | "publisher";
export type ReviewKind = "technical" | "editorial" | "publication";
export type Review = {
  kind: ReviewKind;
  revision: number;
  actor: string;
  at: string;
  note: string;
};
const copy = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .refine(
      (s) => !s.includes("\u2014"),
      "Use commas, colons or full stops instead of em dashes.",
    );
export const draftFields = z
  .object({
    topicRef: copy(100).min(1),
    articleRef: z.string().regex(/^AJ-[A-Z0-9-]{1,26}$/),
    windowId: copy(60).refine(
      (id) => id === "general" || windowCatalogue.some((w) => w.id === id),
      "Choose a recognised window category.",
    ),
    title: copy(160).min(8),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .max(180),
    excerpt: copy(500).min(30),
    body: copy(80000).min(100),
    intent: copy(1000).min(30),
    sourceUrls: z
      .array(z.url().refine((s) => s.startsWith("https://")))
      .max(30),
    technicalNotes: copy(6000),
    mediaSrc: copy(300).startsWith("/"),
    mediaKind: z.enum(["genuine", "concept"]),
    rightsConfirmed: z.boolean(),
    intentReviewed: z.boolean(),
    rightsNote: copy(1000),
  })
  .strict()
  .refine(
    (d) =>
      journalStories.some(
        (s) => s.hero.src === d.mediaSrc && s.hero.kind === d.mediaKind,
      ),
    "Use an approved media reference with its accurate provenance label.",
  );
export type DraftFields = z.infer<typeof draftFields>;
export type Draft = DraftFields & {
  id: string;
  revision: number;
  version: number;
  reviews: Review[];
  updatedAt: string;
  updatedBy?: string;
  status: "draft" | "in-review" | "approved" | "published";
};
export class JournalError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
export function requireRole(roles: Role[], role: Role) {
  if (!roles.includes(role))
    throw new JournalError(
      `The ${role} role is required for this action.`,
      403,
    );
}
export function hasReview(draft: Draft, kind: ReviewKind) {
  return draft.reviews.some(
    (r) => r.kind === kind && r.revision === draft.revision,
  );
}
export function approvalProblems(draft: Draft) {
  return [
    draft.sourceUrls.length === 0 && "Add traceable research sources.",
    !draft.technicalNotes.trim() && "Record technical limitations and checks.",
    !draft.intentReviewed && "Review search intent and overlapping topics.",
    !draft.rightsConfirmed && "Confirm media rights and accurate provenance.",
    !draft.rightsNote.trim() && "Record the basis for media rights.",
    draft.body.includes("\u2014") && "Remove em dashes.",
  ].filter(Boolean) as string[];
}
export function saveDraft(
  current: Draft,
  input: DraftFields,
  actor: string,
): Draft {
  const fields = draftFields.parse(input);
  if (
    JSON.stringify(
      Object.fromEntries(
        Object.keys(fields).map((key) => [
          key,
          current[key as keyof DraftFields],
        ]),
      ),
    ) === JSON.stringify(fields)
  )
    return current;
  return {
    ...fields,
    id: current.id,
    revision: current.revision + 1,
    version: current.version + 1,
    reviews: [],
    status: "draft",
    updatedBy: actor,
    updatedAt: new Date().toISOString(),
  };
}
export function reviewDraft(
  current: Draft,
  kind: ReviewKind,
  actor: string,
  roles: Role[],
  note: string,
): Draft {
  requireRole(
    roles,
    kind === "technical"
      ? "technical"
      : kind === "editorial"
        ? "editor"
        : "publisher",
  );
  if (note.trim().length < 10 || note.includes("\u2014"))
    throw new JournalError(
      "Record a meaningful review note without em dashes.",
    );
  const problems = approvalProblems(current);
  if (problems.length) throw new JournalError(problems.join(" "));
  if (
    kind === "publication" &&
    (!hasReview(current, "technical") || !hasReview(current, "editorial"))
  )
    throw new JournalError(
      "Technical and editorial approval of this revision are required first.",
    );
  const reviews = [
    ...current.reviews.filter((r) => r.kind !== kind),
    {
      kind,
      actor,
      at: new Date().toISOString(),
      revision: current.revision,
      note,
    },
  ];
  const approved = (["technical", "editorial", "publication"] as const).every(
    (k) => reviews.some((r) => r.kind === k && r.revision === current.revision),
  );
  return {
    ...current,
    reviews,
    status: approved ? "approved" : "in-review",
    version: current.version + 1,
    updatedAt: new Date().toISOString(),
  };
}
export type QueueItem = {
  id: string;
  key: string;
  draftId: string;
  articleRef: string;
  revision: number;
  channel: Channel;
  format: Format;
  campaign: string;
  scheduledAt: string;
  state:
    | "planned"
    | "blocked"
    | "reconciliation-required"
    | "published"
    | "cancelled";
  reason: string;
  attempts: number;
  externalUrl?: string;
};
export function planPublication(
  draft: Draft,
  channel: Channel,
  format: Format,
  scheduledAt: string,
  campaign: string,
  existing: QueueItem[],
  now = new Date(),
): QueueItem {
  if (!channels.includes(channel) || !Object.hasOwn(formats, format))
    throw new JournalError("Choose a supported channel and creative format.");
  if (!/^[a-z0-9-]{1,60}$/.test(campaign))
    throw new JournalError(
      "Use a short campaign name with letters, numbers and hyphens.",
    );
  const date = new Date(scheduledAt);
  if (!Number.isFinite(date.getTime()) || date <= now)
    throw new JournalError("Choose a future time, in UTC.");
  const key = [draft.id, draft.revision, channel, format, campaign].join(":");
  if (existing.some((q) => q.key === key && q.state !== "cancelled"))
    throw new JournalError(
      "This revision, channel, format and campaign already has a publishing slot.",
      409,
    );
  const recent = existing.some(
    (q) =>
      q.articleRef === draft.articleRef &&
      q.channel === channel &&
      q.state !== "cancelled" &&
      Math.abs(new Date(q.scheduledAt).getTime() - date.getTime()) <
        30 * 86400000,
  );
  if (recent)
    throw new JournalError(
      "A slot for this article and channel is already within 30 days. Review the calendar before planning repromotion.",
      409,
    );
  return {
    id: crypto.randomUUID(),
    key,
    draftId: draft.id,
    articleRef: draft.articleRef,
    revision: draft.revision,
    channel,
    format,
    campaign,
    scheduledAt: date.toISOString(),
    state: "blocked",
    reason:
      draft.status !== "approved"
        ? "Current-revision approvals and account authorisation are required."
        : "Account connection and external publishing authorisation are required.",
    attempts: 0,
  };
}
export function retryPublication(item: QueueItem): QueueItem {
  if (item.state === "published" || item.externalUrl)
    throw new JournalError("A delivered post cannot be retried.", 409);
  if (item.attempts > 0)
    return {
      ...item,
      state: "reconciliation-required",
      reason:
        "Check the provider for the original post before any retry. No automatic resend is allowed.",
    };
  return {
    ...item,
    state: "blocked",
    reason: "No account is authorised. No external request has been sent.",
  };
}
export type Metric = {
  articleRef: string;
  source: string;
  from: string;
  to: string;
  impressions: number | null;
  organicClicks: number | null;
  socialEngagements: number | null;
  referralVisits: number | null;
  enquiries: number | null;
  evidence: string;
  coverage: string;
};
export const metricSchema = z
  .object({
    articleRef: copy(30),
    source: z.enum([
      "search-console",
      "ga4",
      "platform-export",
      "business-register",
    ]),
    from: z.iso.date(),
    to: z.iso.date(),
    impressions: z.number().int().nonnegative().nullable(),
    organicClicks: z.number().int().nonnegative().nullable(),
    socialEngagements: z.number().int().nonnegative().nullable(),
    referralVisits: z.number().int().nonnegative().nullable(),
    enquiries: z.number().int().nonnegative().nullable(),
    evidence: copy(1000).min(10),
    coverage: copy(1000).min(10),
  })
  .strict()
  .refine((m) => m.from <= m.to, "The reporting period is invalid.")
  .refine(
    (m) => m.enquiries === null || m.source === "business-register",
    "Business enquiry totals must come from the business register, not optional analytics.",
  );
