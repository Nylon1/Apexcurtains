"use client";
import Image from "next/image";
import Link from "next/link";
import { journalStories, articlePath } from "@/lib/journal/content";
import { channelSpecs } from "@/lib/journal/social";
import { editorialOverview } from "@/lib/journal/overview";
import production from "@/lib/journal/creative-inventory.json";
import launchProduction from "@/lib/journal/r03-creative-inventory.json";
import type { Draft, QueueItem, Metric } from "@/lib/journal/model";
import type { Topic } from "@/lib/journal/topics";
export default function StudioOverview({
  drafts,
  topics,
  queue,
  metrics,
  available,
  navigate,
}: {
  drafts: Draft[];
  topics: Topic[];
  queue: QueueItem[];
  metrics: Metric[];
  available: boolean;
  navigate: (
    panel:
      "Topics" | "Drafts" | "Creative" | "Calendar" | "Channels" | "Insights",
  ) => void;
}) {
  const s = editorialOverview(drafts, topics, queue, metrics),
    value = (n: number) => (available ? n : "Unavailable");
  return (
    <section className="js-operation">
      <div className="js-operation-lead">
        <div>
            <p className="js-kicker">R03 / Editorial operations</p>
          <h2>A clear view of the work ahead.</h2>
          <p>
            Research, editorial judgment and a deliberate visual standard. This
            view describes the reference programme and the records loaded in
            this workspace, not the whole business.
          </p>
          <div className="js-operation-lead-counts">
            <div>
              <strong>{value(s.research)}</strong>
              <span>launch briefs awaiting research</span>
            </div>
            <div>
              <strong>{value(s.awaitingReview)}</strong>
              <span>drafts awaiting review</span>
            </div>
            <div>
              <strong>{production.proofs+launchProduction.proofs}</strong>
              <span>generated review creative proofs</span>
            </div>
          </div>
        </div>
        <figure>
          <Image
            src="/projects/portfolio/jesmond-detail-3.webp"
            width={1500}
            height={2000}
            alt="Genuine Jesmond curtain detail, showing the folds and matching tieback"
            sizes="(max-width:900px) 90vw, 35vw"
          />
          <figcaption>Jesmond / Genuine Apex installation detail</figcaption>
        </figure>
      </div>
      <div className="js-ops-grid">
        <section className="js-pipeline">
          <div className="js-section-label">
            <p className="js-kicker">Editorial pipeline</p>
            <span>25-article launch programme</span>
          </div>
          <h3>From a useful question to a considered story.</h3>
          <div className="js-pipeline-stages">
            {[
              {
                n: s.research,
                label: "Research needed",
                detail: "Briefs without a sourced working draft",
                panel: "Topics" as const,
              },
              {
                n: s.drafts,
                label: "Working drafts",
                detail: "Records loaded in this workspace",
                panel: "Drafts" as const,
              },
              {
                n: s.awaitingReview,
                label: "Awaiting review",
                detail: "At least one current-revision review pending",
                panel: "Drafts" as const,
              },
              {
                n: s.approved,
                label: "Reviews recorded",
                detail: "All three reviews on the current revision",
                panel: "Drafts" as const,
              },
            ].map((stage) => (
              <button key={stage.label} onClick={() => navigate(stage.panel)}>
                <strong>{value(stage.n)}</strong>
                <span>{stage.label}</span>
                <small>{stage.detail}</small>
              </button>
            ))}
          </div>
          <p className="js-small">
            Stages describe different checkpoints and are not additive. The
            wider 2,500-topic register contains candidate opportunities, not
            commissioned articles.
          </p>
        </section>
        <section className="js-approval-board">
          <p className="js-kicker">Approval status</p>
          <h3>Evidence before an issue.</h3>
          {[
            { label: "Technical review", n: s.technical },
            { label: "Editorial review", n: s.editorial },
            { label: "Publication review", n: s.publication },
          ].map((r) => (
            <div className="js-approval-line" key={r.label}>
              <div>
                <span>{r.label}</span>
                <strong>
                  {available ? `${r.n} / ${s.drafts}` : "Unavailable"}
                </strong>
              </div>
              <div className="js-approval-track" aria-hidden="true">
                <span
                  style={{
                    width:
                      available && s.drafts
                        ? `${(r.n / s.drafts) * 100}%`
                        : "0%",
                  }}
                />
              </div>
            </div>
          ))}
          <p>
            Sandbox reviews are simulations. Saving changed content clears
            earlier reviews. Website and social publication remain disabled.
          </p>
          <button onClick={() => navigate("Drafts")}>
            Open the review queue
          </button>
        </section>
        <section className="js-production-board">
          <p className="js-kicker">Creative production</p>
          <h3>Five ideas. Five formats. One visual standard.</h3>
          <div className="js-production-total">
            <strong>{production.proofs+launchProduction.proofs}</strong>
            <p>
              Review proof files generated
              <br />
              across {production.articles.length+launchProduction.articles.length} articles
            </p>
          </div>
          <p>
            Editorial cover, education, comparison, detail study and
            question-led discovery. Reference proofs are not approved publishing
            assets or exports of later draft edits.
          </p>
          <button onClick={() => navigate("Creative")}>
            Open the creative studio
          </button>
        </section>
        <section className="js-calendar-board">
          <p className="js-kicker">Publishing calendar</p>
          <h3>
            {available && s.next
              ? "An internal slot, awaiting clearance."
              : "No external publishing is scheduled."}
          </h3>
          <dl>
            <div>
              <dt>Internal slots recorded</dt>
              <dd>{value(s.slots)}</dd>
            </div>
            <div>
              <dt>Blocked or requiring reconciliation</dt>
              <dd>{value(s.blocked)}</dd>
            </div>
            <div>
              <dt>Provider-confirmed records here</dt>
              <dd>{value(s.delivered)}</dd>
            </div>
          </dl>
          {available && s.next && (
            <p>
              {s.next.articleRef} / {s.next.channel}
              <br />
              <time>{s.next.scheduledAt}</time>
              <br />
              {s.next.state}
            </p>
          )}
          <button onClick={() => navigate("Calendar")}>
            Review internal plans
          </button>
        </section>
      </div>
      <section className="js-distribution-board">
        <div>
          <p className="js-kicker">Channel distribution</p>
          <h3>Eight researched routes. No connected accounts.</h3>
          <p>
            Manual briefs are available. Eligibility, permissions, rights and
            publication authorisation still need confirmation. This is not a
            report of Apex’s existing social accounts.
          </p>
          <button onClick={() => navigate("Channels")}>
            Review channel requirements
          </button>
        </div>
        <ul>
          {channelSpecs.map((c) => (
            <li key={c.id}>
              <strong>{c.name}</strong>
              <span>{c.id === "tiktok" ? "Manual first" : "Disconnected"}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="js-attribution-board">
        <div>
          <p className="js-kicker">Performance and enquiry attribution</p>
          <h3>Measure the response when evidence exists.</h3>
          <p>
            {available
              ? `${s.evidence} aggregate evidence extracts recorded in this workspace.`
              : "The private evidence store could not be read."}{" "}
            Search traffic, social engagement and actual business enquiries
            remain separate measures.
          </p>
          <button onClick={() => navigate("Insights")}>
            Open evidence and attribution
          </button>
        </div>
        <dl>
          <div>
            <dt>Search performance</dt>
            <dd>Not connected</dd>
          </div>
          <div>
            <dt>Social engagement</dt>
            <dd>Not connected</dd>
          </div>
          <div>
            <dt>Article-to-enquiry context</dt>
            <dd>Allowlisted link reference</dd>
          </div>
          <div>
            <dt>Enquiry-to-order conversion</dt>
            <dd>Not established</dd>
          </div>
        </dl>
      </section>
      <div className="js-reference-shelf">
        <h3>The {journalStories.length} launch stories</h3>
        {journalStories.map((story) => (
          <Link
            className="js-story-link"
            key={story.id}
            href={articlePath(story)}
          >
            <Image src={story.hero.src} width={120} height={90} alt="" />
            <span>
              <small>
                {story.id} / {story.windowId}
              </small>
              <strong>{story.title}</strong>
              <small>
                {story.hero.kind === "concept"
                  ? "Illustrative architectural concept"
                  : "Genuine Apex hero photograph"}
              </small>
            </span>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
