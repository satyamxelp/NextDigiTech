import { LEAD_STATUSES } from "./resources";

/* One definition of "which leads", shared by the list, the overview and the CSV export. */

export const TIME_ZONE = () => process.env.ADMIN_TIME_ZONE || "Asia/Kolkata";

const PAID_MEDIUM = "('cpc', 'ppc', 'paid', 'paidsearch', 'paid_social', 'paidsocial')";
export const GOOGLE_ADS_SQL = `(gclid <> '' OR gbraid <> '' OR wbraid <> '' OR (lower(utm_source) = 'google' AND lower(utm_medium) IN ${PAID_MEDIUM}))`;
export const PAID_SQL = `(${GOOGLE_ADS_SQL} OR lower(utm_medium) IN ${PAID_MEDIUM})`;
export const ORGANIC_SQL = `(NOT ${PAID_SQL} AND (lower(utm_medium) = 'organic' OR referrer ~* '^https?://([^/]*\\.)?(google|bing|duckduckgo|yahoo|ecosia)\\.'))`;

export const CHANNELS = { google_ads: ["Google Ads", GOOGLE_ADS_SQL], paid: ["All paid", PAID_SQL], organic: ["Organic search", ORGANIC_SQL] } as const;

export const isDate = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().startsWith(value);

export interface LeadFilters {
  status?: (typeof LEAD_STATUSES)[number];
  channel?: keyof typeof CHANNELS;
  q: string;
  from: string;
  to: string;
  assigned: string;
  campaign: string;
}

export function parseLeadFilters(params: Record<string, string | string[] | undefined>): LeadFilters {
  const text = (key: string) => (typeof params[key] === "string" ? (params[key] as string).trim().slice(0, 100) : "");
  return {
    status: LEAD_STATUSES.find((item) => item === params.status),
    channel: Object.keys(CHANNELS).find((item) => item === params.channel) as LeadFilters["channel"],
    q: text("q"),
    from: isDate(params.from) ? params.from : "",
    to: isDate(params.to) ? params.to : "",
    assigned: text("assigned"),
    campaign: text("campaign"),
  };
}

/** Values only ever reach SQL as bound parameters; the channel picks one of the fixed expressions above. */
export function leadWhere(filters: LeadFilters): { where: string; values: unknown[] } {
  const values: unknown[] = [];
  const bind = (value: unknown) => `$${values.push(value)}`;
  const parts = ["TRUE"];
  if (filters.status) parts.push(`status = ${bind(filters.status)}`);
  if (filters.channel) parts.push(CHANNELS[filters.channel][1]);
  if (filters.q) parts.push(`strpos(lower(concat_ws(' ', full_name, business_name, email, phone, business_type)), lower(${bind(filters.q)})) > 0`);
  if (filters.from || filters.to) {
    const day = `(created_at AT TIME ZONE ${bind(TIME_ZONE())})::date`;
    if (filters.from) parts.push(`${day} >= ${bind(filters.from)}::date`);
    if (filters.to) parts.push(`${day} <= ${bind(filters.to)}::date`);
  }
  if (filters.assigned) parts.push(`lower(assigned_to) = lower(${bind(filters.assigned)})`);
  if (filters.campaign) parts.push(`utm_campaign = ${bind(filters.campaign)}`);
  return { where: parts.join(" AND "), values };
}
