import type { ArchitecturalPage } from "./pages";
import { phaseTwoCatalogue } from "./phase-two-catalogue";

type Draft = Omit<ArchitecturalPage, "id" | "route" | "name" | "geometry" | "detail">;
export function definePhaseTwoPage(id: string, draft: Draft): ArchitecturalPage {
  const entry = phaseTwoCatalogue.find(item => item.id === id);
  if (!entry) throw new Error(`Unknown Phase 2 category: ${id}`);
  const names: Record<string,string> = { courtyard: "Courtyard Glazing Curtains", "glass-box-extension": "Glass Box Extension Curtains", "retractable-glass-wall": "Retractable Glass Wall Curtains", "pivot-door": "Oversized Pivot-Door Curtains" };
  return { ...draft, id, route: entry.href, name: names[id] || `${entry.title} Window Curtains`, geometry: entry.geometry,
    detail: { slug: "coventry-cottage-wave-pleat-curtains", caption: "Genuine Apex fabric evidence / Coventry. The photographed wave folds illustrate cloth and heading workmanship, not a completed installation of the window geometry discussed in this guide." } };
}
