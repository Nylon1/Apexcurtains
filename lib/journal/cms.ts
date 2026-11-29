import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cache } from "react";
import { journalStories } from "./content";
import { reviewDemoAllowed } from "./server";
// Read only publication flags for the five review references. Never return an
// unpublished body to a public renderer. This preserves CMS unpublish controls.
export const suppressedJournalSlugs = cache(async () => {
  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  );
  const { data, error } = await db
    .from("advice_posts")
    .select("slug,published")
    .in(
      "slug",
      journalStories.map((s) => s.slug),
    );
  if (error)
    return reviewDemoAllowed() ? [] : journalStories.map((s) => s.slug);
  // A protected preview can show the on-disk review material when the CMS is
  // unavailable. A public production renderer fails closed instead.
  return (data || [])
    .filter((row) => !row.published)
    .map((row) => row.slug as string);
});
