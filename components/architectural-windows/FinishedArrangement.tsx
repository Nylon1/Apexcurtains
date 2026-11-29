"use client";
import { useState } from "react";
import WindowGeometry from "./WindowGeometry";
import type { WindowGeometry as Geometry } from "@/lib/architectural-windows/catalogue";

export default function FinishedArrangement({
  kind,
  notes,
  single = true,
}: {
  kind: Geometry;
  notes: [string, string, string];
  single?: boolean;
}) {
  const [position, setPosition] = useState<"open" | "closed" | "single">(
    "open",
  );
  const choices = [
    { id: "open", label: "Open · paired stacks" },
    { id: "closed", label: "Closed · coverage" },
    ...(single ? [{ id: "single", label: "Open · one stack" }] : []),
  ];
  return (
    <div className="aw-finished">
      <p className="aw-kicker">The room-side view</p>
      <div
        className="aw-filters"
        role="group"
        aria-label="Explore finished curtain arrangements"
      >
        {choices.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={position === item.id}
            onClick={() => setPosition(item.id as typeof position)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <figure
        aria-label={`Illustrative ${kind} glazing, curtains ${position === "closed" ? "closed" : position === "single" ? "stacked at one side" : "stacked at both sides"}`}
      >
        <WindowGeometry kind={kind} position={position} />
        <figcaption>
          Illustrative room-side study · not a surveyed design or a prediction
          of fabric stack size.
        </figcaption>
      </figure>
      <p aria-live="polite">
        {notes[position === "open" ? 0 : position === "closed" ? 1 : 2]}
      </p>
    </div>
  );
}
