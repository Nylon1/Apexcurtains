import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdvicePostPageClient from "@/components/advice/AdvicePostPageClient";
import EngineeringDraft from "@/components/advice/engineering/EngineeringDraft";
import { engineeringDraftAllowed } from "@/lib/curtain-engineering";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "Draft: Architectural Curtain Engineering | Apex Curtains" },
  description: "Unpublished technical feasibility study with an oversized curtain weight estimator, manufacturer capacity references and drive access concepts.",
  robots: { index: false, follow: false, noarchive: true },
  alternates: { canonical: null },
};
export default function EngineeringReviewPage() {
  if (!engineeringDraftAllowed(process.env.VERCEL_ENV, process.env.NODE_ENV)) notFound();
  const post = { id: -3003, title: "When a curtain becomes an engineering project", slug: "oversized-curtain-engineering", category: "Technical research draft", excerpt: "Illustrative architectural curtain feasibility study.", content: "", image: "", featured: false };
  return <AdvicePostPageClient post={post} relatedPosts={[]} editorial={<EngineeringDraft />} />;
}
