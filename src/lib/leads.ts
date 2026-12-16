import "server-only";
import type { ContactData } from "./validation/contact";
import { transaction } from "./db";

/**
 * Stores the enquiry and puts it in the pipeline in one transaction, so a submission
 * can never be saved without showing up as a lead. A repeat enquiry from someone
 * whose lead is still open is noted on that lead instead of creating a duplicate.
 */
export async function createInquiry(data: ContactData): Promise<string> {
  return transaction(async (client) => {
    const inserted = await client.query<{ id: string }>(
      `INSERT INTO inquiries (full_name, business_name, email, phone, website_url, service, budget,
         message, intent, preferred_date, preferred_time, timezone, source_path)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id`,
      [
        data.full_name, data.business_name, data.email, data.phone, data.website_url, data.service,
        data.budget, data.message, data.intent, data.preferred_date || null, data.preferred_time,
        data.timezone, data.source_path,
      ],
    );
    const inquiryId = inserted.rows[0]!.id;

    // Serialises concurrent submissions from one address so both cannot create a lead.
    await client.query("SELECT pg_advisory_xact_lock(hashtext(lower($1)))", [data.email]);
    const existing = await client.query<{ id: string }>(
      `SELECT id FROM leads WHERE $1 <> '' AND lower(email) = lower($1) AND status NOT IN ('converted', 'lost')
       ORDER BY created_at DESC LIMIT 1`,
      [data.email],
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
        `INSERT INTO leads (full_name, business_name, email, phone, service, budget, source, inquiry_id)
         VALUES ($1,$2,$3,$4,$5,$6,'website',$7)`,
        [data.full_name, data.business_name, data.email, data.phone, data.service, data.budget, inquiryId],
      );
    }
    return inquiryId;
  });
}
