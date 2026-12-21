import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import {
  blankCustomer,
  customerSchema,
  intakeToAtelier,
  type CustomerRecord,
} from "../lib/customers/model";
import type { JobData } from "../lib/atelier/model";
const actor = "11111111-1111-4111-8111-111111111111",
  other = "22222222-2222-4222-8222-222222222222",
  id = "33333333-3333-4333-8333-333333333333",
  job = "44444444-4444-4444-8444-444444444444";
const input = () => ({
  ...blankCustomer(),
  customerName: "Fictional test customer",
  title: "Synthetic project",
  phone: "Test phone",
  owner: "Test staff",
  receivedDate: "2026-11-28",
});
test("booking and order claims need their corresponding evidence", () => {
  assert.equal(customerSchema.safeParse(input()).success, true);
  assert.equal(
    customerSchema.safeParse({ ...input(), bookingStatus: "Confirmed" })
      .success,
    false,
  );
  assert.equal(
    customerSchema.safeParse({ ...input(), outcome: "Won" }).success,
    false,
  );
  assert.equal(
    customerSchema.safeParse({ ...input(), qualification: "Excluded" }).success,
    false,
  );
  assert.equal(
    customerSchema.safeParse({ ...input(), quoteValue: "100.001" }).success,
    false,
  );
  assert.equal(
    customerSchema.safeParse({ ...input(), quoteDate: "2026-02-30" }).success,
    false,
  );
  assert.equal(
    customerSchema.safeParse({
      ...input(),
      qualification: "Qualified",
      qualifiedDate: "2026-11-27",
    }).success,
    false,
  );
  assert.equal(
    customerSchema.safeParse({
      ...input(),
      qualification: "Qualified",
      qualifiedDate: "2026-11-28",
      outcome: "Won",
      decisionDate: "2026-11-29",
      orderValue: "0",
      orderVat: "Including VAT",
      evidence: "Synthetic signed order",
    }).success,
    true,
  );
});
test("Atelier prefills customer details but never invents a confirmed booking or sale", () => {
  const proposed = customerSchema.parse({
    ...input(),
    address: "Example address",
    surveyor: "Test staff",
    bookingStatus: "Proposed",
    bookingDate: "2026-12-01",
    bookingTime: "10:30",
  });
  assert.equal(intakeToAtelier(proposed, job).surveyDate, "");
  const draft = intakeToAtelier(
    { ...proposed, bookingStatus: "Confirmed" },
    job,
  );
  assert.equal(draft.customerName, proposed.customerName);
  assert.equal(draft.surveyTime, "10:30");
  assert.equal(draft.surveyDate, "2026-12-01");
  assert.equal(draft.totalPrice, "");
  assert.equal(draft.termsAccepted, false);
});
test("transactional intake, draft sync, history and staff isolation", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create role anon; create role authenticated; create role service_role bypassrls; create schema auth;
 create table auth.users(id uuid primary key); insert into auth.users values('${actor}'),('${other}');
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 grant usage on schema auth to authenticated; grant execute on function auth.uid() to authenticated;
 create table public.apex_atelier_staff(user_id uuid primary key);insert into public.apex_atelier_staff values('${actor}');
 alter table public.apex_atelier_staff enable row level security; grant select on public.apex_atelier_staff to authenticated,service_role;
 create policy own_staff on public.apex_atelier_staff for select to authenticated using(user_id=(select auth.uid()));
 create table public.apex_atelier_jobs(id uuid primary key,reference text unique not null,data jsonb not null,created_by uuid not null,version integer not null default 1,status text not null default 'draft',updated_at timestamptz default now());
 grant all on public.apex_atelier_jobs to service_role;
 alter default privileges in schema public grant all on tables to anon,authenticated,service_role;`);
    await db.exec(
      readFileSync(
        "supabase/migrations/20261129083454_customer_intake_register.sql",
        "utf8",
      ),
    );
    await db.exec("set role service_role");
    const save = async (version: number, data: unknown, who = actor) =>
      (
        await db.query<{ r: CustomerRecord & { conflict?: boolean } }>(
          "select public.apex_customer_save($1,$2,$3,$4) as r",
          [id, version, JSON.stringify(data), who],
        )
      ).rows[0].r;
    const original = customerSchema.parse(input());
    assert.equal((await save(0, original)).version, 1);
    assert.equal((await save(0, original)).version, 1);
    assert.equal(
      (
        await db.query<{ n: number }>(
          "select count(*)::int n from public.apex_customer_history",
        )
      ).rows[0].n,
      1,
    );
    await assert.rejects(() => save(1, original, other), /Staff access/);
    const draft = intakeToAtelier(original, other);
    const link = async () =>
      (
        await db.query<{ r: CustomerRecord }>(
          "select public.apex_customer_create_atelier($1,1,$2,$3,$4) r",
          [id, actor, job, JSON.stringify(draft)],
        )
      ).rows[0].r;
    assert.equal((await link()).atelier_job_id, job);
    assert.equal((await link()).atelier_job_id, job);
    assert.equal(
      (
        await db.query<{ n: number }>(
          "select count(*)::int n from public.apex_atelier_jobs",
        )
      ).rows[0].n,
      1,
    );
    assert.equal((await save(1, original)).conflict, true);
    const updated = { ...original, customerName: "Changed test name" };
    assert.equal((await save(2, updated)).version, 3);
    let j = (
      await db.query<{ data: JobData; version: number }>(
        "select data,version from public.apex_atelier_jobs",
      )
    ).rows[0];
    assert.equal(j.data.customerName, updated.customerName);
    assert.deepEqual(j.data.windows, draft.windows);
    assert.equal(j.version, 2);
    await db.exec("update public.apex_atelier_jobs set status='approved'");
    await save(3, { ...updated, customerName: "Another test change" });
    j = (
      await db.query<{ data: JobData; version: number }>(
        "select data,version from public.apex_atelier_jobs",
      )
    ).rows[0];
    assert.equal(j.data.customerName, updated.customerName);
    assert.equal(j.version, 2);
    assert.equal(
      (
        await db.query<{ n: number }>(
          "select count(*)::int n from public.apex_customer_history",
        )
      ).rows[0].n,
      4,
    );
    await assert.rejects(
      () => db.exec("update public.apex_customer_history set version=99"),
      /permission denied/,
    );
    await db.exec(
      `reset role; set role authenticated; set request.jwt.claim.sub='${other}'`,
    );
    assert.equal(
      (await db.query("select * from public.apex_customer_enquiries")).rows
        .length,
      0,
    );
    await assert.rejects(() => save(4, original), /permission denied/);
    await db.exec(`set request.jwt.claim.sub='${actor}'`);
    assert.equal(
      (await db.query("select * from public.apex_customer_enquiries")).rows
        .length,
      1,
    );
    await assert.rejects(
      () => db.exec("update public.apex_customer_enquiries set version=99"),
      /permission denied/,
    );
    await db.exec("reset role; set role anon");
    await assert.rejects(
      () => db.query("select * from public.apex_customer_enquiries"),
      /permission denied/,
    );
  } finally {
    await db.close();
  }
});
