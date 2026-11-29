import type { WindowGeometry as Geometry } from "@/lib/architectural-windows/catalogue";

// Decorative directory drawings; the adjacent heading provides the accessible name.
export default function WindowGeometry({ kind }: { kind: Geometry }) {
  const shapes: Record<Geometry, string> = {
    apex: "M30 110V55L100 10L170 55V110Z",
    triangle: "M30 110L170 10V110Z",
    slope: "M30 110V60L170 15V110Z",
    arch: "M45 110V58A55 48 0 0 1 155 58V110Z",
    gothic: "M48 110V65Q48 30 100 10Q152 30 152 65V110Z",
    tall: "M65 10H135V110H65Z",
    triple: "M72 5H128V115H72Z",
    atrium: "M50 110V30L100 10L150 30V110Z",
    stair: "M55 110V10H145V110Z",
    wide: "M15 35H185V110H15Z",
    facade: "M20 10H180V110H20Z",
    curve: "M20 110V40Q100 -5 180 40V110Q100 65 20 110Z",
    corner: "M20 20L100 50L180 20V90L100 120L20 90Z",
    wrap: "M15 25L70 45H130L185 25V95L130 115H70L15 95Z",
  };
  return (
    <svg
      viewBox="0 0 200 130"
      aria-hidden="true"
      focusable="false"
      className="aw-window-icon"
    >
      <path
        d={shapes[kind]}
        fill="#b6c8ca"
        stroke="#4e6669"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {kind === "curve" ? (
        <path d="M60 23V90M100 18V85M140 23V90" />
      ) : kind === "corner" ? (
        <path d="M100 50V120M20 55L100 85L180 55" />
      ) : kind === "wrap" ? (
        <path d="M70 45V115M130 45V115M15 60L70 80H130L185 60" />
      ) : (
        <path
          d={
            kind === "triangle"
              ? "M100 60V110M65 85H170"
              : kind === "wide" || kind === "facade"
                ? "M60 35V110M100 35V110M140 35V110M20 70H180"
                : kind === "triple"
                  ? "M72 40H128M72 78H128M100 5V115"
                  : kind === "tall"
                    ? "M65 60H135M100 10V110"
                    : "M100 25V110M48 65H152"
          }
        />
      )}
      {kind === "stair" && (
        <path d="M25 120V100H50V80H75V60H100" strokeWidth="4" />
      )}
    </svg>
  );
}
