import type { ContactData } from "./validation/contact";

/*
 * The email you receive for each enquiry. Email programs ignore most CSS, so this uses tables and inline styles.
 * Everything a visitor typed is escaped before it goes into the HTML.
 */

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

function readableDate(date: string): string {
  if (!date) return "Any day";
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;";

function button(href: string, label: string, background: string, color: string): string {
  return `<a href="${escapeHtml(href)}" style="${FONT}display:inline-block;margin:0 8px 8px 0;padding:12px 20px;border-radius:999px;background:${background};color:${color};font-size:14px;font-weight:600;text-decoration:none;">${label}</a>`;
}

export function enquiryEmail(data: ContactData): { subject: string; html: string; text: string } {
  const consultation = data.intent === "consultation";
  const kind = consultation ? "Strategy call request" : "New enquiry";
  const subject = oneLine(data.business_name ? `${kind}: ${data.business_name} (${data.full_name})` : `${kind}: ${data.full_name}`);
  const callTime = consultation
    ? `${readableDate(data.preferred_date)}, ${data.preferred_time || "any time"} (${data.timezone || "time zone unknown"})`
    : "";

  const rows: [label: string, value: string, href?: string][] = [
    ["Name", data.full_name],
    ["Business", data.business_name],
    ["Business type", data.business_type ?? ""],
    ["Email", data.email, data.email && `mailto:${data.email}`],
    ["Phone / WhatsApp", data.phone, `tel:${data.phone.replace(/[^\d+]/g, "")}`],
    ["Website", data.website_url, data.website_url],
    ["Service", data.service],
    ["Monthly budget", data.budget],
    ["Preferred call", callTime],
    ["Sent from", data.source_path],
    ["Campaign", [data.attribution?.utm_source, data.attribution?.utm_medium, data.attribution?.utm_campaign, data.attribution?.utm_term].filter(Boolean).join(" / ")],
    ["Google click ID", data.attribution?.gclid || data.attribution?.gbraid || data.attribution?.wbraid || ""],
    ["Landing page", data.attribution?.landing_page ?? ""],
    ["Came from", data.attribution?.referrer ?? ""],
  ];
  const filled = rows.filter(([, value]) => value);

  const text = [kind, "", ...filled.map(([label, value]) => `${label}: ${value}`), "", "Message:", data.message || "(no message)"].join("\n");

  const table = filled
    .map(([label, value, href]) => {
      const shown = href
        ? `<a href="${escapeHtml(href)}" style="color:#6d28d9;text-decoration:none;">${escapeHtml(value)}</a>`
        : escapeHtml(value);
      return `<tr>
<td style="${FONT}padding:11px 16px 11px 0;border-bottom:1px solid #e5ece9;color:#6b7c75;font-size:13px;vertical-align:top;width:112px;">${label}</td>
<td style="${FONT}padding:11px 0;border-bottom:1px solid #e5ece9;color:#10241c;font-size:15px;font-weight:600;word-break:break-word;">${shown}</td>
</tr>`;
    })
    .join("\n");

  // WhatsApp links need the country code, so only offer one when the visitor typed it.
  const whatsapp = data.phone.startsWith("+")
    ? `https://wa.me/${data.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${data.full_name}, this is Next Digitech. Thank you for your enquiry about ${data.service}.`)}`
    : "";

  const actions = [
    data.email ? button(`mailto:${data.email}?subject=${encodeURIComponent(`Your enquiry about ${data.service}`)}`, "Reply by email", "#6d28d9", "#ffffff") : "",
    whatsapp ? button(whatsapp, "Message on WhatsApp", "#1f9d55", "#ffffff") : "",
    button(`tel:${data.phone.replace(/[^\d+]/g, "")}`, "Call", "#eef4f1", "#10241c"),
  ].join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#f1f5f3;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(`${data.full_name} is asking about ${data.service}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f3;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;">
<tr><td style="background:#07110e;padding:22px 28px;">
<span style="${FONT}color:#ffffff;font-size:20px;font-weight:700;">Next <span style="color:#6ee7b7;">Digitech</span></span>
</td></tr>
<tr><td style="padding:28px 28px 8px;">
<span style="${FONT}display:inline-block;padding:5px 12px;border-radius:999px;background:#ede9fe;color:#6d28d9;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;">${kind}</span>
<h1 style="${FONT}margin:14px 0 4px;color:#10241c;font-size:24px;line-height:1.3;">${escapeHtml(data.full_name)}</h1>
<p style="${FONT}margin:0;color:#6b7c75;font-size:15px;">${[data.business_name, data.service].filter(Boolean).map(escapeHtml).join(" &middot; ")}</p>
</td></tr>
<tr><td style="padding:12px 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${table}
</table>
</td></tr>
<tr><td style="padding:20px 28px 0;">
<p style="${FONT}margin:0 0 8px;color:#6b7c75;font-size:13px;">Message</p>
<div style="${FONT}padding:14px 16px;border-radius:12px;border-left:4px solid #8b5cf6;background:#f4f8f6;color:#10241c;font-size:15px;line-height:1.6;white-space:pre-wrap;word-break:break-word;">${escapeHtml(data.message || "(no message)")}</div>
</td></tr>
<tr><td style="padding:24px 28px 20px;">${actions}</td></tr>
<tr><td style="${FONT}padding:16px 28px;border-top:1px solid #e5ece9;color:#8a9a93;font-size:12px;">Sent from the contact form on your website.</td></tr>
</table>
</td></tr></table>
</body>
</html>`;

  return { subject, html, text };
}
