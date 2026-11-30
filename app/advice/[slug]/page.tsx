import { legacyAdviceDestinations, reviewedAdvice } from "@/lib/advice-editorial";
import type { Metadata } from "next";
import {cache} from "react";
import { notFound, permanentRedirect } from "next/navigation";
import AdvicePostPageClient from "@/components/advice/AdvicePostPageClient";
import { createClient } from "@/lib/supabase/server";
import {storyBySlug} from "@/lib/journal/content";
import {parseJournalRow,stripJournalPresentation} from "@/lib/journal/cms-format";
import { journalReferralSource } from "@/lib/journal/attribution";
import {websiteReviewAllowed,reviewJournalRows} from "@/lib/journal/cms";
import DressingEdition from "@/components/advice/dressing/DressingEdition";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{utm_source?:string|string[]}>;
};

type AdvicePostRow = {
  id: string | number;
  title?: string | null;
  slug?: string | null;
  category?: string | null;
  excerpt?: string | null;
  content?: string | null;
  image_url?: string | null;
  featured?: boolean | null;
  published?: boolean | null;
  meta_title?: string | null;
  meta_description?: string | null;
  related_service?: string | null;
  updated_at?:string|null;
};

const SITE_URL = "https://www.apexcurtains.com";

const PERMANENT_ADVICE_REDIRECTS: Record<string, string> = {
  "best-curtains-for-apex-windows-expert-guide":
    "/advice/best-curtains-for-apex-windows-styles-that-actually-work",
  "can-you-put-curtains-on-angled-windows": "/apex-curtains",
};

function redirectLegacyAdviceSlug(slug: string) {
  const destination = PERMANENT_ADVICE_REDIRECTS[slug];
  if (destination) permanentRedirect(destination);
}

const getPostBySlug=cache(async (slug: string) => {
  const edition=storyBySlug(slug);
  if(edition&&websiteReviewAllowed()){
    const row=reviewJournalRows().find(r=>r.slug===slug)!;
    return {...row,title:row.title||"",meta_title:`${row.title} | Apex Curtains`,meta_description:row.excerpt||"",related_service:edition.specialist.slice(1),published:true,id:Number(row.id),image:row.image_url||"",category:row.category||"",excerpt:row.excerpt||"",content:row.content||"",featured:false,journal:parseJournalRow(row)};
  }
  const supabase=await createClient();
  const {data,error}=await supabase.from("advice_posts").select("*").eq("slug",slug).eq("published",true).maybeSingle();
  if(error||!data)return null;
  const journal=edition?parseJournalRow(data):undefined;
  const row = reviewedAdvice(data as AdvicePostRow);

  return {
    journal,
    created_at:data.created_at as string|undefined,
    updated_at:data.updated_at as string|undefined,
    id: Number(row.id),
    title: row.title || "",
    slug: row.slug || "",
    category: row.category || "",
    excerpt: row.excerpt || "",
    content: stripJournalPresentation(row.content || ""),
    image: row.image_url || "",
    featured: !!row.featured,
    published: row.published ?? true,
    meta_title: row.meta_title || "",
    meta_description: row.meta_description || "",
    related_service: row.related_service || "",
  };
});

async function getRelatedPosts(currentSlug: string, category: string) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("advice_posts")
    .select("*")
    .neq("slug", currentSlug)
    .not("slug", "in", `(${Object.keys(legacyAdviceDestinations).join(",")})`)
    .eq("category", category)
    .eq("published", true)
    .limit(3);

  return ((data || []) as AdvicePostRow[]).map(reviewedAdvice).map((item) => ({
    id: Number(item.id),
    title: item.title || "",
    slug: item.slug || "",
    category: item.category || "",
    excerpt: item.excerpt || "",
    content: item.content || "",
    image: item.image_url || "",
    featured: !!item.featured,
    published: item.published ?? true,
    meta_title: item.meta_title || "",
    meta_description: item.meta_description || "",
    related_service: item.related_service || "",
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (PERMANENT_ADVICE_REDIRECTS[slug]) {
    return {
      robots: { index: false, follow: true },
    };
  }

  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: { absolute: "Advice | Apex Curtains" },
      description: "Curtain advice for apex and unusual windows.",
      robots: { index: false, follow: true },
    };
  }

  const canonicalUrl = `${SITE_URL}/advice/${post.slug || slug}`;
  const title = post.meta_title || `${post.title} | Apex Curtains`;
  const description = post.meta_description || post.excerpt;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Apex Curtains",
      type: "article",
      images: post.image
        ? [
            {
              url: post.image,
              alt: post.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.image ? [post.image] : [],
    },
  };
}

export default async function AdvicePostPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  redirectLegacyAdviceSlug(slug);

  const post = await getPostBySlug(slug);

  if (!post) notFound();

  if(post.journal)return <DressingEdition story={post.journal.story} visual={post.journal.visual} publishedAt={post.created_at} modifiedAt={post.updated_at} referralSource={journalReferralSource((await searchParams).utm_source)} />;

  const relatedPosts = await getRelatedPosts(post.slug, post.category);

  return <AdvicePostPageClient post={post} relatedPosts={relatedPosts} />;
}
