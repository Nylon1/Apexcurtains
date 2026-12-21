import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdvicePostPageClient from "@/components/advice/AdvicePostPageClient";
import EngineeringDraft from "@/components/advice/engineering/EngineeringDraft";
import publication from "@/lib/engineering-publication.json";
import { engineeringArticle, engineeringAdvicePost } from "@/lib/engineering-article";

const url = `https://www.apexcurtains.com${engineeringArticle.path}`;
export const metadata: Metadata = {
  title: { absolute: engineeringAdvicePost.meta_title! },
  description: engineeringArticle.description,
  alternates: { canonical: url },
  openGraph: { type: "article", title: engineeringArticle.title, description: engineeringArticle.description, url, publishedTime: publication.publishedAt, images: [{ url: engineeringArticle.image, alt: "Illustrative architectural curtain engineering study" }] },
  twitter: { card: "summary_large_image", title: engineeringArticle.title, description: engineeringArticle.description, images: [engineeringArticle.image] },
};
export default function EngineeringArticlePage() {
  if (!publication.approved) notFound();
  const schema = [
    { "@context": "https://schema.org", "@type": "Article", headline: engineeringArticle.title, description: engineeringArticle.description, datePublished: publication.publishedAt, dateModified: publication.publishedAt, mainEntityOfPage: url, image: `https://www.apexcurtains.com${engineeringArticle.image}`, author: { "@type": "Organization", name: "Apex Curtains" }, publisher: { "@type": "Organization", name: "Apex Curtains", url: "https://www.apexcurtains.com" }, articleSection: "Technical research", citation: ["https://triplee.ltd/products/track-drive-systems/", "https://forestgroup.com/en/products/forest-shuttle-curtain-motor"] },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", path: "/" }, { name: "Advice", path: "/advice" }, { name: engineeringArticle.title, path: engineeringArticle.path }].map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `https://www.apexcurtains.com${item.path}` })) },
  ];
  const post = { id: -3003, title: engineeringArticle.title, slug: engineeringArticle.slug, category: "Technical research", excerpt: engineeringArticle.description, content: "", image: engineeringArticle.image, featured: false };
  return <>{schema.map((item, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replaceAll("<", "\\u003c") }} />)}<AdvicePostPageClient post={post} relatedPosts={[]} editorial={<EngineeringDraft publicEdition />} /></>;
}
