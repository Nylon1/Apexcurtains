import "server-only";
import { z } from "zod";
import { AtelierError, requireStaff } from "@/lib/atelier/server";
export const privateHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
};
export async function customerList(page = 0) {
  const { db } = await requireStaff();
  const { data, error, count } = await db
    .from("apex_customer_enquiries")
    .select("*", { count: "exact" })
    .order("updated_at", { ascending: false })
    .order("id")
    .range(page * 25, page * 25 + 24);
  if (error)
    throw new AtelierError(
      "The customer register is unavailable. Its database setup may still be pending.",
      503,
    );
  return { records: data ?? [], total: count ?? 0, page };
}
export function customerError(e: unknown) {
  const status =
    e instanceof AtelierError ? e.status : e instanceof z.ZodError ? 400 : 500;
  const error =
    e instanceof AtelierError
      ? e.message
      : e instanceof z.ZodError
        ? e.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(" ")
        : "The record could not be saved. Your entries are still available; please retry.";
  return Response.json({ error }, { status, headers: privateHeaders });
}
