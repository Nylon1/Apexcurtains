import { z } from "zod";
import {
  requireJournal,
  checkOrigin,
  requestJson,
  journalError,
} from "@/lib/journal/server";
import {
  draftFields,
  JournalError,
  metricSchema,
  planPublication,
  reviewDraft,
  saveDraft,
  type Draft,
  type QueueItem,
} from "@/lib/journal/model";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  try {
    const { db } = await requireJournal();
    const u = new URL(req.url),
      page = Math.min(
        10000,
        Math.max(0, Math.floor(Number(u.searchParams.get("page")) || 0)),
      );
    const [drafts, queue, events, metrics] = await Promise.all([
      db
        .from("apex_journal_drafts")
        .select("data", { count: "exact" })
        .order("updated_at", { ascending: false })
        .range(page * 25, page * 25 + 24),
      db
        .from("apex_journal_queue")
        .select("data")
        .order("scheduled_at", { ascending: false })
        .limit(100),
      db
        .from("apex_journal_events")
        .select("event,at,detail")
        .order("at", { ascending: false })
        .limit(100),
      db
        .from("apex_journal_metrics")
        .select("data")
        .order("period_end", { ascending: false })
        .limit(100),
    ]);
    if (drafts.error || queue.error || events.error || metrics.error)
      throw new JournalError(
        "The Journal store could not be read. No empty inventory is being advertised.",
        503,
      );
    return Response.json(
      {
        drafts: drafts.data.map((d) => d.data),
        total: drafts.count,
        queue: queue.data.map((q) => q.data),
        events: events.data,
        metrics: metrics.data.map((m) => m.data),
      },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    return journalError(error);
  }
}
export async function POST(req: Request) {
  try {
    checkOrigin(req);
    const { db, user, roles } = await requireJournal();
    const body = z
      .object({
        action: z.enum(["save", "review", "plan", "metric", "publish"]),
        id: z.uuid().optional(),
        expectedVersion: z.number().int().nonnegative().optional(),
        data: z.unknown(),
      })
      .strict()
      .parse(await requestJson(req));
    if (body.action === "publish")
      throw new JournalError(
        "External and website publication are not authorised in this review build. No account is connected and no request has been sent.",
        409,
      );
    if (body.action === "metric") {
      if (!roles.includes("editor"))
        throw new JournalError("The editor role is required.", 403);
      const data = metricSchema.parse(body.data);
      const { error } = await db
        .from("apex_journal_metrics")
        .upsert(
          {
            id: crypto.randomUUID(),
            article_ref: data.articleRef,
            source: data.source,
            period_start: data.from,
            period_end: data.to,
            data,
            recorded_by: user.id,
          },
          { onConflict: "article_ref,source,period_start,period_end" },
        );
      if (error) throw error;
      return Response.json({ metric: data });
    }
    let current: Draft | null = null;
    if (body.id) {
      const { data, error } = await db
        .from("apex_journal_drafts")
        .select("data")
        .eq("id", body.id)
        .maybeSingle();
      if (error) throw error;
      current = (data?.data as Draft) || null;
    }
    if (body.id && !current)
      throw new JournalError(
        "This draft no longer exists. Reload before editing.",
        404,
      );
    if (current && body.expectedVersion !== current.version)
      throw new JournalError(
        "This draft changed in another session. Reload before saving or reviewing.",
        409,
      );
    if (body.action === "plan") {
      if (!roles.includes("editor"))
        throw new JournalError("The editor role is required.", 403);
      if (!current)
        throw new JournalError("Save the draft before planning a slot.");
      const input = z
        .object({
          channel: z.enum([
            "facebook",
            "instagram",
            "pinterest",
            "linkedin",
            "x",
            "google-business",
            "tiktok",
            "youtube",
          ]),
          format: z.enum(["portrait", "square", "story", "pin", "landscape"]),
          scheduledAt: z.iso.datetime(),
          campaign: z.string(),
        })
        .strict()
        .parse(body.data);
      const { data, error } = await db
        .from("apex_journal_queue")
        .select("data")
        .eq("article_ref", current.articleRef)
        .limit(1000);
      if (error) throw error;
      const item = planPublication(
        current,
        input.channel,
        input.format,
        input.scheduledAt,
        input.campaign,
        data.map((q) => q.data) as QueueItem[],
      );
      const saved = await db.rpc("apex_journal_plan", {
        p_data: item,
        p_actor: user.id,
      });
      if (saved.error) throw saved.error;
      return Response.json({ item });
    }
    let next: Draft;
    if (body.action === "save") {
      if (!roles.includes("editor"))
        throw new JournalError("The editor role is required.", 403);
      const fields = draftFields.parse(body.data);
      next = current
        ? saveDraft(current, fields, user.id)
        : {
            ...fields,
            id: crypto.randomUUID(),
            revision: 1,
            version: 1,
            reviews: [],
            status: "draft",
            updatedAt: new Date().toISOString(),
          };
    } else {
      if (!current)
        throw new JournalError("The draft could not be found.", 404);
      const input = z
        .object({
          kind: z.enum(["technical", "editorial", "publication"]),
          note: z.string().min(10).max(2000),
        })
        .strict()
        .parse(body.data);
      next = reviewDraft(current, input.kind, user.id, roles, input.note);
    }
    if (next === current) return Response.json({ draft: current });
    const result = await db.rpc("apex_journal_mutate", {
      p_data: next,
      p_expected: current?.version || 0,
      p_actor: user.id,
      p_event: body.action,
    });
    if (result.error) throw result.error;
    return Response.json(
      { draft: next },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    return journalError(error);
  }
}
