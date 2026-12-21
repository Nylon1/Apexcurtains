import { randomUUID } from "node:crypto";
import { z } from "zod";
import {
  requireStaff,
  checkOrigin,
  requestJson,
  uuid,
  AtelierError,
} from "@/lib/atelier/server";
import { customerSchema, intakeToAtelier } from "@/lib/customers/model";
import { customerError, privateHeaders } from "@/lib/customers/server";
export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(req);
    const { db, user } = await requireStaff();
    const id = uuid((await ctx.params).id);
    const { version } = z
      .object({ version: z.number().int().positive() })
      .strict()
      .parse(await requestJson(req));
    const { data: record, error: readError } = await db
      .from("apex_customer_enquiries")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (readError)
      throw new AtelierError("The customer register could not be read.", 503);
    if (!record) throw new AtelierError("Customer record not found.", 404);
    const jobData = intakeToAtelier(
      customerSchema.parse(record.data),
      randomUUID(),
    );
    const { data, error } = await db.rpc("apex_customer_create_atelier", {
      p_id: id,
      p_version: version,
      p_actor: user.id,
      p_job_id: randomUUID(),
      p_job_data: jobData,
    });
    if (error)
      throw new AtelierError(
        "The Atelier draft could not be created. Please retry.",
        503,
      );
    if (data?.conflict)
      throw new AtelierError(
        "Customer details changed. Reload the record before creating its Atelier draft.",
        409,
      );
    if (data?.missing)
      throw new AtelierError("Customer record not found.", 404);
    return Response.json({ record: data }, { headers: privateHeaders });
  } catch (e) {
    return customerError(e);
  }
}
