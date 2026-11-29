import { readFile } from "node:fs/promises";
import path from "node:path";
import { creativeConcepts } from "@/lib/journal/creative-concepts";
import {
  requireJournal,
  reviewDemoAllowed,
  journalError,
} from "@/lib/journal/server";
export const dynamic = "force-dynamic";
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    if (!reviewDemoAllowed()) await requireJournal();
    const { id } = await params;
    if (!/^AJ-000[1-5]$/.test(id))
      return Response.json(
        { error: "Reference package not found." },
        { status: 404 },
      );
    const query = new URL(_req.url).searchParams;
    const r02 = query.get("edition") === "R02",
      concept = query.get("concept") || "cover";
    if (r02 && !Object.hasOwn(creativeConcepts, concept))
      return Response.json(
        { error: "Creative concept not found." },
        { status: 404 },
      );
    const filename = r02 ? `${id}-${concept}-R02.zip` : `${id}-REVIEW.zip`;
    let bytes: Buffer;
    try {
      bytes = await readFile(
        path.join(
          process.cwd(),
          "docs",
          r02 ? "apex-journal-r02" : "apex-journal-review",
          "packages",
          filename,
        ),
      );
    } catch {
      return Response.json(
        { error: "This reference export is not present in the build." },
        { status: 503 },
      );
    }
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    return journalError(error);
  }
}
