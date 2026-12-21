import publication from "./engineering-publication.json";
import type { AdvicePost } from "./advice-posts";

export const engineeringArticle = {
  slug: "architectural-curtain-engineering",
  title: "When a curtain becomes an engineering project",
  description: "Explore oversized curtain weight, source-backed motor capacity comparisons and maintenance access in an illustrative architectural curtain study.",
  image: "/guides/architectural-curtain-engineering.png",
  path: "/advice/architectural-curtain-engineering",
  publishedAt: publication.publishedAt,
};
export const engineeringAdvicePost: AdvicePost = {
  id: "-3003", slug: engineeringArticle.slug, title: engineeringArticle.title,
  category: "Technical research", excerpt: engineeringArticle.description,
  image_url: engineeringArticle.image, published: publication.approved,
  created_at: publication.publishedAt, updated_at: publication.publishedAt,
  meta_title: "Architectural Curtain Engineering and Weight | Apex Curtains",
  meta_description: engineeringArticle.description,
};
/** One code-governed illustrated edition in the existing Advice inventory. */
export function withEngineeringArticle<T extends { slug?: string; published?: boolean }>(posts: T[]): (T | AdvicePost)[] {
  if (!publication.approved) return posts;
  return [engineeringAdvicePost, ...posts.filter(post => post.slug !== engineeringArticle.slug)];
}
