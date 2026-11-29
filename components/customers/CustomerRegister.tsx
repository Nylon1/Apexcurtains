"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  blankCustomer,
  customerSchema,
  channels,
  qualifications,
  outcomes,
  vatOptions,
  type CustomerData,
  type CustomerRecord,
} from "@/lib/customers/model";
type Listing = { records: CustomerRecord[]; total: number; page: number };
export default function CustomerRegister({ initial }: { initial: Listing }) {
  const [listing, setListing] = useState(initial),
    [record, setRecord] = useState<CustomerRecord | null>(null),
    [draft, setDraft] = useState<CustomerData>(blankCustomer),
    [editing, setEditing] = useState(false),
    [tab, setTab] = useState<"customer" | "progress">("customer"),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [error, setError] = useState(""),
    [saved, setSaved] = useState("");
  const requestId = useRef(""),
    lock = useRef(false),
    notice = useRef<HTMLParagraphElement>(null);
  const dirty = editing && JSON.stringify(draft) !== saved;
  useEffect(() => {
    if (!dirty) return;
    const leave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const navigate = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      if (
        link &&
        !window.confirm(
          "Leave this page and discard the unsaved customer changes?",
        )
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", leave);
    document.addEventListener("click", navigate, true);
    return () => {
      window.removeEventListener("beforeunload", leave);
      document.removeEventListener("click", navigate, true);
    };
  }, [dirty]);
  async function api(url: string, body?: unknown) {
    const r = await fetch(url, {
      method: body ? "POST" : "GET",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const result = await r.json();
    if (!r.ok)
      throw new Error(result.error || "The request could not be completed.");
    return result;
  }
  function feedback(text: string, failed = false) {
    setError(failed ? text : "");
    setMessage(failed ? "" : text);
    requestAnimationFrame(() => notice.current?.focus());
  }
  function open(item: CustomerRecord | null) {
    if (dirty && !window.confirm("Discard the unsaved changes to this record?"))
      return;
    setRecord(item);
    const data = item?.data ?? blankCustomer();
    setDraft(data);
    setSaved(JSON.stringify(data));
    requestId.current = item?.id ?? crypto.randomUUID();
    setEditing(true);
    setTab("customer");
    setError("");
    setMessage("");
  }
  async function refresh(page = listing.page) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      setListing(await api(`/api/customers?page=${page}`));
      feedback(
        "List refreshed. Open a record to load its latest saved details.",
      );
    } catch (e) {
      feedback((e as Error).message, true);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function save(e: FormEvent) {
    e.preventDefault();
    if (lock.current) return;
    const checked = customerSchema.safeParse(draft);
    if (!checked.success) {
      const first = checked.error.issues[0];
      setTab(
        [
          "qualification",
          "qualifiedDate",
          "quoteDate",
          "quoteValue",
          "quoteVat",
          "outcome",
          "decisionDate",
          "orderValue",
          "orderVat",
          "evidence",
          "reason",
          "nextAction",
          "nextActionDate",
        ].includes(String(first.path[0]))
          ? "progress"
          : "customer",
      );
      feedback(first.message, true);
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      const result = await api("/api/customers", {
        id: requestId.current,
        version: record?.version ?? 0,
        data: checked.data,
      });
      setRecord(result.record);
      setDraft(result.record.data);
      setSaved(JSON.stringify(result.record.data));
      try {
        setListing(await api("/api/customers?page=0"));
        feedback(
          "Customer details and enquiry progress saved. Linked draft Atelier details have been refreshed; approved jobs stay unchanged.",
        );
      } catch {
        feedback(
          "Your record was saved, but the list could not be refreshed. Use Refresh list to load the latest records.",
        );
      }
    } catch (e) {
      feedback((e as Error).message, true);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  async function createAtelier() {
    if (!record || dirty || lock.current) return;
    lock.current = true;
    setBusy(true);
    try {
      const result = await api(`/api/customers/${record.id}/atelier`, {
        version: record.version,
      });
      setRecord(result.record);
      setListing((prev) => ({
        ...prev,
        records: prev.records.map((r) =>
          r.id === record.id ? result.record : r,
        ),
      }));
      feedback(
        "Atelier draft created from the saved customer and booking details.",
      );
    } catch (e) {
      feedback((e as Error).message, true);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const change = (key: keyof CustomerData, value: string) =>
    setDraft((p) => ({ ...p, [key]: value }));
  function field(
    key: keyof CustomerData,
    label: string,
    type = "text",
    required = false,
  ) {
    return (
      <label key={key}>
        {label}
        {required ? " *" : ""}
        {type === "textarea" ? (
          <textarea
            name={key}
            value={draft[key]}
            maxLength={
              key === "accessNotes" ? 2000 : key === "address" ? 700 : 500
            }
            onChange={(e) => change(key, e.target.value)}
          />
        ) : (
          <input
            name={key}
            type={type}
            value={draft[key]}
            required={required}
            onChange={(e) => change(key, e.target.value)}
            inputMode={key.endsWith("Value") ? "decimal" : undefined}
          />
        )}
      </label>
    );
  }
  function select(
    key: keyof CustomerData,
    label: string,
    values: readonly string[],
  ) {
    return (
      <label key={key}>
        {label}
        <select
          name={key}
        aria-label={label}
          value={draft[key]}
          onChange={(e) => change(key, e.target.value)}
        >
          {values.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <main className="customer-register">
      <header className="cr-heading">
        <div>
          <span className="cr-eyebrow">Apex staff workspace</span>
          <h1>Customers & enquiries</h1>
          <p>
            Take the customer details once. Book the consultation, follow the
            enquiry and prepare the Atelier survey.
          </p>
        </div>
        <button onClick={() => open(null)} disabled={busy}>
          Add customer enquiry
        </button>
      </header>
      <p
        ref={notice}
        tabIndex={-1}
        role={error ? "alert" : "status"}
        className={error ? "cr-error" : "cr-message"}
      >
        {error || message}
      </p>
      {editing && (
        <section className="cr-editor" aria-label="Customer record">
          <div className="cr-editor-heading">
            <h2>{record ? draft.title : "New customer enquiry"}</h2>
            <span>{record?.reference ?? "Reference assigned on save"}</span>
          </div>
          <div className="cr-tabs" aria-label="Record sections">
            <button
              type="button"
              aria-pressed={tab === "customer"}
              onClick={() => setTab("customer")}
            >
              Customer & booking
            </button>
            <button
              type="button"
              aria-pressed={tab === "progress"}
              onClick={() => setTab("progress")}
            >
              Enquiry progress
            </button>
          </div>
          <form onSubmit={save} noValidate>
            <fieldset disabled={busy}>
              <div hidden={tab !== "customer"}>
                <h3>Customer and project</h3>
                <div className="cr-fields">
                  {field("customerName", "Customer name", "text", true)}
                  {field("title", "Project name", "text", true)}
                  {field("customerEmail", "Email", "email")}
                  {field("phone", "Telephone", "tel")}
                  {field(
                    "address",
                    "Project / consultation address",
                    "textarea",
                  )}
                  {field("owner", "Enquiry owner", "text", true)}
                  {field("receivedDate", "Enquiry received", "date", true)}
                  {select("channel", "Enquiry source", channels)}
                  {select("segment", "Project type", [
                    "Unknown",
                    "Residential",
                    "Commercial",
                    "Trade",
                  ])}
                </div>
                <h3>Home consultation</h3>
                <p>
                  Record the agreed appointment here. Saving does not send an
                  invitation or reserve an external calendar.
                </p>
                <div className="cr-fields">
                  {select("bookingStatus", "Booking status", [
                    "Not arranged",
                    "Proposed",
                    "Confirmed",
                    "Completed",
                    "Cancelled",
                  ])}
                  {field("bookingDate", "Consultation date", "date")}
                  {field(
                    "bookingTime",
                    "Consultation time (Europe/London)",
                    "time",
                  )}
                  {field("surveyor", "Person attending")}
                  {field("accessNotes", "Arrival and access notes", "textarea")}
                </div>
              </div>
              <div hidden={tab !== "progress"}>
                <h3>Enquiry to order</h3>
                <p>
                  Qualification and orders are staff decisions. Website counts
                  and Atelier document approval do not confirm a sale.
                </p>
                <div className="cr-fields">
                  {select("qualification", "Qualification", qualifications)}
                  {field("qualifiedDate", "Qualified on", "date")}
                  {field("quoteDate", "First quotation issued", "date")}
                  {field("quoteValue", "Latest quotation value (GBP)")}
                  {select("quoteVat", "Quotation VAT basis", vatOptions)}
                  {select("outcome", "Order outcome", outcomes)}
                  {field("decisionDate", "Order decision date", "date")}
                  {field("orderValue", "Agreed order value (GBP)")}
                  {select("orderVat", "Order VAT basis", vatOptions)}
                  {field("evidence", "Private order acceptance reference")}
                  {field(
                    "reason",
                    "Exclusion, loss or cancellation reason",
                    "textarea",
                  )}
                  {field("nextAction", "Next action")}
                  {field("nextActionDate", "Next action due", "date")}
                </div>
              </div>
              <div className="cr-actions">
                <button type="submit">
                  {busy ? "Saving…" : "Save customer & enquiry"}
                </button>
              <span>{dirty ? "Unsaved changes" : record ? "Saved details" : "Not saved yet"}</span>
              </div>
            </fieldset>
          </form>
          {record && (
            <aside className="cr-atelier">
              <h3>Atelier survey</h3>
              <p>
                Confirmed booking and customer details prefill the survey. Later
                customer-record changes refresh linked drafts. Approved and
                completed jobs retain their existing details.
              </p>
              {record.atelier_job_id ? (
                <Link href={`/admin/atelier?job=${record.atelier_job_id}`}>
                  Open the linked Atelier project →
                </Link>
              ) : (
                <button onClick={createAtelier} disabled={busy || dirty}>
                  Create Atelier draft
                </button>
              )}
              {dirty && !record.atelier_job_id && (
                <p>Save your changes before creating the draft.</p>
              )}
            </aside>
          )}
        </section>
      )}
      <section aria-label="Saved customer enquiries">
        <div className="cr-list-heading">
          <h2>Saved enquiries</h2>
          <button
            className="cr-secondary"
            disabled={busy}
            onClick={() => refresh()}
          >
            Refresh list
          </button>
        </div>
        <p>
          {listing.total} recorded enquiries. This is the register’s coverage,
          not a total of all enquiries received by Apex.
        </p>
        {listing.records.length ? (
          <div
            className="cr-table"
            tabIndex={0}
            role="region"
            aria-label="Customer enquiry list"
          >
            <table>
              <thead>
                <tr>
                  <th>Customer / project</th>
                  <th>Consultation</th>
                  <th>Progress</th>
                  <th>Owner</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {listing.records.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <strong>{r.data.customerName}</strong>
                      <br />
                      {r.data.title}
                      <br />
                      <small>{r.reference}</small>
                    </td>
                    <td>
                      {r.data.bookingStatus}
                      <br />
                      {r.data.bookingDate} {r.data.bookingTime}
                    </td>
                    <td>
                      {r.data.qualification}
                      <br />
                      {r.data.outcome}
                    </td>
                    <td>{r.data.owner}</td>
                    <td>
                      <button
                        className="cr-secondary"
                        aria-label={`Open ${r.data.customerName}`}
                        onClick={() => open(r)}
                        disabled={busy}
                      >
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="cr-empty">
            No enquiries recorded yet. Add a customer enquiry to begin;
            historical requests have not been imported as leads.
          </p>
        )}
        <div className="cr-actions">
          <button
            className="cr-secondary"
            disabled={busy || listing.page === 0}
            onClick={() => refresh(listing.page - 1)}
          >
            Previous
          </button>
          <span>Page {listing.page + 1}</span>
          <button
            className="cr-secondary"
            disabled={busy || (listing.page + 1) * 25 >= listing.total}
            onClick={() => refresh(listing.page + 1)}
          >
            Next
          </button>
        </div>
      </section>
    </main>
  );
}
