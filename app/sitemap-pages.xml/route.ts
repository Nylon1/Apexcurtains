import { phaseTwoPages } from "@/lib/architectural-windows/phase-two";
import { architecturalPages } from "@/lib/architectural-windows/pages";
import { NextResponse } from "next/server";
import { buildXml, baseUrl } from "@/lib/sitemap-utils";
import { HEALTHCARE_ROOT, publishedProducts, productUrl } from "@/lib/healthcare/catalogue";
import { pages, sectors } from "@/lib/healthcare/content";
import { architecturalGuides, architecturalPlannerPath } from "@/lib/architectural-curtains";
import { studioPhotos } from "@/lib/studio-photography";

// This inventory changes with a deployment, not with each crawler request.
export const dynamic = "force-static";

export async function GET() {
  const urls = [
    { loc: `${baseUrl}/advice/the-art-of-dressing-architectural-windows`, changefreq: "weekly", priority: "0.85" },
    ...[...architecturalPages, ...phaseTwoPages].map(page => ({ loc: `${baseUrl}${page.route}`, changefreq: "monthly", priority: "0.80" })),
    { loc: `${baseUrl}/curved-window-curtains`, changefreq: "monthly", priority: "0.80" },
    { loc: `${baseUrl}/curtain-care-and-styling`, changefreq: "monthly", priority: "0.80" },
    ...[...Object.values(architecturalGuides).map((guide) => guide.path), architecturalPlannerPath].map((path) => ({ loc: `${baseUrl}${path}` })),
    ...[HEALTHCARE_ROOT, `${HEALTHCARE_ROOT}/fabrics`, `${HEALTHCARE_ROOT}/quotation`, ...pages.map(p => `${HEALTHCARE_ROOT}/${p.slug}`), ...sectors.map(s => `${HEALTHCARE_ROOT}/settings/${s.slug}`), ...publishedProducts.map(productUrl)].map(path => ({ loc: `${baseUrl}${path}`, lastmod: "2026-11-11", changefreq: "monthly", priority: "0.80" })),
    {
      loc: `${baseUrl}/room-visualiser`,
      lastmod: "2026-10-18",
      changefreq: "monthly",
      priority: "0.80",
      images: [`${baseUrl}/visualiser/double-pinch-gable-desktop.webp`],
    },
    {
      loc: `${baseUrl}/`,
      changefreq: "weekly",
      priority: "1.0",
      images: [`${baseUrl}${studioPhotos.oxford.src}`],
    },
    {
      loc: `${baseUrl}/about-apex-curtains`,
      changefreq: "monthly",
      priority: "0.80",
    },
    { loc: `${baseUrl}/services`, changefreq: "monthly", priority: "0.92" },
    {
      loc: `${baseUrl}/services/measure-consultation`,
      changefreq: "monthly",
      priority: "0.88",
    },
    {
      loc: `${baseUrl}/services/design-make-curtains`,
      changefreq: "monthly",
      priority: "0.88",
    },
    {
      loc: `${baseUrl}/services/premium-installation`,
      changefreq: "monthly",
      priority: "0.90",
    },
    {
      loc: `${baseUrl}/curtain-design-guide`,
      changefreq: "monthly",
      priority: "0.93",
    },
    {
      loc: `${baseUrl}/curtain-tracks`,
      changefreq: "monthly",
      priority: "0.92",
    },
    {
      loc: `${baseUrl}/curtain-colours-and-tones`,
      changefreq: "monthly",
      priority: "0.86",
    },
    {
      loc: `${baseUrl}/advice/buying-apex-curtains-online`,
      changefreq: "monthly",
      priority: "0.86",
    },
    {
      loc: `${baseUrl}/curtain-tiebacks`,
      changefreq: "monthly",
      priority: "0.86",
    },
    {
      loc: `${baseUrl}/angled-window-curtains`,
      changefreq: "monthly",
      priority: "0.92",
    },
    {
      loc: `${baseUrl}/curtain-solutions`,
      changefreq: "monthly",
      priority: "0.90",
    },
    {
      loc: `${baseUrl}/curtain-fabrics`,
      changefreq: "monthly",
      priority: "0.86",
    },
    {
      loc: `${baseUrl}/curtain-linings`,
      changefreq: "monthly",
      priority: "0.88",
    },
    {
      loc: `${baseUrl}/curtain-headings`,
      changefreq: "monthly",
      priority: "0.88",
    },
    {
      loc: `${baseUrl}/curtain-accessories`,
      changefreq: "monthly",
      priority: "0.76",
    },
    {
      loc: `${baseUrl}/window-types`,
      changefreq: "weekly",
      priority: "0.95",
    },
    { loc: `${baseUrl}/apex-curtains`, changefreq: "weekly", priority: "0.95" },
    {
      loc: `${baseUrl}/triangular-window-curtains`,
      changefreq: "weekly",
      priority: "0.92",
    },
    {
      loc: `${baseUrl}/gable-end-curtains`,
      changefreq: "weekly",
      priority: "0.92",
    },
    {
      loc: `${baseUrl}/barn-conversion-curtains`,
      changefreq: "weekly",
      priority: "0.88",
    },
    {
      loc: `${baseUrl}/large-window-curtains`,
      changefreq: "weekly",
      priority: "0.88",
    },
    { loc: `${baseUrl}/apex-blinds`, changefreq: "monthly", priority: "0.70" },
    { loc: `${baseUrl}/gallery`, changefreq: "weekly", priority: "0.95" },
    { loc: `${baseUrl}/advice`, changefreq: "weekly", priority: "0.90" },
    {
      loc: `${baseUrl}/advice/curtain-consultation-questions`,
      changefreq: "monthly",
      priority: "0.75",
    },
    {
      loc: `${baseUrl}/advice/curtains-discussing-fabrics`,
      changefreq: "monthly",
      priority: "0.70",
    },
    { loc: `${baseUrl}/areas`, changefreq: "weekly", priority: "0.88" },
    {
      loc: `${baseUrl}/professionals`,
      changefreq: "monthly",
      priority: "0.94",
    },
    {
      loc: `${baseUrl}/professionals/interior-designers`,
      changefreq: "monthly",
      priority: "0.90",
    },
    {
      loc: `${baseUrl}/professionals/architects`,
      changefreq: "monthly",
      priority: "0.90",
    },
    {
      loc: `${baseUrl}/professionals/developers-housebuilders`,
      changefreq: "monthly",
      priority: "0.88",
    },
    {
      loc: `${baseUrl}/professionals/contractors-fit-out`,
      changefreq: "monthly",
      priority: "0.86",
    },
    {
      loc: `${baseUrl}/professionals/project-review`,
      changefreq: "monthly",
      priority: "0.84",
    },
    {
      loc: `${baseUrl}/professionals/specifier-resources`,
      changefreq: "monthly",
      priority: "0.86",
    },
    {
      loc: `${baseUrl}/professionals/specifier-resources/project-information-checklist`,
      changefreq: "monthly",
      priority: "0.80",
    },
    {
      loc: `${baseUrl}/commercial-curtain-track-installation`,
      changefreq: "monthly",
      priority: "0.90",
    },
    { loc: `${baseUrl}/contact`, changefreq: "monthly", priority: "0.90" },
    {
      loc: `${baseUrl}/start-designing`,
      changefreq: "weekly",
      priority: "0.75",
    },
    { loc: `${baseUrl}/faq`, changefreq: "monthly", priority: "0.65" },
    { loc: `${baseUrl}/reviews`, changefreq: "monthly", priority: "0.70" },
    {
      loc: `${baseUrl}/get-curtain-quote`,
      changefreq: "monthly",
      priority: "0.80",
    },
    {
      loc: `${baseUrl}/arlo-curtain-advisor`,
      changefreq: "weekly",
      priority: "0.75",
    },
    {
      loc: `${baseUrl}/made-in-uk-curtains`,
      changefreq: "monthly",
      priority: "0.60",
    },
    {
      loc: `${baseUrl}/price-promise`,
      changefreq: "monthly",
      priority: "0.60",
    },
    { loc: `${baseUrl}/press`, changefreq: "monthly", priority: "0.40" },
    { loc: `${baseUrl}/seen-on-tv`, changefreq: "monthly", priority: "0.45" },
  ];

  return new NextResponse(buildXml(urls), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
