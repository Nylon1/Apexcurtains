import { useId } from "react";
import type { WindowGeometry as Geometry } from "@/lib/architectural-windows/catalogue";
import { isPhaseTwoGeometry } from "@/lib/architectural-windows/phase-two-geometry";
import PhaseTwoGeometry from "./PhaseTwoGeometry";

// Original architectural studies, never product CAD or project setting-out.
export default function WindowGeometry({
  kind,
  position = "open",
}: {
  kind: Geometry;
  position?: "open" | "closed" | "single";
}) {
  const id = useId().replace(/:/g, "");
  if (isPhaseTwoGeometry(kind)) return <PhaseTwoGeometry kind={kind} position={position} />;
  const shapes: Record<string, string> = {
    apex: "M45 150V72L150 15L255 72V150Z",
    triangle: "M45 150L255 20V150Z",
    slope: "M40 150V70L260 25V150Z",
    arch: "M70 150V80A80 65 0 0 1 230 80V150Z",
    gothic: "M75 150V85Q75 43 150 15Q225 43 225 85V150Z",
    tall: "M105 12H195V150H105Z",
    triple: "M115 8H185V150H115Z",
    atrium: "M65 150V60L150 22L235 60V150Z",
    stair: "M115 15H205V150H115Z",
    wide: "M20 55H280V145H20Z",
    oversized: "M45 15H255V150H45Z",
    facade: "M35 15H265V150H35Z",
    curve: "M25 150V55Q150 -8 275 55V150Q150 92 25 150Z",
    corner: "M30 20L150 55L270 20V125L150 160L30 125Z",
    wrap: "M20 25L85 50H215L280 25V130L215 155H85L20 130Z",
  };
  const shaped = ["apex", "triangle", "slope"].includes(kind);
  const narrow = ["tall", "triple", "stair"].includes(kind);
  const left = narrow ? (kind === "triple" ? 110 : 100) : 25;
  const right = narrow ? (kind === "triple" ? 190 : 210) : 275;
  const curtainTop =
    kind === "atrium" ? 65 : kind === "curve" ? 50 : kind === "wide" ? 50 : 18;
  return (
    <svg
      viewBox="0 0 300 180"
      aria-hidden="true"
      focusable="false"
      className="aw-window-icon"
    >
      <defs>
        <linearGradient id={`${id}-glass`} x2="0.9" y2="1">
          <stop stopColor="#dae8e4" />
          <stop offset="1" stopColor="#95afb2" />
        </linearGradient>
        <linearGradient id={`${id}-cloth`}>
          <stop stopColor="#b8a589" />
          <stop offset="0.5" stopColor="#e6d8c3" />
          <stop offset="1" stopColor="#ad987d" />
        </linearGradient>
        <pattern
          id={`${id}-folds`}
          width="10"
          height="180"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="180" fill={`url(#${id}-cloth)`} />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <path d={shapes[kind]} />
        </clipPath>
      </defs>
      <path d="M10 162H290M20 170H280" stroke="#d5cdbc" strokeWidth="1" />
      <path
        d={shapes[kind]}
        fill={`url(#${id}-glass)`}
        stroke="#45615e"
        strokeWidth="2"
      />
      <g
        clipPath={`url(#${id}-clip)`}
        fill="none"
        stroke="#5a7470"
        strokeWidth="1.5"
      >
        {kind === "curve" ? (
          <path d="M65 35V160M105 24V160M150 20V160M195 24V160M235 35V160M25 100Q150 40 275 100" />
        ) : kind === "corner" ? (
          <path d="M150 55V160M30 72L150 108L270 72M90 37V143M210 37V143" />
        ) : kind === "wrap" ? (
          <path d="M85 50V155M215 50V155M150 50V155M20 78L85 103H215L280 78" />
        ) : (
          <path
            d={
              kind === "wide"
                ? "M70 55V145M125 55V145M180 55V145M235 55V145"
                : kind === "facade"
                  ? "M80 15V150M125 15V150M175 15V150M220 15V150M35 60H265M35 105H265"
                  : kind === "triple"
                    ? "M150 8V150M115 55H185M115 103H185"
                    : kind === "atrium"
                      ? "M65 60H235M65 105H235M105 40V150M150 22V150M195 40V150"
                      : kind === "gothic"
                        ? "M150 15V150M75 90H225M112 60V150M188 60V150M112 60Q150 33 188 60"
                        : "M150 5V150M40 92H260"
            }
          />
        )}
        <path
          d="M-20 155L240 -10M80 180L320 15"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="12"
        />
        {position === "closed" && !["arch", "gothic"].includes(kind) && (
          <rect
            x="0"
            y={kind === "atrium" ? 65 : 0}
            width="300"
            height="165"
            fill={`url(#${id}-folds)`}
            stroke="none"
          />
        )}
      </g>
      {position === "closed" && ["arch", "gothic"].includes(kind) && (
        <rect
          x="25"
          y="18"
          width="250"
          height="135"
          fill={`url(#${id}-folds)`}
        />
      )}
      {position !== "closed" && (
        <g fill={`url(#${id}-folds)`} stroke="#a79377" strokeWidth="0.6">
          {shaped ? (
            <>
              <path d="M45 72L150 15Q105 90 70 120L65 150H40Z" />
              <path d="M150 15L255 72L260 150H235L230 120Q195 90 150 15Z" />
            </>
          ) : (
            <>
              <path
                d={`M${left} ${curtainTop}h${position === "single" ? 42 : 22}l-5 ${153 - curtainTop}h-${position === "single" ? 37 : 17}Z`}
              />
              {position === "open" && (
                <path
                  d={`M${right - 22} ${curtainTop}h22v${153 - curtainTop}h-17Z`}
                />
              )}
            </>
          )}
        </g>
      )}
      {kind === "triple" && (
        <g fill="none" stroke="#66756b" strokeWidth="4">
          <path d="M40 55H100M40 103H100" />
          <path d="M40 55V42H100M40 103V90H100" strokeWidth="1" />
        </g>
      )}
      {kind === "atrium" && (
        <g fill="none" stroke="#66756b" strokeWidth="3">
          <path d="M25 65L150 8L275 65M20 105H60M240 105H280" />
          <path d="M25 105V85H60M240 85H275V105" strokeWidth="1" />
        </g>
      )}
      {kind === "stair" && (
        <g fill="none" stroke="#536d65">
          <path d="M20 160V140H40V120H60V100H80V80H100" strokeWidth="3" />
          <path d="M20 115L100 35M35 105V130M65 75V100" strokeWidth="2" />
        </g>
      )}
      {kind === "facade" && (
        <path d="M15 12V154M285 12V154" stroke="#a29b8d" strokeWidth="9" />
      )}
      {!shaped && (
        <path
          d={
            kind === "curve"
              ? "M20 45Q150 -18 280 45"
              : kind === "corner"
                ? "M25 15L150 50L275 15"
                : kind === "wrap"
                  ? "M15 20L85 45H215L285 20"
                  : `M${left - 5} ${curtainTop - 5}H${right + 5}`
          }
          stroke="#425c51"
          strokeWidth="3"
          fill="none"
        />
      )}
    </svg>
  );
}
