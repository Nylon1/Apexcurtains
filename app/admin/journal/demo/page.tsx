import { notFound } from "next/navigation";
import JournalStudio from "@/components/journal/JournalStudio";
import { reviewDemoAllowed } from "@/lib/journal/server";
export const dynamic = "force-dynamic";
export default function JournalDemo() {
  if (!reviewDemoAllowed()) notFound();
  return <JournalStudio demo roles={[]} />;
}
