"use client";
import { useId, useState } from "react";

const positions = {
  open: {
    label: "Open · two stacks",
    description:
      "Two end stacks retain fabric at both sides. Their finished size depends on the heading, fullness, lining and available wall space.",
  },
  closed: {
    label: "Closed · centre meet",
    description:
      "Two panels meet along the curved route. The meeting detail, side returns and floor clearance need to be agreed to manage light gaps.",
  },
  single: {
    label: "Open · one stack",
    description:
      "A one-way draw places the fabric at one end. Check that the larger single stack leaves doors, handles and circulation usable.",
  },
};
export default function CurvePlan() {
  const [position, setPosition] = useState<keyof typeof positions>("open");
  const id = useId();
  return (
    <div className="aw-plan">
      <div
        className="aw-filters"
        role="group"
        aria-label="Explore curtain positions"
      >
        {Object.entries(positions).map(([key, item]) => (
          <button
            key={key}
            type="button"
            aria-pressed={position === key}
            onClick={() => setPosition(key as keyof typeof positions)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 600 340"
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
      >
        <title
          id={`${id}-title`}
        >{`Curved glazing and curtain track in plan: ${positions[position].label}`}</title>
        <desc id={`${id}-desc`}>
          Blue is the glazing, a dark line is the track, and bronze folds are
          the curtain. The route curves horizontally around the room. This is an
          illustration without project dimensions.
        </desc>
        <path
          d="M40 225Q300 -30 560 225"
          fill="none"
          stroke="#99b5bd"
          strokeWidth="13"
        />
        <path
          d="M60 245Q300 15 540 245"
          fill="none"
          stroke="#24352e"
          strokeWidth="4"
        />
        {Array.from({ length: 49 }, (_, i) => {
          const t = i / 48;
          const x = 60 + 480 * t;
          const y =
            (1 - t) * (1 - t) * 245 + 2 * (1 - t) * t * 15 + t * t * 245;
          const present =
            position === "closed" ||
            (position === "open" ? i < 9 || i > 39 : i < 17);
          return present ? (
            <path
              key={i}
              d={`M${x - 4} ${y - 6}q8 -8 8 5t8 5`}
              fill="none"
              stroke="#9d805d"
              strokeWidth="7"
              strokeLinecap="round"
            />
          ) : null;
        })}
        <g fill="none" stroke="#536057" strokeWidth="1.5">
          <path d="M300 97V42H385" />
          <path d="M300 131V210H380" />
          <path d="M70 250V288H170" />
        </g>
        <g className="aw-drawing-labels" fill="#24352e" fontSize="16">
          <text x="395" y="47">
            Glazing
          </text>
          <text x="390" y="215">
            Track route
          </text>
          <text x="180" y="293">
            Fabric at the room side
          </text>
          <text x="30" y="325" fontSize="13">
            PLAN / LOOKING DOWN · NOT TO SCALE
          </text>
        </g>
        <g className="aw-drawing-numbers" fill="#24352e" fontSize="26">
          <text x="315" y="85">
            1
          </text>
          <text x="315" y="175">
            2
          </text>
          <text x="75" y="280">
            3
          </text>
        </g>
      </svg>
      <ol className="aw-drawing-key">
        <li>Glazing</li>
        <li>Track route</li>
        <li>Fabric at the room side</li>
      </ol>
      <p className="aw-plan-description" aria-live="polite">
        {positions[position].description}
      </p>
      <p className="aw-caption">
        Illustrative guidance. Curve, clearance, stack size and opening
        arrangements require a measured project assessment.
      </p>
    </div>
  );
}
