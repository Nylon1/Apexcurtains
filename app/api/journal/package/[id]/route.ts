import { readFile } from "node:fs/promises";
import path from "node:path";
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
    let bytes: Buffer;
    try {
      bytes = await readFile(
        path.join(
          process.cwd(),
          "docs",
          "apex-journal-review",
          "packages",
          `${id}-REVIEW.zip`,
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
        "Content-Disposition": `attachment; filename="${id}-REVIEW.zip"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    return journalError(error);
  }
}
