// Original schematic studies. Coordinates are illustrative, never setting-out dimensions.
export const phaseTwoOutlines: Record<string, string> = {
  trapezoidal: "M45 150V25L255 65V150Z",
  circular: "M220 85A70 70 0 1 1 80 85A70 70 0 1 1 220 85Z",
  "half-moon": "M55 125A95 95 0 0 1 245 125Z",
  polygonal: "M60 150V65L100 20H200L240 65V150Z",
  sawtooth: "M35 80H265V150H35Z",
  mezzanine: "M95 18H230V150H95Z",
  clerestory: "M35 25H265V65H35Z",
  "industrial-conversion": "M30 25H95V150H30ZM117 25H182V150H117ZM205 25H270V150H205Z",
  penthouse: "M25 30H275V150H25Z",
  "split-level": "M35 25H265V155H155V120H35Z",
  courtyard: "M25 35L105 60H195L275 35V135L195 155H105L25 135Z",
  orangery: "M35 65H265V150H35Z",
  "glass-box-extension": "M35 150V45L95 20H250V125L190 150Z",
  "retractable-glass-wall": "M25 35H275V150H25Z",
  "pivot-door": "M65 18H235V150H65Z",
  bow: "M30 145V45Q150 15 270 45V145Q150 115 30 145Z",
  "oversized-bay": "M25 45L90 70H210L275 45V130L210 155H90L25 130Z",
  palladian: "M30 150V75H95V65A55 50 0 0 1 205 65V75H270V150Z",
  "georgian-sash": "M65 20H235V150H65Z",
  dormer: "M85 150V60H215V150Z",
};
export function isPhaseTwoGeometry(kind: string) { return Object.hasOwn(phaseTwoOutlines, kind); }
