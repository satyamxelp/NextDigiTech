import "server-only";
import nodemailer from "nodemailer";
import { LEAD_EMAIL } from "@/content/contact-details";
import { enquiryEmail } from "./enquiry-email";
import type { ContactData } from "./validation/contact";

/* Delivers an enquiry without a database: the details by email, a short alert on WhatsApp. */

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

export async function emailEnquiry(data: ContactData): Promise<boolean> {
  const to = process.env.LEAD_NOTIFY_EMAIL || LEAD_EMAIL;

  const { subject, html, text } = enquiryEmail(data);

  try {
    // Over HTTPS. Hosts such as Render's free plan block the usual mail (SMTP) ports.
    if (process.env.RESEND_API_KEY) {
      const response = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.MAIL_FROM || "Next Digitech website <onboarding@resend.dev>",
          to: [to],
          reply_to: data.email || undefined,
          subject,
          html,
          text,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) console.error(`[email] Resend answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
      return response.ok;
    }

    if (process.env.SMTP_HOST && process.env.SMTP_PASSWORD) {
      const port = Number(process.env.SMTP_PORT || 465);
      await nodemailer
        .createTransport({
          host: process.env.SMTP_HOST,
          port,
          secure: port === 465,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
          connectionTimeout: 10_000,
          socketTimeout: 15_000,
        })
        .sendMail({ from: process.env.SMTP_USER, to, replyTo: data.email || undefined, subject, html, text });
      return true;
    }

    console.error("[email] not set up: add RESEND_API_KEY (or SMTP settings)");
    return false;
  } catch (error) {
    console.error(`[email] failed: ${error instanceof Error ? error.message : "unknown error"}`);
    return false;
  }
}

/** Optional. Uses callmebot.com, a third-party service, so it is given only the name and service. */
export async function whatsappAlert(data: ContactData): Promise<void> {
  const phone = process.env.NOTIFY_WHATSAPP?.replace(/\D/g, "");
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!phone || !apikey) return;

  const url = new URL(process.env.CALLMEBOT_URL || "https://api.callmebot.com/whatsapp.php");
  url.search = new URLSearchParams({
    phone: `+${phone}`,
    text: `New website enquiry from ${oneLine(data.full_name)} about ${data.service}. Check your email for details.`,
    apikey,
  }).toString();

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
    if (!response.ok) console.error(`[whatsapp] alert answered ${response.status}`);
  } catch (error) {
    console.error(`[whatsapp] alert failed: ${error instanceof Error ? error.message : "unknown error"}`);
  }
}
