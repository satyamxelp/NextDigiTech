import "server-only";
import type { ContactData } from "./validation/contact";
import { ATTRIBUTION_KEYS } from "./validation/options";
import { transaction } from "./db";

/**
 * Stores the enquiry and puts it in the pipeline in one transaction, so a submission
 * can never be saved without showing up as a lead. A repeat enquiry from someone
 * whose lead is still open is noted on that lead instead of creating a duplicate.
 */
export async function createInquiry(data: ContactData): Promise<{ id: string; duplicate: boolean }> {
  const tracked = ATTRIBUTION_KEYS.map((key) => data.attribution?.[key] ?? "");
  const trackedColumns = ATTRIBUTION_KEYS.join(", ");
  const placeholders = (from: number, count: number) => Array.from({ length: count }, (_, i) => `$${from + i}`).join(",");

  return transaction(async (client) => {
    const inserted = await client.query<{ id: string }>(
      `INSERT INTO inquiries (full_name, business_name, email, phone, website_url, service, budget,
         message, intent, preferred_date, preferred_time, timezone, source_path, business_type, submission_id,
         ${trackedColumns})
       VALUES (${placeholders(1, 15 + tracked.length)})
       ON CONFLICT (submission_id) DO NOTHING RETURNING id`,
      [
        data.full_name, data.business_name, data.email, data.phone, data.website_url, data.service,
        data.budget, data.message, data.intent, data.preferred_date || null, data.preferred_time,
        data.timezone, data.source_path, data.business_type ?? "", data.submission_id ?? null, ...tracked,
      ],
    );
    // The same form sent again: nothing new to store or announce.
    if (!inserted.rows[0]) {
      const first = await client.query<{ id: string }>("SELECT id FROM inquiries WHERE submission_id = $1", [data.submission_id]);
      return { id: first.rows[0]!.id, duplicate: true };
    }
    const inquiryId = inserted.rows[0].id;

    // Landing-page leads have no email, so the last ten digits of the phone identify a person too.
    const phone = data.phone.replace(/\D/g, "").slice(-10);
    await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [phone]);
    const existing = await client.query<{ id: string }>(
      `SELECT id FROM leads
       WHERE (($1 <> '' AND lower(email) = lower($1)) OR right(regexp_replace(phone, '\\D', '', 'g'), 10) = $2)
         AND status NOT IN ('converted', 'lost', 'spam')
       ORDER BY created_at DESC LIMIT 1`,
      [data.email, phone],
    );

    if (existing.rows[0]) {
      await client.query(
        `UPDATE leads SET inquiry_id = $2,
           notes = concat_ws(E'\n', nullif(notes, ''), 'Sent another enquiry on ' || to_char(now(), 'YYYY-MM-DD') || '.')
         WHERE id = $1`,
        [existing.rows[0].id, inquiryId],
      );
    } else {
      await client.query(
        `INSERT INTO leads (full_name, business_name, email, phone, service, budget, source, inquiry_id, business_type,
           ${trackedColumns})
         VALUES ($1,$2,$3,$4,$5,$6,'website',$7,$8,${placeholders(9, tracked.length)})`,
        [data.full_name, data.business_name, data.email, data.phone, data.service, data.budget, inquiryId, data.business_type ?? "", ...tracked],
      );
    }
    return { id: inquiryId, duplicate: false };
  });
}
