"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  channels,
  formats,
  draftFields,
  saveDraft,
  reviewDraft,
  planPublication,
  retryPublication,
  metricSchema,
  approvalProblems,
  type Draft,
  type DraftFields,
  type Role,
  type Channel,
  type Format,
  type QueueItem,
  type Metric,
  type ReviewKind,
} from "@/lib/journal/model";
import {
  buildTopicRegister,
  departments,
  editions,
  capacityTargets,
  launchOrder,
  similarTopics,
  type Topic,
} from "@/lib/journal/topics";
import {
  journalStories,
  journalSources,
  articlePath,
  COLLECTION_URL,
} from "@/lib/journal/content";
import {
  referenceDrafts,
  draftInput,
  storyForDraft,
  mediaLibrary,
} from "@/lib/journal/seed";
import { channelSpecs, socialPackage } from "@/lib/journal/social";
import {
  drawPoster,
  posterBlob,
  downloadBlob,
  downloadJSON,
} from "@/lib/journal/poster";
import DressingComparison from "@/components/advice/dressing/DressingComparison";
import "@/components/advice/dressing/dressing.css";
import "./journal.css";
type Event = { event: string; at: string; detail?: unknown };
type Store = {
  drafts: Draft[];
  queue: QueueItem[];
  events: Event[];
  metrics: Metric[];
  total?: number;
};
const empty: Store = { drafts: [], queue: [], events: [], metrics: [] };
const panels = [
  "Overview",
  "Topics",
  "Drafts",
  "Creative",
  "Calendar",
  "Channels",
  "Insights",
  "Knowledge",
] as const;
const storeKey = "apex-journal-reference-v1";
function errorText(e: unknown) {
  return e instanceof Error ? e.message : "The action could not be completed.";
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="js-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function JournalStudio({
  demo,
  roles,
}: {
  demo: boolean;
  roles: Role[];
}) {
  const [panel, setPanel] = useState<(typeof panels)[number]>("Overview"),
    [store, setStore] = useState<Store>(empty),
    [ready, setReady] = useState(false),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [selected, setSelected] = useState(""),
    [page, setPage] = useState(0);
  const [role, setRole] = useState<Role>("editor"),
    [query, setQuery] = useState(""),
    [department, setDepartment] = useState(""),
    [edition, setEdition] = useState(""),
    [launchOnly, setLaunchOnly] = useState(false),
    [topicPage, setTopicPage] = useState(0),
    [activeTopic, setActiveTopic] = useState<Topic>();
  const topics = useMemo(() => buildTopicRegister(), []);
  const persistedIds = useRef(new Set<string>());
  const effectiveRoles = demo ? [role] : roles;
  const reload = useCallback(async (p = 0) => {
    const r = await fetch(`/api/journal?page=${p}`, { cache: "no-store" });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error);
    persistedIds.current = new Set(data.drafts.map((d: Draft) => d.id));
    setStore(data);
    setSelected(data.drafts[0]?.id || "");
  }, []);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (demo) {
          const saved = localStorage.getItem(storeKey);
          let data: Store = { ...empty, drafts: referenceDrafts() };
          if (saved) {
            const parsed = JSON.parse(saved);
            if (
              Array.isArray(parsed.drafts) &&
              parsed.drafts.every(
                (d: Draft) => draftFields.safeParse(draftInput(d)).success,
              ) &&
              Array.isArray(parsed.queue) &&
              Array.isArray(parsed.events) &&
              Array.isArray(parsed.metrics)
            )
              data = parsed;
          }
          if (!cancelled) {
            setStore(data);
            setSelected(data.drafts[0]?.id || "");
          }
        } else await reload(0);
      } catch (e) {
        if (!cancelled) setMessage(errorText(e));
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [demo, reload]); // Only load on entry; subsequent pagination is explicit.
  useEffect(() => {
    if (demo && ready) {
      try {
        localStorage.setItem(storeKey, JSON.stringify(store));
      } catch {
        queueMicrotask(() =>
          setMessage(
            "Browser storage is unavailable. Export the review work before leaving.",
          ),
        );
      }
    }
  }, [store, demo, ready]);
  const current = store.drafts.find((d) => d.id === selected);
  function log(event: string) {
    return { event, at: new Date().toISOString() };
  }
  async function action(name: string, data: unknown, draft = current) {
    setBusy(true);
    setMessage("");
    try {
      if (demo) {
        if (name === "save") {
          const fields = draftFields.parse(data);
          const next = draft
            ? saveDraft(draft, fields, `Demo ${role}`)
            : {
                ...fields,
                id: crypto.randomUUID(),
                revision: 1,
                version: 1,
                reviews: [],
                status: "draft" as const,
                updatedAt: new Date().toISOString(),
              };
          if (role !== "editor")
            throw new Error("Choose the demo editor role to edit drafts.");
          setStore((s) => ({
            ...s,
            drafts: [...s.drafts.filter((d) => d.id !== next.id), next],
            events: [log("Demo draft saved"), ...s.events],
          }));
          setSelected(next.id);
        }
        if (name === "review" && draft) {
          const r = data as { kind: ReviewKind; note: string };
          const next = reviewDraft(
            draft,
            r.kind,
            `Demo ${role}`,
            effectiveRoles,
            r.note,
          );
          setStore((s) => ({
            ...s,
            drafts: s.drafts.map((d) => (d.id === next.id ? next : d)),
            events: [
              log(`Demo ${r.kind} review of revision ${next.revision}`),
              ...s.events,
            ],
          }));
        }
        if (name === "plan" && draft) {
          if (role !== "editor")
            throw new Error("Choose the demo editor role to plan a slot.");
          const p = data as {
            channel: Channel;
            format: Format;
            scheduledAt: string;
            campaign: string;
          };
          const item = planPublication(
            draft,
            p.channel,
            p.format,
            p.scheduledAt,
            p.campaign,
            store.queue,
          );
          setStore((s) => ({
            ...s,
            queue: [item, ...s.queue],
            events: [
              log("Demo slot blocked, no external request"),
              ...s.events,
            ],
          }));
        }
        if (name === "metric") {
          if (role !== "editor")
            throw new Error("Choose the demo editor role to record evidence.");
          const m = metricSchema.parse(data);
          setStore((s) => ({
            ...s,
            metrics: [
              m,
              ...s.metrics.filter(
                (v) =>
                  !(
                    v.articleRef === m.articleRef &&
                    v.source === m.source &&
                    v.from === m.from &&
                    v.to === m.to
                  ),
              ),
            ],
            events: [log("Demo aggregate evidence recorded"), ...s.events],
          }));
        }
      } else {
        const r = await fetch("/api/journal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: name,
            id:
              draft && persistedIds.current.has(draft.id)
                ? draft.id
                : undefined,
            expectedVersion:
              draft && persistedIds.current.has(draft.id) ? draft.version : 0,
            data,
          }),
        });
        const result = await r.json();
        if (!r.ok) throw new Error(result.error);
        await reload(0);
        setPage(0);
        if (result.draft) setSelected(result.draft.id);
      }
      setMessage(
        demo
          ? "Saved in this browser only. This is a simulated review, not business authorisation."
          : "Saved to the private Journal store. No publication was attempted.",
      );
    } catch (e) {
      setMessage(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  const filtered = topics.filter(
    (t) =>
      (!department || t.department === department) &&
      (!edition || t.edition === edition) &&
      (!launchOnly || t.launch) &&
      (!query ||
        `${t.title} ${t.intent} ${t.id}`
          .toLowerCase()
          .includes(query.toLowerCase())),
  );
  function chooseTopic(t: Topic) {
    setActiveTopic(t);
    setPanel("Topics");
  }
  function createFromTopic(t: Topic) {
    const existing = store.drafts.find((d) => d.topicRef === t.id);
    if (existing) {
      setSelected(existing.id);
      setPanel("Drafts");
      return;
    }
    setStore((s) => ({
      ...s,
      drafts: [
        ...s.drafts,
        {
          ...referenceDrafts()[0],
          id: crypto.randomUUID(),
          topicRef: t.id,
          articleRef: `AJ-D-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
          windowId: t.windowId || "general",
          title: t.title,
          slug: "unassigned-review-draft",
          excerpt: t.intent,
          body: `## Reader question\n\n${t.intent}\n\n## Evidence and outline\n\n${t.research}\n\nDraft only. Original research and complete editorial writing are still required.`,
          intent: t.intent,
          sourceUrls: [],
          technicalNotes: "",
          rightsConfirmed: false,
          rightsNote: "",
          intentReviewed: false,
        },
      ],
    }));
    setSelected("");
    setPanel("Drafts");
    setMessage(
      "A private working draft was added. Select it from the draft list. Its placeholder slug does not create a public URL.",
    );
  }
  return (
    <main className="journal-studio">
      <header className="js-heading">
        <div>
          <p className="js-kicker">Apex / Publishing workspace</p>
          <h1>Apex Media Studio</h1>
          <p>One considered story. Many useful ways to share it.</p>
        </div>
        <Link href={COLLECTION_URL}>Review the editorial collection ↗</Link>
      </header>
      <div className="js-notice">
        <strong>{demo ? "Review sandbox" : "Private staff workspace"}</strong>
        <p>
          {demo
            ? "Uses five public-source reference drafts and local browser storage. Review actions are simulated. Do not enter customer details, secrets or real permissions here."
            : "Named editor, technical and publisher roles apply. Production CMS and social publication are disabled in this release candidate."}
        </p>
        {demo && (
          <Field label="Simulated role">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
            >
              <option value="editor">Editor</option>
              <option value="technical">Technical reviewer</option>
              <option value="publisher">Publication approver</option>
            </select>
          </Field>
        )}
      </div>
      <nav className="js-nav" aria-label="Media Studio sections">
        {panels.map((p) => (
          <button
            key={p}
            type="button"
            aria-current={panel === p ? "page" : undefined}
            onClick={() => {
              setPanel(p);
              setMessage("");
            }}
          >
            {p}
          </button>
        ))}
      </nav>
      <div role="status" className="js-status" aria-live="polite">
        {busy ? "Saving…" : message}
      </div>
      {!ready ? (
        <p>Loading the review workspace…</p>
      ) : (
        <>
          {panel === "Overview" && (
            <section>
              <div className="js-intro">
                <p className="js-kicker">A governed editorial programme</p>
                <h2>Build authority through useful, original work.</h2>
                <p>
                  The register contains 2,500 proposed opportunities. Five
                  complete reference stories establish the standard. The next 20
                  are briefs, not finished or approved articles. Search demand,
                  overlap and evidence still need human review.
                </p>
              </div>
              <div className="js-stats">
                <div>
                  <strong>2,500</strong>
                  <span>candidate topics</span>
                </div>
                <div>
                  <strong>25</strong>
                  <span>launch briefs</span>
                </div>
                <div>
                  <strong>5</strong>
                  <span>reference stories</span>
                </div>
                <div>
                  <strong>0</strong>
                  <span>connected social accounts</span>
                </div>
              </div>
              <div className="js-columns">
                <div>
                  <h3>The first five</h3>
                  {journalStories.map((s) => (
                    <a
                      className="js-story-link"
                      key={s.id}
                      href={articlePath(s)}
                    >
                      <Image src={s.hero.src} width={120} height={90} alt="" />
                      <span>
                        <small>
                          {s.id} / {s.windowId}
                        </small>
                        <strong>{s.title}</strong>
                        <small>
                          {s.hero.kind === "concept"
                            ? "Illustrative concept"
                            : "Genuine Apex photography"}
                        </small>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
                <div className="js-process">
                  <h3>From research to publication</h3>
                  <ol>
                    <li>Validate the reader need and search intent.</li>
                    <li>Research sources and record technical limitations.</li>
                    <li>Write and edit the article.</li>
                    <li>Verify media rights and provenance.</li>
                    <li>
                      Obtain current-revision technical and editorial approval.
                    </li>
                    <li>
                      Obtain publication approval and account authorisation.
                    </li>
                    <li>Publish through the existing Advice infrastructure.</li>
                    <li>
                      Reconcile delivery before retries, then measure real
                      evidence.
                    </li>
                  </ol>
                  <p>
                    Steps 6 and 7 are blocked in this review build. No
                    background publisher is running.
                  </p>
                  <button onClick={() => setPanel("Drafts")}>
                    Review the working drafts
                  </button>
                </div>
              </div>
              <details>
                <summary>Capacity design and limits</summary>
                <p>
                  Capacity targets are{" "}
                  {capacityTargets.articles.toLocaleString()} articles,{" "}
                  {capacityTargets.images.toLocaleString()} images,{" "}
                  {capacityTargets.creatives.toLocaleString()} creatives and{" "}
                  {capacityTargets.videos.toLocaleString()} videos. They are not
                  a tested load certification or a publishing quota. Indexed
                  private records, paginated reads and external media references
                  avoid embedding a media library in every page.
                </p>
                <p>
                  Six editions share one journal: {editions.join(", ")}. No new
                  websites are created.
                </p>
              </details>
            </section>
          )}
          {panel === "Topics" && (
            <section>
              <h2>The editorial register</h2>
              <p>
                Candidate combinations are planning material. A distinct reader
                benefit, primary evidence and an overlap review are required
                before commissioning. No 2,500 public URLs have been created.
              </p>
              <div className="js-filters">
                <Field label="Search topics">
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setTopicPage(0);
                    }}
                  />
                </Field>
                <Field label="Department">
                  <select
                    value={department}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      setTopicPage(0);
                    }}
                  >
                    <option value="">All departments</option>
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.target})
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Edition">
                  <select
                    value={edition}
                    onChange={(e) => {
                      setEdition(e.target.value);
                      setTopicPage(0);
                    }}
                  >
                    <option value="">All editions</option>
                    {editions.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </Field>
                <label className="js-check">
                  <input
                    type="checkbox"
                    checked={launchOnly}
                    onChange={(e) => {
                      setLaunchOnly(e.target.checked);
                      setTopicPage(0);
                    }}
                  />
                  First 25 only
                </label>
              </div>
              <p>
                {filtered.length} results. Showing{" "}
                {Math.min(filtered.length, topicPage * 25 + 1)} to{" "}
                {Math.min(filtered.length, topicPage * 25 + 25)}.
              </p>
              <div className="js-topic-list">
                {filtered
                  .slice(topicPage * 25, topicPage * 25 + 25)
                  .map((t) => (
                    <button key={t.id} onClick={() => chooseTopic(t)}>
                      <small>
                        {t.edition} / {t.status}
                        {t.launch
                          ? ` / Launch ${launchOrder.indexOf(t.id) + 1}`
                          : ""}
                      </small>
                      <strong>{t.title}</strong>
                      <span>{t.id} ↗</span>
                    </button>
                  ))}
              </div>
              <div className="js-actions">
                <button
                  disabled={!topicPage}
                  onClick={() => setTopicPage((v) => v - 1)}
                >
                  Previous
                </button>
                <button
                  disabled={(topicPage + 1) * 25 >= filtered.length}
                  onClick={() => setTopicPage((v) => v + 1)}
                >
                  Next
                </button>
                <button
                  onClick={() =>
                    downloadJSON(topics, "apex-2500-candidate-topics.json")
                  }
                >
                  Export proposed register
                </button>
                <button
                  onClick={() =>
                    downloadJSON(
                      topics.filter((t) => t.launch),
                      "apex-first-25-briefs.json",
                    )
                  }
                >
                  Export 25 briefs
                </button>
              </div>
              {activeTopic && (
                <aside className="js-sheet">
                  <h3>{activeTopic.title}</h3>
                  <p>
                    <strong>Reader:</strong> {activeTopic.audience}
                  </p>
                  <p>
                    <strong>Intent:</strong> {activeTopic.intent}
                  </p>
                  <p>
                    <strong>Research:</strong> {activeTopic.research}
                  </p>
                  <p>
                    <strong>Difference:</strong> {activeTopic.differentiation}
                  </p>
                  <p>
                    {activeTopic.urlStatus}. The existing technical guide
                    remains the specification destination.
                  </p>
                  <button
                    disabled={!effectiveRoles.includes("editor")}
                    onClick={() => createFromTopic(activeTopic)}
                  >
                    Open or create a private draft
                  </button>
                </aside>
              )}
            </section>
          )}
          {(["Drafts", "Creative", "Calendar"] as string[]).includes(panel) && (
            <section>
              <div className="js-draft-picker">
                <Field label="Working article">
                  <select
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                  >
                    <option value="">Choose a draft</option>
                    {store.drafts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.articleRef}: {d.title}
                      </option>
                    ))}
                  </select>
                </Field>
                {!demo && (
                  <div className="js-actions">
                    <button
                      disabled={!page}
                      onClick={() => {
                        setPage(page - 1);
                        reload(page - 1).catch((e) => setMessage(errorText(e)));
                      }}
                    >
                      Previous 25
                    </button>
                    <button
                      disabled={(page + 1) * 25 >= (store.total || 0)}
                      onClick={() => {
                        setPage(page + 1);
                        reload(page + 1).catch((e) => setMessage(errorText(e)));
                      }}
                    >
                      Next 25
                    </button>
                    <button
                      onClick={() => {
                        setStore((s) => ({ ...s, drafts: referenceDrafts() }));
                        setSelected(referenceDrafts()[0].id);
                        setMessage(
                          "Loaded reference material locally. Save each draft to activate it in the private store.",
                        );
                      }}
                    >
                      Load reference drafts
                    </button>
                  </div>
                )}
              </div>
              {current && panel === "Drafts" && (
                <DraftEditor
                  key={`${current.id}:${current.version}`}
                  draft={current}
                  topics={topics}
                  roles={effectiveRoles}
                  busy={busy}
                  onSave={(v) => action("save", v)}
                  onReview={(kind, note) => action("review", { kind, note })}
                />
              )}{" "}
              {current && panel === "Creative" && (
                <Creative draft={current} notify={setMessage} />
              )}{" "}
              {current && panel === "Calendar" && (
                <Calendar
                  draft={current}
                  queue={store.queue}
                  busy={busy}
                  roles={effectiveRoles}
                  plan={(v) => action("plan", v)}
                  retry={(id) => {
                    if (!demo) {
                      setMessage(
                        "Provider reconciliation and account activation are required. No retry was sent.",
                      );
                      return;
                    }
                    setStore((s) => ({
                      ...s,
                      queue: s.queue.map((q) =>
                        q.id === id ? retryPublication(q) : q,
                      ),
                      events: [
                        log("Demo retry checked, no external request"),
                        ...s.events,
                      ],
                    }));
                  }}
                />
              )}
            </section>
          )}
          {panel === "Channels" && (
            <section>
              <h2>Publishing routes, honestly assessed.</h2>
              <p>
                Official documentation reviewed 29 November 2026. No account
                eligibility has been verified. Every channel is disconnected. A
                calendar slot is an internal plan, not a provider booking.
              </p>
              <div className="js-channel-list">
                {channelSpecs.map((c) => (
                  <details key={c.id}>
                    <summary>
                      {c.name}
                      <span>Disconnected</span>
                    </summary>
                    <dl>
                      <dt>Eligibility</dt>
                      <dd>{c.eligibility}</dd>
                      <dt>Permissions</dt>
                      <dd>{c.permissions}</dd>
                      <dt>Formats</dt>
                      <dd>{c.formats}</dd>
                      <dt>Scheduling</dt>
                      <dd>{c.scheduling}</dd>
                      <dt>Cost and access</dt>
                      <dd>{c.cost}</dd>
                      <dt>Current route</dt>
                      <dd>{c.decision}</dd>
                    </dl>
                    <ul>
                      {c.sources.map((url) => (
                        <li key={url}>
                          <a href={url} target="_blank" rel="noreferrer">
                            Official {c.name} documentation ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          )}
          {panel === "Insights" && (
            <Insights
              metrics={store.metrics}
              busy={busy}
              record={(v) => action("metric", v)}
              roles={effectiveRoles}
            />
          )}
          {panel === "Knowledge" && (
            <section>
              <h2>A knowledge foundation with evidence.</h2>
              <p>
                Window categories are existing taxonomy, not engineering facts.
                Draft claims must have a primary source, reviewer, revision and
                review date before being marked verified. An article is not
                itself sufficient evidence for a technical claim.
              </p>
              <div className="js-columns">
                <div>
                  <h3>Source-backed reference notes</h3>
                  {Object.entries(journalSources).map(([id, s]) => (
                    <article className="js-source" key={id}>
                      <h4>{s.title}</h4>
                      <p>{s.basis}</p>
                      <a href={s.url}>Manufacturer reference ↗</a>
                      <small>
                        Source pointer. Project suitability is not approved.
                      </small>
                    </article>
                  ))}
                </div>
                <div>
                  <h3>Relationships to preserve</h3>
                  <ul>
                    <li>
                      38 window categories and their existing canonical guides.
                    </li>
                    <li>
                      Fabric behaviour, actual care instructions and lining
                      construction.
                    </li>
                    <li>
                      Heading, fullness, track and curtain movement
                      compatibility.
                    </li>
                    <li>Genuine project evidence, with verified scope.</li>
                    <li>Room use, light, privacy and accessible operation.</li>
                    <li>
                      Claim status, contradictory evidence and superseded
                      revisions.
                    </li>
                  </ul>
                  <p>
                    The review schema supports governed knowledge records,
                    relationships and media provenance. It has not been
                    populated or activated in the connected database. No AI
                    adviser is introduced.
                  </p>
                  <Link href="/professionals/specifier-resources">
                    Existing specifier resources
                  </Link>
                </div>
              </div>
            </section>
          )}
          <footer className="js-footer">
            <details>
              <summary>
                Activity and review history ({store.events.length})
              </summary>
              {store.events.length ? (
                <ol>
                  {store.events.slice(0, 50).map((e, i) => (
                    <li key={`${e.at}-${i}`}>
                      <time>
                        {new Date(e.at).toLocaleString("en-GB", {
                          timeZone: "UTC",
                        })}{" "}
                        UTC
                      </time>{" "}
                      {e.event}
                    </li>
                  ))}
                </ol>
              ) : (
                <p>
                  No publication or review action has been recorded in this
                  workspace.
                </p>
              )}
            </details>
            <div className="js-actions">
              <button
                onClick={() =>
                  downloadJSON(store, "apex-studio-review-export.json")
                }
              >
                Export workspace records
              </button>
              {demo && (
                <button
                  onClick={() => {
                    if (
                      window.confirm(
                        "Reset this browser's review sandbox? Export any review work first.",
                      )
                    ) {
                      setStore({ ...empty, drafts: referenceDrafts() });
                      setSelected(referenceDrafts()[0].id);
                      setMessage(
                        "The local sandbox was reset. No business records were changed.",
                      );
                    }
                  }}
                >
                  Reset local sandbox
                </button>
              )}
              <Link href="/admin/posts">Existing Advice CMS</Link>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}

function DraftEditor({
  draft,
  topics,
  roles,
  busy,
  onSave,
  onReview,
}: {
  draft: Draft;
  topics: Topic[];
  roles: Role[];
  busy: boolean;
  onSave: (v: DraftFields) => void;
  onReview: (k: ReviewKind, n: string) => void;
}) {
  const [fields, setFields] = useState(draftInput(draft)),
    [note, setNote] = useState("");
  const changed = JSON.stringify(fields) !== JSON.stringify(draftInput(draft)),
    problems = approvalProblems({ ...draft, ...fields });
  const set = <K extends keyof DraftFields>(key: K, value: DraftFields[K]) =>
    setFields((f) => ({ ...f, [key]: value }));
  const similar = useMemo(
    () => similarTopics(fields.title, topics, fields.topicRef),
    [fields.title, fields.topicRef, topics],
  );
  return (
    <div className="js-editor">
      <div>
        <p className="js-kicker">
          {draft.articleRef} / Revision {draft.revision} / {draft.status}
        </p>
        <h2>Research, write, refine.</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(fields);
          }}
        >
          <Field label="Article title">
            <input
              value={fields.title}
              maxLength={160}
              onChange={(e) => set("title", e.target.value)}
              required
            />
          </Field>
          <Field label="Existing or proposed Advice slug">
            <input
              value={fields.slug}
              onChange={(e) => set("slug", e.target.value)}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              required
            />
          </Field>
          <Field label="Opening summary">
            <textarea
              rows={3}
              value={fields.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              required
            />
          </Field>
          <Field label="Reader need and distinct search intent">
            <textarea
              rows={3}
              value={fields.intent}
              onChange={(e) => set("intent", e.target.value)}
              required
            />
          </Field>
          <Field label="Article body, using ## chapter headings">
            <textarea
              className="js-body-editor"
              rows={20}
              value={fields.body}
              onChange={(e) => set("body", e.target.value)}
              required
            />
          </Field>
          <Field label="Primary source URLs, one per line">
            <textarea
              rows={4}
              value={fields.sourceUrls.join("\n")}
              onChange={(e) =>
                set("sourceUrls", e.target.value.split("\n").filter(Boolean))
              }
            />
          </Field>
          <Field label="Technical checks, limits and outstanding questions">
            <textarea
              rows={4}
              value={fields.technicalNotes}
              onChange={(e) => set("technicalNotes", e.target.value)}
            />
          </Field>
          <Field label="Approved source selection, pending rights review">
            <select
              value={fields.mediaSrc}
              onChange={(e) => {
                const media = mediaLibrary.find(
                  (m) => m.src === e.target.value,
                )!;
                setFields((f) => ({
                  ...f,
                  mediaSrc: media.src,
                  mediaKind: media.kind,
                  rightsConfirmed: false,
                  rightsNote: "",
                }));
              }}
            >
              {mediaLibrary.map((m) => (
                <option key={m.src} value={m.src}>
                  {m.label}
                </option>
              ))}
            </select>
          </Field>
          <label className="js-check">
            <input
              type="checkbox"
              checked={fields.intentReviewed}
              onChange={(e) => set("intentReviewed", e.target.checked)}
            />
            I reviewed existing Advice content and the technical guide for
            overlapping intent.
          </label>
          <label className="js-check">
            <input
              type="checkbox"
              checked={fields.rightsConfirmed}
              onChange={(e) => set("rightsConfirmed", e.target.checked)}
            />
            Media rights and the genuine or illustrative label have been checked
            for these uses.
          </label>
          <Field label="Rights evidence and any channel restrictions">
            <textarea
              rows={3}
              value={fields.rightsNote}
              onChange={(e) => set("rightsNote", e.target.value)}
            />
          </Field>
          <button
            className="js-primary"
            disabled={busy || !roles.includes("editor")}
            type="submit"
          >
            Save draft{changed ? " and clear earlier approvals" : ""}
          </button>
          <p className="js-small">
            No em dashes. Saved changes invalidate the prior revision’s reviews.
            Saving does not publish a page.
          </p>
        </form>
      </div>
      <aside>
        <h3>Editorial checkpoint</h3>
        {problems.length ? (
          <ul>
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : (
          <p>
            Evidence fields are complete. Named reviewers must still assess
            accuracy and quality.
          </p>
        )}
        <h3>Possible topic overlap</h3>
        {similar.length ? (
          <ul>
            {similar.map((s) => (
              <li key={s.topic.id}>{s.topic.title}</li>
            ))}
          </ul>
        ) : (
          <p>
            No close title match from the simple local check. This is not a
            search-demand or semantic duplication audit.
          </p>
        )}
        <p>
          Also check the existing apex heading, floor-length, measuring and care
          articles in <Link href="/advice">Advice</Link>.
        </p>
        <h3>Current-revision approvals</h3>
        {(["technical", "editorial", "publication"] as ReviewKind[]).map(
          (k) => (
            <p key={k}>
              {draft.reviews.some(
                (r) => r.kind === k && r.revision === draft.revision,
              )
                ? "Recorded"
                : "Pending"}
              : {k}
            </p>
          ),
        )}
        <Field label="Review note">
          <textarea
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What was checked, and what limitations remain?"
          />
        </Field>
        <div className="js-actions">
          {(["technical", "editorial", "publication"] as ReviewKind[]).map(
            (k) => (
              <button
                key={k}
                disabled={
                  busy ||
                  changed ||
                  !roles.includes(
                    k === "editorial"
                      ? "editor"
                      : k === "publication"
                        ? "publisher"
                        : "technical",
                  )
                }
                onClick={() => onReview(k, note)}
              >
                Record {k} review
              </button>
            ),
          )}
        </div>
        {changed && <p>Save changes before reviewing.</p>}
        <p>Publication remains disabled even when all reviews are present.</p>
        <details>
          <summary>Review notes</summary>
          {draft.reviews.map((r) => (
            <p key={r.kind}>
              <strong>
                {r.kind}, revision {r.revision}
              </strong>
              <br />
              {r.actor}: {r.note}
            </p>
          ))}
        </details>
        <Link href={COLLECTION_URL}>Open the five-story review edition ↗</Link>
      </aside>
    </div>
  );
}

function Creative({
  draft,
  notify,
}: {
  draft: Draft;
  notify: (s: string) => void;
}) {
  const story = useMemo(() => storyForDraft(draft), [draft]),
    [format, setFormat] = useState<Format>("portrait"),
    [channel, setChannel] = useState<Channel>("instagram"),
    [captionEdits, setCaptionEdits] = useState<Record<string, string>>({}),
    [renderedKey, setRenderedKey] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const pack = story ? socialPackage(story, channel) : undefined;
  const creativeKey = `${draft.id}:${draft.version}:${format}`,
    captionKey = `${draft.id}:${draft.version}:${channel}`;
  const caption = captionEdits[captionKey] ?? pack?.caption ?? "",
    rendered = renderedKey === creativeKey;
  useEffect(() => {
    let cancelled = false;
    if (story && canvas.current)
      drawPoster(canvas.current, story, format)
        .then(() => {
          if (!cancelled) setRenderedKey(creativeKey);
        })
        .catch((e) => {
          if (!cancelled) notify(errorText(e));
        });
    return () => {
      cancelled = true;
    };
  }, [story, format, notify, creativeKey]);
  if (!story)
    return (
      <p>
        This working draft does not yet have an approved visual story. Complete
        art direction before generating its campaign assets.
      </p>
    );
  return (
    <div>
      <h2>A recognisable Journal, in every format.</h2>
      <p>
        Review proofs only. Programmatic text and branding preserve spelling and
        layout. The complete source frame is retained so the window geometry is
        visible. Confirm rights and final platform presentation before use.
      </p>
      <div className="js-creative">
        <div>
          <Field label="Creative format">
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              {Object.entries(formats).map(([id, f]) => (
                <option key={id} value={id}>
                  {f.name}, {f.width} × {f.height}
                </option>
              ))}
            </select>
          </Field>
          <canvas
            ref={canvas}
            aria-label={`${formats[format].name} poster proof for ${story.title}`}
            role="img"
          />
          <button
            disabled={!rendered}
            onClick={async () => {
              try {
                downloadBlob(
                  await posterBlob(canvas.current!),
                  `${draft.articleRef}-r${draft.revision}-${format}-REVIEW.jpg`,
                );
              } catch (e) {
                notify(errorText(e));
              }
            }}
          >
            Download JPEG proof
          </button>
          <p>
            {story.hero.caption} This template is not an approved TikTok API
            creative.
          </p>
        </div>
        <div>
          <Field label="Channel">
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value as Channel)}
            >
              {channelSpecs.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Editable caption proof">
            <textarea
              rows={13}
              value={caption}
              onChange={(e) =>
                setCaptionEdits((v) => ({ ...v, [captionKey]: e.target.value }))
              }
            />
          </Field>
          <p>{pack?.instructions}</p>
          <p>
            <strong>Alt text:</strong> {pack?.accessibility}
          </p>
          <button
            disabled={caption.includes("\u2014")}
            onClick={() =>
              downloadJSON(
                {
                  ...pack,
                  caption,
                  articleRef: draft.articleRef,
                  revision: draft.revision,
                  status: "review-proof",
                  rightsConfirmed: draft.rightsConfirmed,
                },
                `${draft.articleRef}-${channel}-REVIEW.json`,
              )
            }
          >
            Export channel package
          </button>
          <button
            onClick={() =>
              downloadJSON(
                channels.map((c) => socialPackage(story, c)),
                `${draft.articleRef}-eight-channel-proofs.json`,
              )
            }
          >
            Export all eight channel briefs
          </button>
          <p className="js-small">
            Caption edits here are local proofs, not approved publication
            payloads. Export them for review. The platform receives nothing.
          </p>
          {pack?.videoOutline && (
            <ol>
              {pack.videoOutline.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ol>
          )}
          <a
            className="js-download"
            href={`/api/journal/package/${draft.articleRef}`}
          >
            Download reference campaign ZIP
          </a>
          <p className="js-small">
            The ZIP is the fixed reference edition, not this draft’s later
            edits. It contains five exact-size JPEGs, eight channel briefs, the
            article text and provenance notes.
          </p>
        </div>
      </div>
      <div className="js-study">
        <DressingComparison story={story} />
      </div>
    </div>
  );
}

function Calendar({
  draft,
  queue,
  busy,
  roles,
  plan,
  retry,
}: {
  draft: Draft;
  queue: QueueItem[];
  busy: boolean;
  roles: Role[];
  plan: (v: unknown) => void;
  retry: (id: string) => void;
}) {
  const [channel, setChannel] = useState<Channel>("pinterest"),
    [format, setFormat] = useState<Format>("pin"),
    [date, setDate] = useState(""),
    [campaign, setCampaign] = useState("launch");
  return (
    <div>
      <h2>Plan the moment. Approve the delivery.</h2>
      <p>
        No social scheduler is active. Slots remain blocked until the current
        article, creative, account and publication permissions are approved. A
        30-day review guard prevents accidental repetitive promotion on the same
        channel.
      </p>
      <form
        className="js-filters"
        onSubmit={(e) => {
          e.preventDefault();
          plan({ channel, format, campaign, scheduledAt: `${date}:00.000Z` });
        }}
      >
        <Field label="Channel">
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value as Channel)}
          >
            {channels.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Format">
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as Format)}
          >
            {Object.keys(formats).map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </Field>
        <Field label="Planned time, UTC">
          <input
            type="datetime-local"
            step="60"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </Field>
        <Field label="Campaign">
          <input
            value={campaign}
            pattern="[a-z0-9-]{1,60}"
            onChange={(e) => setCampaign(e.target.value)}
            required
          />
        </Field>
        <button disabled={busy || !roles.includes("editor")}>
          Plan an internal slot
        </button>
      </form>
      <h3>Calendar and delivery history</h3>
      {queue.length ? (
        queue.map((q) => (
          <article className="js-slot" key={q.id}>
            <strong>
              {q.articleRef} / {q.channel} / {q.format}
            </strong>
            <p>
              {q.scheduledAt} / {q.state}
            </p>
            <p>{q.reason}</p>
            <small>
              External attempts: {q.attempts}.{" "}
              {q.externalUrl ? (
                <a href={q.externalUrl}>Provider record</a>
              ) : (
                "No provider delivery record."
              )}
            </small>
            <button onClick={() => retry(q.id)}>Check retry eligibility</button>
            {q.revision !== draft.revision && q.draftId === draft.id && (
              <p>
                This slot refers to an earlier revision. Re-review before any
                delivery.
              </p>
            )}
          </article>
        ))
      ) : (
        <p>No slots planned. No posts delivered.</p>
      )}
    </div>
  );
}

function Insights({
  metrics,
  busy,
  roles,
  record,
}: {
  metrics: Metric[];
  busy: boolean;
  roles: Role[];
  record: (m: Metric) => void;
}) {
  const [source, setSource] = useState("search-console");
  return (
    <section>
      <h2>Evidence before expansion.</h2>
      <p>
        No analytics account is connected to this studio. Missing values mean
        unavailable, not zero. Search impressions, optional analytics visits and
        actual business enquiries are different measures and must not be added
        together.
      </p>
      <div className="js-stats">
        <div>
          <strong>Unavailable</strong>
          <span>search impressions</span>
        </div>
        <div>
          <strong>Unavailable</strong>
          <span>social engagement</span>
        </div>
        <div>
          <strong>Unavailable</strong>
          <span>attributed enquiries</span>
        </div>
      </div>
      <details>
        <summary>Record an aggregate evidence extract</summary>
        <p>
          No customer names, email addresses, phone numbers or enquiry text. Do
          not sum overlapping exports or treat these notes as a dashboard
          reconciliation.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const n = (k: string) =>
              !f.has(k) || f.get(k) === "" ? null : Number(f.get(k));
            record({
              articleRef: String(f.get("articleRef")),
              source,
              from: String(f.get("from")),
              to: String(f.get("to")),
              impressions: n("impressions"),
              organicClicks: n("organicClicks"),
              socialEngagements: n("socialEngagements"),
              referralVisits: n("referralVisits"),
              enquiries: n("enquiries"),
              evidence: String(f.get("evidence")),
              coverage: String(f.get("coverage")),
            });
          }}
        >
          <div className="js-filters">
            <Field label="Article reference">
              <select name="articleRef">
                {journalStories.map((s) => (
                  <option key={s.id}>{s.id}</option>
                ))}
              </select>
            </Field>
            <Field label="Evidence source">
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
              >
                {[
                  "search-console",
                  "ga4",
                  "platform-export",
                  "business-register",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="From">
              <input type="date" name="from" required />
            </Field>
            <Field label="To">
              <input type="date" name="to" required />
            </Field>
            {[
              "impressions",
              "organicClicks",
              "socialEngagements",
              "referralVisits",
              "enquiries",
            ].map((k) => (
              <Field key={k} label={k.replace(/([A-Z])/g, " $1")}>
                <input
                  type="number"
                  min="0"
                  step="1"
                  name={k}
                  disabled={k === "enquiries" && source !== "business-register"}
                />
              </Field>
            ))}
          </div>
          <Field label="Export reference or aggregate report link">
            <input name="evidence" minLength={10} required />
          </Field>
          <Field label="Coverage, consent, bot filtering and attribution limits">
            <textarea name="coverage" minLength={10} required />
          </Field>
          <button disabled={busy || !roles.includes("editor")}>
            Record evidence extract
          </button>
        </form>
      </details>
      {metrics.length ? (
        <div className="js-metrics">
          {metrics.map((m, i) => (
            <article key={i}>
              <h3>
                {m.articleRef} / {m.source}
              </h3>
              <p>
                {m.from} to {m.to}
              </p>
              <dl>
                {(
                  [
                    "impressions",
                    "organicClicks",
                    "socialEngagements",
                    "referralVisits",
                    "enquiries",
                  ] as const
                ).map((k) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{m[k] ?? "Unavailable"}</dd>
                  </div>
                ))}
              </dl>
              <p>{m.coverage}</p>
              <p>Evidence: {m.evidence}</p>
            </article>
          ))}
        </div>
      ) : (
        <p>
          No historical evidence has been imported. No traffic, engagement or
          enquiry claim is being made.
        </p>
      )}
      <h3>Enquiry attribution</h3>
      <p>
        Article links use channel-specific UTM parameters. A recognised article
        and source can carry into the existing architectural enquiry email when
        the customer follows its consultation link. This is an explicit journey
        reference, not cross-device tracking or proof that an article caused a
        sale.
      </p>
      <h3>Use results carefully</h3>
      <p>
        Compare useful reading, qualified enquiries and editorial feedback over
        a meaningful period. Refresh an existing story before commissioning a
        near-duplicate. Do not prioritise a topic from a missing or unverified
        measurement.
      </p>
    </section>
  );
}
