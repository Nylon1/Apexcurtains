import CustomerRegister from "@/components/customers/CustomerRegister";
import AtelierLogin from "@/components/atelier/Login";
import { AtelierError } from "@/lib/atelier/server";
import { customerList } from "@/lib/customers/server";
export const dynamic = "force-dynamic";
export default async function Page() {
  let initial: Awaited<ReturnType<typeof customerList>> | undefined;
  let denied: boolean | null = null;
  try {
    initial = await customerList();
  } catch (e) {
    if (e instanceof AtelierError && [401, 403].includes(e.status))
      denied = e.status === 403;
  }
  if (denied !== null) return <AtelierLogin denied={denied} />;
  if (initial) return <CustomerRegister initial={initial} />;
  return (
    <main className="customer-register">
      <h1>Customers & enquiries</h1>
      <p role="alert">
        The customer register is not available yet. The database setup must be
        completed before records can be saved.
      </p>
      <a href="/admin/atelier">Return to the Atelier</a>
    </main>
  );
}
