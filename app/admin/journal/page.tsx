import Link from "next/link";
import JournalStudio from "@/components/journal/JournalStudio";
import { requireJournal } from "@/lib/journal/server";
import type { Role } from "@/lib/journal/model";
export const dynamic = "force-dynamic";
export default async function JournalPage() {
  let roles: Role[] | undefined,
    message = "";
  try {
    roles = (await requireJournal()).roles;
  } catch (error) {
    message = (error as Error).message;
  }
  return roles ? (
    <JournalStudio demo={false} roles={roles} />
  ) : (
    <main style={{ padding: "50px 25px", maxWidth: 900, margin: "auto" }}>
      <h1>Apex Media Studio</h1>
      <p>{message}</p>
      <p>
        The private store must be activated and named roles assigned before
        business records can be edited. No production data or social account has
        been changed.
      </p>
      <Link href="/admin">Return to administration</Link>
    </main>
  );
}
