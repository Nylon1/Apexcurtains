import { createClient } from "@supabase/supabase-js";
import { withJournalEditions } from "@/lib/journal/content";
import { suppressedJournalSlugs } from "@/lib/journal/cms";

export type AdvicePost = {
  id: string;
  title: string;
  slug: string;
  category?: string;
  excerpt?: string;
  content?: string;
  image_url?: string;
  featured?: boolean;
  published: boolean;
  meta_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  related_service?: string;
  created_at?: string;
  updated_at?: string;
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const RETIRED_ADVICE_SLUGS = new Set([
  "best-curtains-for-apex-windows-expert-guide",
  "can-you-put-curtains-on-angled-windows",
]);

export async function getAdvicePosts(
  { throwOnError = false }: { throwOnError?: boolean } = {},
): Promise<AdvicePost[]> {
  const { data, error } = await supabase
    .from("advice_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase error:", error);
    if (throwOnError) throw new Error("Published advice unavailable");
    return [];
  }

  return withJournalEditions((data || []).filter((post) => !RETIRED_ADVICE_SLUGS.has(post.slug)),await suppressedJournalSlugs()) as AdvicePost[];
}
