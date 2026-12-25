import "server-only";
import { query } from "../db";
import { GOOGLE_ADS_SQL, ORGANIC_SQL, PAID_SQL, TIME_ZONE } from "./lead-filters";

/* Every figure comes from stored records. A ratio with nothing to divide is null and shown as a dash. */

const ratio = (top: number, bottom: number) => (top > 0 && bottom > 0 ? top / bottom : null);

export async function getMetrics(from: string, to: string) {
  const zone = TIME_ZONE();
  const inRange = "(created_at AT TIME ZONE $1)::date BETWEEN $2::date AND $3::date AND status <> 'spam'";
  const [[totals], [now], [spend], campaigns, due] = await Promise.all([
    query<Record<"total" | "google_ads" | "organic" | "qualified" | "converted" | "lost" | "paid" | "paid_qualified" | "paid_converted", number>>(
      `SELECT count(*)::int AS total,
         count(*) FILTER (WHERE ${GOOGLE_ADS_SQL})::int AS google_ads,
         count(*) FILTER (WHERE ${ORGANIC_SQL})::int AS organic,
         count(*) FILTER (WHERE qualified_at IS NOT NULL)::int AS qualified,
         count(*) FILTER (WHERE status = 'converted')::int AS converted,
         count(*) FILTER (WHERE status = 'lost')::int AS lost,
         count(*) FILTER (WHERE ${PAID_SQL})::int AS paid,
         count(*) FILTER (WHERE ${PAID_SQL} AND qualified_at IS NOT NULL)::int AS paid_qualified,
         count(*) FILTER (WHERE ${PAID_SQL} AND status = 'converted')::int AS paid_converted
       FROM leads WHERE ${inRange}`,
      [zone, from, to],
    ),
    query<{ today: number; mrr: number }>(
      `SELECT count(*) FILTER (WHERE (created_at AT TIME ZONE $1)::date = (now() AT TIME ZONE $1)::date AND status <> 'spam')::int AS today,
         COALESCE(sum(monthly_value_inr) FILTER (WHERE status = 'converted'), 0)::int AS mrr
       FROM leads`,
      [zone],
    ),
    query<{ amount: number }>("SELECT COALESCE(sum(amount_inr), 0)::int AS amount FROM ad_spend WHERE spend_date BETWEEN $1 AND $2", [from, to]),
    query<{ campaign: string; leads: number; qualified: number; converted: number; revenue: number; spend: number }>(
      `WITH l AS (
         SELECT utm_campaign AS campaign, count(*)::int AS leads,
           count(*) FILTER (WHERE qualified_at IS NOT NULL)::int AS qualified,
           count(*) FILTER (WHERE status = 'converted')::int AS converted,
           COALESCE(sum(deal_value_inr + monthly_value_inr) FILTER (WHERE status = 'converted'), 0)::int AS revenue
         FROM leads WHERE ${inRange} GROUP BY 1
       ), s AS (
         SELECT campaign, sum(amount_inr)::int AS spend FROM ad_spend WHERE spend_date BETWEEN $2 AND $3 GROUP BY 1
       )
       SELECT COALESCE(l.campaign, s.campaign) AS campaign, COALESCE(leads, 0) AS leads, COALESCE(qualified, 0) AS qualified,
         COALESCE(converted, 0) AS converted, COALESCE(revenue, 0) AS revenue, COALESCE(spend, 0) AS spend
       FROM l FULL JOIN s ON l.campaign = s.campaign
       ORDER BY 2 DESC, 6 DESC LIMIT 50`,
      [zone, from, to],
    ),
    query<{ id: string; full_name: string; follow_up_on: string; status: string; assigned_to: string; phone: string }>(
      `SELECT id, full_name, follow_up_on, status, assigned_to, phone FROM leads
       WHERE follow_up_on <= (now() AT TIME ZONE $1)::date AND status NOT IN ('converted', 'lost', 'spam')
       ORDER BY follow_up_on LIMIT 20`,
      [zone],
    ),
  ]);
  const t = totals!;
  return {
    ...t,
    ...now!,
    spend: spend!.amount,
    costPerLead: ratio(spend!.amount, t.paid),
    costPerQualified: ratio(spend!.amount, t.paid_qualified),
    acquisitionCost: ratio(spend!.amount, t.paid_converted),
    conversionRate: t.total ? t.converted / t.total : null,
    campaigns,
    due,
  };
}
