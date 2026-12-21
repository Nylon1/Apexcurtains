import { z } from "zod";
import {
  requireStaff,
  checkOrigin,
  requestJson,
  AtelierError,
} from "@/lib/atelier/server";
import { customerSchema } from "@/lib/customers/model";
import {
  customerList,
  customerError,
  privateHeaders,
} from "@/lib/customers/server";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  try {
    const page = z.coerce
      .number()
      .int()
      .min(0)
      .max(100000)
      .parse(new URL(req.url).searchParams.get("page") ?? 0);
    return Response.json(await customerList(page), { headers: privateHeaders });
  } catch (e) {
    return customerError(e);
  }
}
export async function POST(req: Request) {
  try {
    checkOrigin(req);
    const { db, user } = await requireStaff();
    const input = z
      .object({
        id: z.uuid(),
        version: z.number().int().min(0),
        data: customerSchema,
      })
      .strict()
      .parse(await requestJson(req));
    const { data, error } = await db.rpc("apex_customer_save", {
      p_id: input.id,
      p_version: input.version,
      p_data: input.data,
      p_actor: user.id,
    });
    if (error)
      throw new AtelierError(
        "The customer record could not be saved. Please retry; if setup is pending, contact the administrator.",
        503,
      );
    if (data?.conflict)
      throw new AtelierError(
        "This record changed in another tab or was already saved. Reload the list before editing; your unsaved entries remain here.",
        409,
      );
    return Response.json({ record: data }, { headers: privateHeaders });
  } catch (e) {
    return customerError(e);
  }
}
