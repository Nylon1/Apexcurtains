import { z } from "zod";
import { newJobData, type JobData } from "@/lib/atelier/model";

const text = (max: number) => z.string().trim().max(max).default("");
const day = z.union([z.literal(""), z.iso.date()]).default("");
const amount = z
  .string()
  .trim()
  .regex(
    /^(?:\d{1,8}(?:\.\d{1,2})?)?$/,
    "Enter pounds with up to two decimal places.",
  )
  .default("");
export const channels = [
  "Unknown",
  "Website guided",
  "Website planner",
  "Telephone",
  "Email",
  "Referral",
  "Healthcare",
  "Other",
] as const;
export const qualifications = [
  "Pending",
  "Qualified",
  "Not qualified",
  "Excluded",
] as const;
export const outcomes = ["Open", "Won", "Lost", "Cancelled"] as const;
export const vatOptions = [
  "Unknown",
  "Excluding VAT",
  "Including VAT",
] as const;
export const customerSchema = z
  .object({
    customerName: z.string().trim().min(1, "Enter the customer name.").max(160),
    customerEmail: z.union([z.literal(""), z.email().max(254)]).default(""),
    phone: text(80),
    address: text(700),
    title: z.string().trim().min(1, "Enter a project name.").max(160),
    receivedDate: z.iso.date(),
    channel: z.enum(channels).default("Unknown"),
    segment: z
      .enum(["Unknown", "Residential", "Commercial", "Trade"])
      .default("Unknown"),
    owner: z.string().trim().min(1, "Name the enquiry owner.").max(150),
    bookingStatus: z
      .enum(["Not arranged", "Proposed", "Confirmed", "Completed", "Cancelled"])
      .default("Not arranged"),
    bookingDate: day,
    bookingTime: z
      .union([z.literal(""), z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/)])
      .default(""),
    surveyor: text(150),
    accessNotes: text(2000),
    qualification: z.enum(qualifications).default("Pending"),
    qualifiedDate: day,
    quoteDate: day,
    quoteValue: amount,
    quoteVat: z.enum(vatOptions).default("Unknown"),
    outcome: z.enum(outcomes).default("Open"),
    decisionDate: day,
    orderValue: amount,
    orderVat: z.enum(vatOptions).default("Unknown"),
    evidence: text(400),
    reason: text(500),
    nextAction: text(400),
    nextActionDate: day,
  })
  .strict()
  .superRefine((d, c) => {
    const issue = (path: keyof typeof d, message: string) =>
      c.addIssue({ code: "custom", path: [path], message });
    if (!d.customerEmail && !d.phone)
      issue(
        "phone",
        "Add a telephone number or email so the team can contact the customer.",
      );
    if (["Proposed", "Confirmed", "Completed"].includes(d.bookingStatus)) {
      if (!d.bookingDate) issue("bookingDate", "Enter the consultation date.");
      if (!d.bookingTime)
        issue("bookingTime", "Enter the consultation time in Europe/London.");
      if (!d.address) issue("address", "Enter the consultation address.");
      if (!d.surveyor) issue("surveyor", "Name the person attending.");
    }
    if (d.qualification === "Qualified" && !d.qualifiedDate)
      issue("qualifiedDate", "Record when the enquiry was qualified.");
    if (d.qualification === "Excluded" && !d.reason)
      issue("reason", "Record the test, duplicate or spam reason.");
    if (d.quoteValue && (!d.quoteDate || d.quoteVat === "Unknown"))
      issue("quoteDate", "Record the quotation issue date and VAT basis.");
    if (d.outcome === "Won") {
      if (d.qualification !== "Qualified")
        issue(
          "qualification",
          "Qualify the opportunity before recording a won order.",
        );
      if (
        !d.decisionDate ||
        !d.orderValue ||
        d.orderVat === "Unknown" ||
        !d.evidence
      )
        issue(
          "evidence",
          "Record the order acceptance evidence, decision date, value and VAT basis.",
        );
    }
    if (
      ["Lost", "Cancelled"].includes(d.outcome) &&
      (!d.decisionDate || !d.reason)
    )
      issue("reason", "Record the decision date and reason.");
    for (const key of ["qualifiedDate", "quoteDate", "decisionDate"] as const)
      if (d[key] && d[key] < d.receivedDate)
        issue(key, "This date cannot precede the enquiry received date.");
  });
export type CustomerData = z.infer<typeof customerSchema>;
export type CustomerRecord = {
  id: string;
  reference: string;
  version: number;
  data: CustomerData;
  atelier_job_id: string | null;
  updated_at: string;
};
export function blankCustomer(): CustomerData {
  return {
    customerName: "",
    customerEmail: "",
    phone: "",
    address: "",
    title: "",
    receivedDate: new Date().toLocaleDateString("en-CA", {
      timeZone: "Europe/London",
    }),
    channel: "Unknown",
    segment: "Unknown",
    owner: "",
    bookingStatus: "Not arranged",
    bookingDate: "",
    bookingTime: "",
    surveyor: "",
    accessNotes: "",
    qualification: "Pending",
    qualifiedDate: "",
    quoteDate: "",
    quoteValue: "",
    quoteVat: "Unknown",
    outcome: "Open",
    decisionDate: "",
    orderValue: "",
    orderVat: "Unknown",
    evidence: "",
    reason: "",
    nextAction: "",
    nextActionDate: "",
  };
}
export function intakeToAtelier(data: CustomerData, windowId: string): JobData {
  return {
    ...newJobData(windowId),
    title: data.title,
    customerName: data.customerName,
    customerEmail: data.customerEmail,
    phone: data.phone,
    address: data.address,
    surveyor: data.surveyor,
    surveyDate: ["Confirmed", "Completed"].includes(data.bookingStatus)
      ? data.bookingDate
      : "",
    surveyTime: ["Confirmed", "Completed"].includes(data.bookingStatus)
      ? data.bookingTime
      : "",
    accessNotes: data.accessNotes,
  };
}
