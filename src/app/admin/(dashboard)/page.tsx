import Link from "next/link";
import { AdminHeader, cell, EmailBadge, formatDateTime, Panel, RowLink, Table } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { isDate, TIME_ZONE } from "@/lib/admin/lead-filters";
import { getMetrics } from "@/lib/admin/metrics";
import { LEAD_STATUSES, statusLabel } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";
import { getSettings } from "@/lib/content";
import { query } from "@/lib/db";
import { formatDate, formatInr } from "@/lib/format";

export const metadata = { title: "Overview" };

const day = (offset: number) => new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE() }).format(Date.now() - offset * 86_400_000);
const money = (value: number | null) => (value === null ? "—" : formatInr(value));

export default async function OverviewPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  await requireAdmin();
  const params = await searchParams;
  const from = isDate(params.from) ? params.from : day(29);
  const to = isDate(params.to) ? params.to : day(0);
  const m = await getMetrics(from, to);
  const tiles: [string, string | number, string?][] = [
    ["Total leads", m.total],
    ["Today’s leads", m.today, "Regardless of the dates"],
    ["Google Ads leads", m.google_ads],
    ["Organic leads", m.organic, "From search, not ads"],
    ["Qualified leads", m.qualified],
    ["Converted customers", m.converted],
    ["Lost leads", m.lost],
    ["Conversion rate", m.conversionRate === null ? "—" : `${(m.conversionRate * 100).toFixed(1)}%`, "Converted ÷ leads"],
    ["Advertising spend", formatInr(m.spend), "From Ad spend entries"],
    ["Cost per lead", money(m.costPerLead), "Spend ÷ paid leads"],
    ["Cost per qualified lead", money(m.costPerQualified), "Spend ÷ paid qualified"],
    ["Acquisition cost", money(m.acquisitionCost), "Spend ÷ paid customers"],
    ["Monthly recurring revenue", formatInr(m.mrr), "All converted customers"],
  ];
  const [counts, recent, settings] = await Promise.all([
    query<{ status: string; count: number }>("SELECT status, count(*)::int AS count FROM leads GROUP BY status"),
    query<{ id: string; full_name: string; business_name: string; service: string; email_status: "sent"; created_at: Date }>(
      "SELECT id, full_name, business_name, service, email_status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 6",
    ),
    getSettings(),
  ]);
  const count = (status: string) => counts.find((row) => row.status === status)?.count ?? 0;

  const warnings = [
    !(process.env.RESEND_API_KEY || process.env.SMTP_HOST) && "Email is not set up: enquiries are saved here but not emailed. Set RESEND_API_KEY or the SMTP_* variables.",
    !(process.env.LEAD_NOTIFY_EMAIL || settings.contact_email) && "No address to notify. Set LEAD_NOTIFY_EMAIL or the business email in Settings.",
    !settings.contact_email && "No business email, so it is not shown on the website. Add it in Settings.",
    !process.env.APP_SECRET && "APP_SECRET is not set. Add a long random value before going live.",
  ].filter((warning): warning is string => Boolean(warning));

  return (
    <>
      <AdminHeader title="Overview" />
      {warnings.length > 0 && (
        <ul className="mb-6 space-y-1.5 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4 text-sm text-amber-100">
          {warnings.map((warning) => <li key={warning}>{warning}</li>)}
        </ul>
      )}
      <form key={`${from}${to}`} action="/admin" className="mb-4 flex flex-wrap items-end gap-2">
        <label className="text-xs text-slate-400">From<input type="date" name="from" defaultValue={from} className="field mt-1 !py-1.5" /></label>
        <label className="text-xs text-slate-400">To<input type="date" name="to" defaultValue={to} className="field mt-1 !py-1.5" /></label>
        <Button type="submit" size="sm">Show</Button>
        {[7, 30, 90].map((days) => (
          <Link key={days} href={`/admin?from=${day(days - 1)}&to=${day(0)}`} className="rounded-full px-3 py-2 text-sm text-slate-400 hover:text-white">{days} days</Link>
        ))}
      </form>
      <ul className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map(([label, value, note]) => (
          <li key={label}>
            <Panel className="h-full p-4">
              <p className="text-xs text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
              {note && <p className="mt-1 text-xs text-slate-500">{note}</p>}
            </Panel>
          </li>
        ))}
      </ul>
      <ul className="mb-8 flex flex-wrap gap-2">
        {LEAD_STATUSES.map((status) => (
          <li key={status}>
            <Link href={`/admin/leads?status=${status}`} className="block rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-300 capitalize hover:border-white/30">
              {statusLabel(status)}: <strong className="text-white">{count(status)}</strong>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mb-3 text-sm font-semibold">Follow-ups due</h2>
      <div className="mb-8">
        <Table head={["Name", "Phone", "Status", "Assigned to", "Due"]} empty={m.due.length === 0}>
          {m.due.map((lead) => (
            <tr key={lead.id}>
              <td className={cell}><RowLink href={`/admin/leads/${lead.id}`}>{lead.full_name}</RowLink></td>
              <td className={cell}>{lead.phone}</td>
              <td className={`${cell} capitalize`}>{statusLabel(lead.status)}</td>
              <td className={cell}>{lead.assigned_to || "—"}</td>
              <td className={`${cell} whitespace-nowrap`}>{formatDate(lead.follow_up_on)}</td>
            </tr>
          ))}
        </Table>
      </div>

      <h2 className="mb-3 text-sm font-semibold">Campaigns</h2>
      <div className="mb-8">
        <Table head={["Campaign", "Leads", "Qualified", "Customers", "Revenue", "Spend", "Cost per lead"]} empty={m.campaigns.length === 0}>
          {m.campaigns.map((row) => (
            <tr key={row.campaign}>
              <td className={cell}>{row.campaign || "(no campaign tag)"}</td>
              <td className={cell}>{row.leads}</td>
              <td className={cell}>{row.qualified}</td>
              <td className={cell}>{row.converted}</td>
              <td className={cell}>{formatInr(row.revenue)}</td>
              <td className={cell}>{formatInr(row.spend)}</td>
              <td className={cell}>{row.spend && row.leads ? formatInr(row.spend / row.leads) : "—"}</td>
            </tr>
          ))}
        </Table>
      </div>

      <h2 className="mb-3 text-sm font-semibold">Latest inquiries</h2>
      <Table head={["Name", "Business", "Service", "Received", "Email"]} empty={recent.length === 0}>
        {recent.map((row) => (
          <tr key={row.id}>
            <td className={cell}><RowLink href={`/admin/inquiries/${row.id}`}>{row.full_name}</RowLink></td>
            <td className={cell}>{row.business_name}</td>
            <td className={cell}>{row.service}</td>
            <td className={`${cell} whitespace-nowrap text-slate-400`}>{formatDateTime(row.created_at)}</td>
            <td className={cell}><EmailBadge status={row.email_status} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
