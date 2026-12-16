import { after, NextResponse } from "next/server";
import { hasDatabase } from "@/lib/db";
import { sendLeadNotification } from "@/lib/email";
import { clientIp, isSameOrigin, jsonError, readJson } from "@/lib/http";
import { createInquiry } from "@/lib/leads";
import { allowInMemory } from "@/lib/memory-limit";
import { emailEnquiry, whatsappAlert } from "@/lib/notify";
import { allowRequest } from "@/lib/rate-limit";
import { contactSchema, fieldErrors, fromQuickLead, quickLeadSchema } from "@/lib/validation/contact";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError(403, "Request not allowed.");

  const body = await readJson(request, 20_000);
  if (!body) return jsonError(400, "Invalid request.");

  const quick = (body as { intent?: unknown }).intent === "quick";
  const parsed = quick ? quickLeadSchema.transform(fromQuickLead).safeParse(body) : contactSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(422, "Please check the highlighted fields.", { fields: fieldErrors(parsed.error) });
  }

  // A filled honeypot is a bot. Answer as if it worked so it learns nothing.
  if (parsed.data.company_fax) return NextResponse.json({ ok: true }, { status: 201 });

  const sender = (parsed.data.email || parsed.data.phone.replace(/\D/g, "")).toLowerCase();
  const unavailable = "We could not save your enquiry just now. Please try again in a few minutes.";
  // Without a database the enquiry is delivered straight to you, so only report success if the email went out.
  if (!hasDatabase()) {
    if (!allowInMemory(`ip:${clientIp(request)}`, 8, 600) || !allowInMemory(`email:${sender}`, 4, 3600)) {
      return jsonError(429, "You have sent several enquiries already. Please try again later.");
    }
    const [emailed] = await Promise.all([emailEnquiry(parsed.data), whatsappAlert(parsed.data)]);
    return emailed ? NextResponse.json({ ok: true }, { status: 201 }) : jsonError(503, unavailable);
  }

  try {
    const [ipAllowed, emailAllowed] = await Promise.all([
      allowRequest("contact-ip", clientIp(request), 8, 600),
      allowRequest("contact-email", sender, 4, 3600),
    ]);
    if (!ipAllowed || !emailAllowed) {
      return jsonError(429, "You have sent several enquiries already. Please try again later.");
    }

    const inquiryId = await createInquiry(parsed.data);
    // The enquiry is safe in the database; the visitor should not wait on the mail server.
    after(() => sendLeadNotification(inquiryId).catch((error: unknown) => console.error("[contact] notify:", error)));
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[contact]", error);
    return jsonError(503, unavailable);
  }
}
