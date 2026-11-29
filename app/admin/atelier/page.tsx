import Atelier from "@/components/atelier/Atelier";
import AtelierLogin from "@/components/atelier/Login";
import {
  requireStaff,
  AtelierError,
  parseJob,
  getJob,
  getAssets,
  getDeliveries,
} from "@/lib/atelier/server";
import type { Job, Asset, Delivery } from "@/lib/atelier/model";
export const dynamic = "force-dynamic";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ job?: string }>;
}) {
  let jobs: Job[] = [];
  let initialSelection:
    { job: Job; assets: Asset[]; deliveries: Delivery[] } | undefined;
  let denied: boolean | null = null;
  try {
    const { db } = await requireStaff();
    const { data, error } = await db
      .from("apex_atelier_jobs")
      .select("*")
      .order("updated_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    jobs = (data ?? []).map(parseJob);
    const selected = (await searchParams).job;
    if (selected) {
      const job = await getJob(selected, db);
      const [assets, deliveries] = await Promise.all([
        getAssets(job, db),
        getDeliveries(job.id, db),
      ]);
      initialSelection = { job, assets, deliveries };
    }
  } catch (e) {
    if (e instanceof AtelierError && [401, 403].includes(e.status))
      denied = e.status === 403;
    else throw e;
  }
  return denied === null ? (
    <Atelier initialJobs={jobs} initialSelection={initialSelection} />
  ) : (
    <AtelierLogin denied={denied} />
  );
}
