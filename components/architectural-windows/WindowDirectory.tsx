"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { directoryPhotography } from "@/lib/architectural-windows/photography";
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
