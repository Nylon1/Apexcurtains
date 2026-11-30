import "server-only";
import { z } from "zod";
import { requireStaff, checkOrigin, requestJson } from "@/lib/atelier/server";
import { JournalError, type Role } from "./model";
export { checkOrigin, requestJson };
export async function requireJournal(role?: Role) {
  const staff = await requireStaff();
  const { data, error } = await staff.db
    .from("apex_journal_members")
    .select("roles")
    .eq("user_id", staff.user.id)
    .maybeSingle();
  if (error)
    throw new JournalError(
      "The Journal database is not activated. Review and apply the approved schema in a development environment first.",
      503,
    );
  if (!data)
    throw new JournalError(
      "Named Journal roles are required. Existing admin access alone does not grant publication approval.",
      403,
    );
  const roles = z
    .array(z.enum(["editor", "technical", "publisher"]))
    .parse(data.roles);
  if (role && !roles.includes(role))
    throw new JournalError(`The ${role} role is required.`, 403);
  return { ...staff, roles };
}
export function journalError(error: unknown) {
  if (error instanceof JournalError)
    return Response.json({ error: error.message }, { status: error.status });
  if (error instanceof z.ZodError)
    return Response.json(
      { error: error.issues.map((i) => i.message).join(" ") },
      { status: 400 },
    );
  const e = error as { code?: string; status?: number; message?: string };
  if (e.code === "40001" || e.code === "23505")
    return Response.json(
      {
        error:
          "The record changed or this publishing slot already exists. Reload before trying again.",
      },
      { status: 409 },
    );
  if (e.status && [400, 401, 403, 404, 413, 503].includes(e.status))
    return Response.json(
      { error: e.message },
      { status: e.status, headers: { "Cache-Control": "private, no-store" } },
    );
  return Response.json(
    {
      error:
        "The Journal operation could not be completed. No external publication was attempted.",
    },
    { status: 500 },
  );
}
export const reviewDemoAllowed = () =>
  process.env.VERCEL_ENV === "preview" ||
  (process.env.JOURNAL_REVIEW_DEMO === "1" &&
    process.env.VERCEL_ENV !== "production");
