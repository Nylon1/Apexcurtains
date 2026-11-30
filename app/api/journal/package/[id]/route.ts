import { readFile } from "node:fs/promises";
import path from "node:path";
import { creativeConcepts } from "@/lib/journal/creative-concepts";
import {storyById,journalEdition} from "@/lib/journal/content";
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
    if (!storyById(id))
      return Response.json(
        { error: "Reference package not found." },
        { status: 404 },
      );
    const query = new URL(_req.url).searchParams;
    const edition=query.get("edition")||"R01";
    if(!["R01","R02","R03"].includes(edition))return Response.json({error:"Review edition not found."},{status:404});
    if((edition==="R01"&&journalEdition(id)!=="R02")||(edition!=="R01"&&journalEdition(id)!==edition))return Response.json({error:"Article is not in this review edition."},{status:404});
    const r02 = edition === "R02",
      concept = query.get("concept") || "cover";
    if (edition!=="R01" && !Object.hasOwn(creativeConcepts, concept))
      return Response.json(
        { error: "Creative concept not found." },
        { status: 404 },
      );
    const filename = edition!=="R01" ? `${id}-${concept}-${edition}.zip` : `${id}-REVIEW.zip`;
    let bytes: Buffer;
    try {
      bytes = await readFile(
        path.join(
          process.cwd(),
          "docs",
          edition==="R03"?"apex-journal-r03":r02 ? "apex-journal-r02" : "apex-journal-review",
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
