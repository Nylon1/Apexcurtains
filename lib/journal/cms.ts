import "server-only";
import {cache} from "react";
import {createClient} from "@/lib/supabase/server";
import {journalStories,storyBySlug} from "./content";
import {encodeJournalContent,journalCategory,type JournalRow} from "./cms-format";
export function websiteReviewAllowed(){return process.env.VERCEL_ENV==="preview"||(process.env.JOURNAL_WEBSITE_PREVIEW==="1"&&process.env.VERCEL_ENV!=="production");}
export function reviewJournalRows():JournalRow[]{return journalStories.map((s,i)=>({id:-8101-i,slug:s.slug,title:s.title,excerpt:s.dek,content:encodeJournalContent(s),image_url:s.hero.src,category:journalCategory(s.id),published:true}));}
export const publishedJournalRows=cache(async()=>{
 if(websiteReviewAllowed())return reviewJournalRows();
 const db=await createClient();const {data,error}=await db.from("advice_posts").select("id,slug,title,excerpt,image_url,category,published,created_at,updated_at").eq("published",true).in("slug",journalStories.map(s=>s.slug)).order("id",{ascending:true});
 if(error)return [];
 return (data||[]).filter(row=>row.image_url===storyBySlug(row.slug)?.hero.src) as JournalRow[];
});
