import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { PGlite } from "@electric-sql/pglite";
import {
  approvalProblems,
  draftFields,
  saveDraft,
  reviewDraft,
  planPublication,
  retryPublication,
  metricSchema,
  channels,
  formats,
} from "../lib/journal/model";
import { referenceDrafts, draftInput } from "../lib/journal/seed";
import { buildTopicRegister } from "../lib/journal/topics";
import {
  referenceStories as journalStories,
  storyMarkdown,
  withJournalEditions,
  journalCmsTakesPrecedence,
  articleConsultation,
} from "../lib/journal/content";
import { socialPackage } from "../lib/journal/social";
import { journalContext } from "../lib/journal/attribution";
import { resolveArchitecturalWindow } from "../lib/architectural-windows/catalogue";

test("reference campaign files match their recorded dimensions, fingerprints and article sources", async () => {
  const root = "docs/apex-journal-review";
  const validation = JSON.parse(
    await readFile(`${root}/creative-validation.json`, "utf8"),
  );
  assert.equal(validation.items.length, 25);
  for (const item of validation.items) {
    const bytes = await readFile(
        `${root}/packages/${item.id}/${item.id}-${item.format}-REVIEW.jpg`,
      ),
      m = await sharp(bytes).metadata();
    assert.equal(createHash("sha256").update(bytes).digest("hex"), item.sha256);
    assert.equal(m.width, item.width);
    assert.equal(m.height, item.height);
  }
  for (const story of journalStories) {
    const text = await readFile(
      `${root}/packages/${story.id}/article.md`,
      "utf8",
    );
    assert.ok(text.includes(storyMarkdown(story)));
    const zip = await readFile(`${root}/packages/${story.id}-REVIEW.zip`);
    assert.equal(zip.subarray(0, 2).toString(), "PK");
    assert.ok(zip.length < 4500000);
  }
});

function reviewed() {
  let d = referenceDrafts()[0];
  d = {
    ...d,
    rightsConfirmed: true,
    rightsNote: "Simulated test permission, not a real rights approval.",
    intentReviewed: true,
  };
  d = reviewDraft(
    d,
    "technical",
    "reviewer",
    ["technical"],
    "Geometry and operating limits checked.",
  );
  d = reviewDraft(
    d,
    "editorial",
    "editor",
    ["editor"],
    "Originality and prose reviewed for this test.",
  );
  return reviewDraft(
    d,
    "publication",
    "publisher",
    ["publisher"],
    "Simulated publication review only.",
  );
}
test("the planning inventory has 2500 unique candidates, 38 windows and 25 launch briefs", () => {
  const t = buildTopicRegister();
  assert.equal(t.length, 2500);
  assert.equal(new Set(t.map((v) => v.id)).size, 2500);
  assert.equal(new Set(t.map((v) => v.title)).size, 2500);
  assert.equal(t.filter((v) => v.launch).length, 25);
  assert.equal(
    new Set(t.filter((v) => v.windowId).map((v) => v.windowId)).size,
    38,
  );
  assert.ok(t.every((v) => v.urlStatus !== "published"));
});
test("review editions do not duplicate the apex URL or overwrite later CMS editorial work", () => {
  const slug = journalStories[0].slug;
  assert.equal(
    withJournalEditions([
      { slug, updated_at: "2026-11-27 14:00:20.366688+00" },
    ]).filter((p) => p.slug === slug).length,
    1,
  );
  const edited = {
    slug,
    updated_at: "2026-11-29T14:00:00Z",
    title: "An authorised later CMS edit",
  };
  assert.ok(journalCmsTakesPrecedence(edited));
  assert.equal(
    withJournalEditions([edited]).find((p) => p.slug === slug),
    edited,
  );
});
test("a CMS suppression flag removes the reference edition from public inventory", () => {
  assert.ok(
    !withJournalEditions([], [journalStories[0].slug]).some(
      (p) => p.slug === journalStories[0].slug,
    ),
  );
});
test("five original reference stories have three plausible studies, sources and accurate labels", () => {
  assert.equal(journalStories.length, 5);
  for (const s of journalStories) {
    const consultation = new URL(
      articleConsultation(s, "pinterest"),
      "https://www.apexcurtains.com",
    );
    assert.equal(consultation.searchParams.get("window"), s.windowId);
    assert.ok(
      resolveArchitecturalWindow(
        consultation.searchParams.get("window") || undefined,
      ),
    );
    assert.equal(consultation.searchParams.get("journal"), s.id);
    assert.equal(s.states.length, 3);
    assert.ok(s.sections.length >= 8);
    assert.ok(storyMarkdown(s).split(/\s+/).length > 650);
    assert.ok(s.sourceIds.length >= 2);
    assert.ok(s.hero.caption);
    assert.ok(!JSON.stringify(s).includes("\u2014"));
    for (const c of channels) {
      const p = socialPackage(s, c);
      assert.ok(!JSON.stringify(p).includes("\u2014"));
      assert.ok(p.trackedUrl.includes(`utm_content=${s.id}`));
      assert.ok(p.accessibility.includes(s.hero.alt));
      if (c === "x")
        assert.ok(
          p.caption.replace(/https:\/\/\S+/g, "x".repeat(23)).length <= 280,
        );
    }
  }
  assert.equal(Object.keys(formats).length, 5);
});
test("publication reviews are role-checked and bound to the current content revision", () => {
  const d = referenceDrafts()[0];
  assert.ok(approvalProblems(d).length);
  assert.throws(
    () =>
      reviewDraft(
        d,
        "technical",
        "editor",
        ["editor"],
        "A meaningful test review.",
      ),
    /technical role/,
  );
  assert.throws(
    () =>
      reviewDraft(
        {
          ...d,
          rightsConfirmed: true,
          rightsNote: "Test rights basis.",
          intentReviewed: true,
        },
        "publication",
        "publisher",
        ["publisher"],
        "A meaningful test review.",
      ),
    /Technical and editorial/,
  );
  const a = reviewed();
  assert.equal(a.status, "approved");
  const changed = saveDraft(
    a,
    { ...draftInput(a), title: a.title + " revised" },
    "editor",
  );
  assert.equal(changed.revision, a.revision + 1);
  assert.equal(changed.reviews.length, 0);
  assert.equal(changed.status, "draft");
  assert.equal(saveDraft(a, draftInput(a), "editor"), a);
});
test("media selection cannot relabel concepts as installations or load arbitrary paths", () => {
  const input = draftInput(referenceDrafts()[1]);
  assert.equal(
    draftFields.safeParse({ ...input, mediaKind: "genuine" }).success,
    false,
  );
  assert.equal(
    draftFields.safeParse({ ...input, mediaSrc: "//other.test/photo.jpg" })
      .success,
    false,
  );
  assert.equal(
    draftFields.safeParse({
      ...input,
      title: "A title \u2014 with prohibited punctuation",
    }).success,
    false,
  );
});
test("calendar plans are blocked, deduplicated and protect seasonal repromotion", () => {
  const d = reviewed(),
    now = new Date("2026-01-01Z"),
    q = planPublication(
      d,
      "pinterest",
      "pin",
      "2027-02-01T10:00:00Z",
      "launch",
      [],
      now,
    );
  assert.equal(q.state, "blocked");
  assert.equal(q.attempts, 0);
  assert.throws(
    () =>
      planPublication(d, "pinterest", "pin", q.scheduledAt, "launch", [q], now),
    /already/,
  );
  assert.throws(
    () =>
      planPublication(
        d,
        "pinterest",
        "square",
        "2027-02-02T10:00:00Z",
        "spring",
        [q],
        now,
      ),
    /30 days/,
  );
  assert.equal(
    retryPublication({ ...q, attempts: 1 }).state,
    "reconciliation-required",
  );
  assert.throws(
    () =>
      retryPublication({
        ...q,
        state: "published",
        externalUrl: "https://example.org/post",
      }),
    /cannot be retried/,
  );
});
test("analytics cannot masquerade as business enquiries and unknown attribution is dropped", () => {
  const m = {
    articleRef: "AJ-0001",
    source: "ga4",
    from: "2026-01-01",
    to: "2026-01-31",
    impressions: null,
    organicClicks: null,
    socialEngagements: null,
    referralVisits: 0,
    enquiries: 1,
    evidence: "An aggregate export reference",
    coverage: "Consent limits described here",
  };
  assert.equal(metricSchema.safeParse(m).success, false);
  assert.equal(
    metricSchema.safeParse({ ...m, source: "business-register" }).success,
    true,
  );
  assert.equal(journalContext("attacker", "instagram"), undefined);
  assert.deepEqual(journalContext("AJ-0001", "customer@example.org"), {
    articleRef: "AJ-0001",
    source: "direct",
  });
});
test("private SQL store enforces atomic versions, audit records, queue dedupe and anonymous denial", async () => {
  const db = new PGlite();
  try {
    await db.exec(
      "create role anon;create role authenticated;create role service_role bypassrls;create table apex_atelier_staff(user_id uuid primary key);",
    );
    await db.exec(
      await readFile("docs/apex-journal-review/schema.sql", "utf8"),
    );
    const actor = "10000000-0000-4000-8000-000000000001",
      d = reviewed();
    await db.query("insert into apex_atelier_staff values($1)", [actor]);
    await db.query("insert into apex_journal_members values($1,$2)", [
      actor,
      ["editor", "technical", "publisher"],
    ]);
    await assert.rejects(
      () =>
        db.query(
          "insert into apex_journal_knowledge(id,dimension,label,status,data,reviewed_by,reviewed_at) values($1,'track','Missing source','verified','{}',$2,now())",
          [crypto.randomUUID(), actor],
        ),
      /check constraint/,
    );
    await assert.rejects(
      () =>
        db.query(
          "insert into apex_journal_assets(id,src,kind,source_ref,rights_status,data,approved_by) values($1,'/test.jpg','genuine','test','approved','{}',$2)",
          [crypto.randomUUID(), actor],
        ),
      /check constraint/,
    );
    const mutate = (value: unknown, expected: number) =>
      db.query("select apex_journal_mutate($1::jsonb,$2,$3,'test')", [
        JSON.stringify(value),
        expected,
        actor,
      ]);
    await mutate(d, 0);
    const changed = saveDraft(
      d,
      { ...draftInput(d), title: d.title + " amended" },
      actor,
    );
    await mutate(changed, d.version);
    await assert.rejects(
      () => mutate({ ...changed, version: changed.version + 1 }, d.version),
      /Revision conflict/,
    );
    assert.equal(
      (
        await db.query<{ count: number }>(
          "select count(*)::int as count from apex_journal_events",
        )
      ).rows[0].count,
      2,
    );
    const q = planPublication(
      changed,
      "pinterest",
      "pin",
      "2028-01-01T10:00:00Z",
      "launch",
      [],
    );
    await db.query("select apex_journal_plan($1::jsonb,$2)", [
      JSON.stringify(q),
      actor,
    ]);
    await assert.rejects(
      () =>
        db.query("select apex_journal_plan($1::jsonb,$2)", [
          JSON.stringify({ ...q, id: crypto.randomUUID() }),
          actor,
        ]),
      /Repromotion/,
    );
    const tables = (
      await db.query<{ relrowsecurity: boolean }>(
        "select relrowsecurity from pg_class where relname like 'apex_journal_%' and relkind='r'",
      )
    ).rows;
    assert.equal(tables.length, 8);
    assert.ok(tables.every((t) => t.relrowsecurity));
    await db.exec("set role anon");
    await assert.rejects(
      () => db.query("select * from apex_journal_drafts"),
      /permission denied/,
    );
    await assert.rejects(
      () => mutate(changed, changed.version),
      /permission denied/,
    );
  } finally {
    await db.close();
  }
});
