import type { WindowEntry } from "./catalogue";

export const phaseTwoCatalogue = [
  { id: "trapezoidal", title: "Trapezoidal", family: ["Shaped"], geometry: "trapezoidal", description: "Unequal jamb heights, a sloping head and level-track alternatives.", href: "/trapezoidal-window-curtains" },
  { id: "circular", title: "Circular", family: ["Shaped"], geometry: "circular", description: "Full-circle glazing, exposed features and rectangular curtain coverage.", href: "/circular-window-curtains" },
  { id: "half-moon", title: "Half-moon", family: ["Shaped", "Heritage"], geometry: "half-moon", description: "Semicircular fanlights and a deliberate choice about upper light.", href: "/half-moon-window-curtains" },
  { id: "polygonal", title: "Polygonal", family: ["Shaped"], geometry: "polygonal", description: "Straight-sided feature windows with several changes of outline.", href: "/polygonal-window-curtains" },
  { id: "sawtooth", title: "Sawtooth", family: ["Shaped", "Spaces"], geometry: "sawtooth", description: "Northlight roof forms and separate curtain plans for façade glazing.", href: "/sawtooth-window-curtains" },
  { id: "mezzanine", title: "Mezzanine", family: ["Tall", "Spaces"], geometry: "mezzanine", description: "One glazed elevation seen from a room and an upper gallery.", href: "/mezzanine-window-curtains" },
  { id: "clerestory", title: "Clerestory", family: ["Tall", "Wide"], geometry: "clerestory", description: "High horizontal windows, daylight and accessible operation.", href: "/clerestory-window-curtains" },
  { id: "industrial-conversion", title: "Industrial conversion", family: ["Tall", "Heritage", "Spaces"], geometry: "industrial-conversion", description: "Factory window rhythms, retained structure and heavy curtains.", href: "/industrial-conversion-window-curtains" },
  { id: "penthouse", title: "Penthouse", family: ["Wide", "Spaces"], geometry: "penthouse", description: "Elevated views, terrace doors and practical installation logistics.", href: "/penthouse-window-curtains" },
  { id: "split-level", title: "Split-level", family: ["Tall", "Spaces"], geometry: "split-level", description: "Changing floor levels beneath a coordinated curtain line.", href: "/split-level-window-curtains" },
  { id: "courtyard", title: "Courtyard glazing", family: ["Wide", "Curved", "Spaces"], geometry: "courtyard", description: "Facing rooms, internal views and independent privacy layers.", href: "/courtyard-glazing-curtains" },
  { id: "orangery", title: "Orangery", family: ["Wide", "Heritage", "Spaces"], geometry: "orangery", description: "Vertical perimeter glazing beneath a lantern and cornice.", href: "/orangery-window-curtains" },
  { id: "glass-box-extension", title: "Glass box extension", family: ["Wide", "Spaces"], geometry: "glass-box-extension", description: "Transparent junctions and a deliberate supporting track interface.", href: "/glass-box-extension-curtains" },
  { id: "retractable-glass-wall", title: "Retractable glass walls", family: ["Wide", "Spaces"], geometry: "retractable-glass-wall", description: "Separate parking for moving glass leaves and curtain stacks.", href: "/retractable-glass-wall-curtains" },
  { id: "pivot-door", title: "Oversized pivot-door glazing", family: ["Wide", "Spaces"], geometry: "pivot-door", description: "Leaf sweep on both sides of the pivot, access and clear fabric.", href: "/oversized-pivot-door-curtains" },
  { id: "bow", title: "Bow", family: ["Curved", "Heritage"], geometry: "bow", description: "A projecting arc or a sequence of shallow facets.", href: "/bow-window-curtains" },
  { id: "oversized-bay", title: "Oversized bay", family: ["Curved", "Wide", "Heritage"], geometry: "oversized-bay", description: "Large angled projections, deep returns and usable window seats.", href: "/oversized-bay-window-curtains" },
  { id: "palladian", title: "Palladian", family: ["Shaped", "Heritage"], geometry: "palladian", description: "An arched central light with lower sidelights to either side.", href: "/palladian-window-curtains" },
  { id: "georgian-sash", title: "Oversized Georgian sash", family: ["Tall", "Heritage"], geometry: "georgian-sash", description: "Sash movement, historic reveals and generous curtain proportions.", href: "/oversized-georgian-sash-window-curtains" },
  { id: "dormer", title: "Dormer", family: ["Shaped", "Heritage", "Spaces"], geometry: "dormer", description: "Vertical windows within roof projections and restricted headroom.", href: "/dormer-window-curtains" },
] satisfies WindowEntry[];
export const phaseTwoIds = new Set(phaseTwoCatalogue.map(item => item.id));
export type PhaseTwoGeometry = typeof phaseTwoCatalogue[number]["geometry"];
