"use client";
import { useState } from "react";
import Link from "next/link";
import {
  windowCatalogue,
  type WindowFamily,
} from "@/lib/architectural-windows/catalogue";
import WindowGeometry from "./WindowGeometry";

export default function WindowDirectory() {
  const [filter, setFilter] = useState<WindowFamily | "All">("All");
  const visible = windowCatalogue.filter(
    (item) => filter === "All" || item.family.includes(filter),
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
      <div
        className="aw-filters"
        role="group"
        aria-label="Filter window families"
      >
        {(["All", "Shaped", "Tall", "Wide", "Curved"] as const).map(
          (family) => (
            <button
              type="button"
              key={family}
              aria-pressed={filter === family}
              onClick={() => setFilter(family)}
            >
              {family}
            </button>
          ),
        )}
      </div>
      <p className="aw-result" aria-live="polite">
        {visible.length} window types · Illustrative geometry, not installation
        drawings
      </p>
      <div className="aw-directory-grid">
        {windowCatalogue.map((item) => (
          <article
            key={item.id}
            hidden={filter !== "All" && !item.family.includes(filter)}
          >
            <WindowGeometry kind={item.geometry} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.forthcoming && <small>Dedicated guide in preparation</small>}
            <Link className="aw-text-link" href={item.href}>
              {item.linkLabel || `Explore ${item.title.toLowerCase()} curtains`}{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
