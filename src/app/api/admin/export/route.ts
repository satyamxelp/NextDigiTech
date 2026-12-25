import { toCsv } from "@/lib/admin/csv";
import { leadWhere, parseLeadFilters, TIME_ZONE } from "@/lib/admin/lead-filters";
import { getAdmin } from "@/lib/auth/session";
import { query } from "@/lib/db";
import { jsonError } from "@/lib/http";

const COLUMNS = [
  "created_at", "full_name", "business_name", "business_type", "phone", "email", "service", "budget", "status", "assigned_to",
  "follow_up_on", "deal_value_inr", "monthly_value_inr", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "gclid", "gbraid", "wbraid", "landing_page", "referrer", "notes",
];

const download = (body: string, name: string) =>
  new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });

/** A read-only download for a signed-in admin. */
export async function GET(request: Request) {
  if (!(await getAdmin())) return jsonError(401, "Sign in to export.");
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const { where, values } = leadWhere(parseLeadFilters(params));

  // Google Ads "import conversions from clicks" format: one row per stage reached, for leads with a click ID.
  if (params.type === "google-offline") {
    const zone = values.push(TIME_ZONE());
    const qualified = values.push(process.env.GOOGLE_ADS_QUALIFIED_CONVERSION_NAME || "qualified_lead");
    const converted = values.push(process.env.GOOGLE_ADS_CONVERTED_CONVERSION_NAME || "converted_customer");
    const rows = await query<{ gclid: string; name: string; at: string; value: number | null }>(
      `WITH chosen AS (SELECT * FROM leads WHERE ${where} AND gclid <> '' AND status <> 'spam')
       SELECT gclid, $${qualified}::text AS name, to_char(qualified_at AT TIME ZONE $${zone}, 'YYYY-MM-DD HH24:MI:SS') AS at, NULL::int AS value
         FROM chosen WHERE qualified_at IS NOT NULL
       UNION ALL
       SELECT gclid, $${converted}::text, to_char(converted_at AT TIME ZONE $${zone}, 'YYYY-MM-DD HH24:MI:SS'), deal_value_inr + monthly_value_inr
         FROM chosen WHERE converted_at IS NOT NULL
       ORDER BY 3`,
      values,
    );
    const table = toCsv([
      ["Google Click ID", "Conversion Name", "Conversion Time", "Conversion Value", "Conversion Currency"],
      ...rows.map((row) => [row.gclid, row.name, row.at, row.value || "", row.value ? "INR" : ""]),
    ]);
    return download(`Parameters:TimeZone=${TIME_ZONE()}\r\n${table}`, "google-offline-conversions");
  }

  const rows = await query<Record<string, unknown>>(`SELECT * FROM leads WHERE ${where} ORDER BY created_at DESC LIMIT 10000`, values);
  const cellValue = (value: unknown) => (value instanceof Date ? value.toISOString() : value);
  return download(`\uFEFF${toCsv([COLUMNS, ...rows.map((row) => COLUMNS.map((column) => cellValue(row[column])))])}`, "leads");
}
