import "server-only";
import nodemailer from "nodemailer";
import { getSettings } from "./content";
import { query } from "./db";
import { emailEnquiry } from "./notify";
import type { ContactData } from "./validation/contact";
import { ATTRIBUTION_KEYS, type Attribution } from "./validation/options";

interface InquiryRow {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  website_url: string;
  service: string;
  budget: string;
  message: string;
  intent: "general" | "consultation";
  preferred_date: string | null;
  preferred_time: string;
  timezone: string;
}

export type EmailStatus = "sent" | "failed" | "not_configured";

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

async function setStatus(id: string, status: EmailStatus, error = ""): Promise<EmailStatus> {
  await query("UPDATE inquiries SET email_status = $2, email_error = $3 WHERE id = $1", [id, status, error]);
  return status;
}

/** Emails the agency about one stored enquiry and records the outcome on the row. */
export async function sendLeadNotification(inquiryId: string): Promise<EmailStatus> {
  const [inquiry] = await query<InquiryRow>("SELECT * FROM inquiries WHERE id = $1", [inquiryId]);
  if (!inquiry) return "failed";

  // Over HTTPS where configured: Render's free plan blocks SMTP.
  if (process.env.RESEND_API_KEY) {
    const row = inquiry as InquiryRow & Attribution & { business_type: string; source_path: string };
    const attribution = Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, row[key] ?? ""]));
    const sent = await emailEnquiry({ ...row, preferred_date: row.preferred_date ?? "", attribution } as unknown as ContactData);
    return setStatus(inquiryId, sent ? "sent" : "failed", sent ? "" : "The email service refused it. See the server log.");
  }

  const to = process.env.LEAD_NOTIFY_EMAIL || (await getSettings()).contact_email;
  const host = process.env.SMTP_HOST;
  if (!host || !to) {
    return setStatus(inquiryId, "not_configured", host ? "No notification address set" : "SMTP_HOST is not set");
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const lines = [
    `Name: ${inquiry.full_name}`,
    `Business type: ${(inquiry as InquiryRow & { business_type?: string }).business_type || "—"}`,
    `Business: ${inquiry.business_name}`,
    `Email: ${inquiry.email}`,
    `Phone / WhatsApp: ${inquiry.phone}`,
    `Website: ${inquiry.website_url || "—"}`,
    `Service: ${inquiry.service}`,
    `Monthly budget: ${inquiry.budget}`,
    ...(inquiry.intent === "consultation"
      ? [`Consultation: ${inquiry.preferred_date ?? "any day"}, ${inquiry.preferred_time || "any time"} (${inquiry.timezone || "time zone unknown"})`]
      : []),
    "",
    inquiry.message || "(no message)",
  ];

  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER || to,
      to,
      replyTo: inquiry.email ? { name: oneLine(inquiry.full_name), address: inquiry.email } : undefined,
      subject: oneLine(
        `${inquiry.intent === "consultation" ? "Strategy call request" : "New enquiry"}: ${inquiry.business_name || inquiry.full_name}`,
      ),
      // Plain text only, so nothing a visitor types can become markup in the agency's inbox.
      text: lines.join("\n"),
    });
    return setStatus(inquiryId, "sent");
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown error";
    console.error(`[email] notification for inquiry ${inquiryId} failed: ${reason}`);
    return setStatus(inquiryId, "failed", reason.slice(0, 300));
  }
}
