"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { directoryPhotography } from "@/lib/architectural-windows/photography";
import {
  windowCatalogue,
  type WindowFamily,
} from "@/lib/architectural-windows/catalogue";
import WindowGeometry from "./DirectoryGeometry";

export default function WindowDirectory({ initialFamily = "All" }: { initialFamily?: WindowFamily | "All" }) {
  const [filter, setFilter] = useState<WindowFamily | "All">(initialFamily);
  const [query, setQuery] = useState("");
  const normalise = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const terms = normalise(query).trim().split(/\s+/).filter(Boolean);
  const matches = (item: typeof windowCatalogue[number]) =>
    (filter === "All" || item.family.includes(filter)) &&
    terms.every(term => normalise(`${item.title} ${item.id.replaceAll("-", " ")} ${item.description} ${item.family.join(" ")} window windows curtain curtains`).includes(term));
  const visible = windowCatalogue.filter(
    matches,
  );
  return (
    <section
      className="aw-directory aw-wrap"
      id="window-directory"
      aria-labelledby="directory-title"
    >
      <div className="aw-section-heading">
        <div>
          <p className="aw-kicker">Find your architecture</p>
          <h2 id="directory-title">
            A shape. A scale.
            <br />
            <em>A starting point.</em>
          </h2>
        </div>
        <p>
          Choose the glazing that feels closest to yours. A window can belong to
          more than one family.
        </p>
      </div>
      <div className="aw-directory-search">
        <label htmlFor="window-type-search">Find a window type</label>
        <input id="window-type-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try circular, mezzanine or bay…" aria-controls="architectural-window-results" />
        {query && <button type="button" onClick={() => setQuery("")}>Clear search</button>}
      </div>
      <div
        className="aw-filters"
        role="group"
        aria-label="Filter window families"
      >
        {(["All", "Shaped", "Tall", "Wide", "Curved", "Heritage", "Spaces"] as const).map(
          (family) => (
            <button
              type="button"
              key={family}
              aria-pressed={filter === family}
              onClick={() => setFilter(family)}
            >
              {{ All: "All windows", Shaped: "Shaped & Geometric", Tall: "Tall & Multi-Level", Wide: "Wide & Expansive", Curved: "Curved & Multi-Angle", Heritage: "Heritage & Period", Spaces: "Architectural Spaces" }[family]}
            </button>
          ),
        )}
      </div>
      <p className="aw-result" aria-live="polite">
        {visible.length} window types · Illustrative geometry, not installation
        drawings
      </p>
      {visible.length === 0 && <p className="aw-search-empty">No matching window types. Try a broader term or choose All windows.</p>}
      <div className="aw-directory-grid" id="architectural-window-results">
        {windowCatalogue.map((item) => (
          <article
            key={item.id}
            hidden={!matches(item)}
          >
            <Link className="aw-window-card" href={item.href} prefetch={false}>
              <div className="aw-card-photo">
                <Image
                  src={directoryPhotography[item.id].src}
                  alt={directoryPhotography[item.id].alt}
                  width={768}
                  height={512}
                  style={{ objectPosition: directoryPhotography[item.id].position }}
                  sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw"
                />
                <span>{directoryPhotography[item.id].label}</span>
              </div>
              <div className="aw-card-body">
                <div className="aw-card-sketch">
                  <WindowGeometry kind={item.geometry} />
                </div>
                <p className="aw-kicker">{item.family.join(" / ")}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.forthcoming && (
                  <small>Dedicated guide in preparation</small>
                )}
                <span className="aw-text-link">
                  {item.linkLabel ||
                    `Explore ${item.title.toLowerCase()} curtains`}{" "}
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
