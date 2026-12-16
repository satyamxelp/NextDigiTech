import Link from "next/link";
import { AdminHeader, cell, EmailBadge, formatDateTime, Panel, RowLink, Table } from "@/components/admin/ui";
import { LEAD_STATUSES } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";
import { getSettings } from "@/lib/content";
import { query } from "@/lib/db";

export const metadata = { title: "Overview" };

export default async function OverviewPage() {
  await requireAdmin();
  const [counts, recent, settings] = await Promise.all([
    query<{ status: string; count: number }>("SELECT status, count(*)::int AS count FROM leads GROUP BY status"),
    query<{ id: string; full_name: string; business_name: string; service: string; email_status: "sent"; created_at: Date }>(
      "SELECT id, full_name, business_name, service, email_status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 6",
    ),
    getSettings(),
  ]);
  const count = (status: string) => counts.find((row) => row.status === status)?.count ?? 0;

  const warnings = [
    !process.env.SMTP_HOST && "Email is not set up: enquiries are saved here but not emailed. Set the SMTP_* variables.",
    !(process.env.LEAD_NOTIFY_EMAIL || settings.contact_email) && "No address to notify. Set LEAD_NOTIFY_EMAIL or the business email in Settings.",
    !settings.whatsapp_number && "No WhatsApp number, so the WhatsApp buttons are hidden. Add it in Settings.",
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
      <ul className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-5">
        {LEAD_STATUSES.map((status) => (
          <li key={status}>
            <Link href={`/admin/leads?status=${status}`} className="block">
              <Panel className="p-4 transition hover:border-white/25">
                <p className="text-xs text-slate-400 capitalize">{status} leads</p>
                <p className="mt-2 text-3xl font-semibold text-white">{count(status)}</p>
              </Panel>
            </Link>
          </li>
        ))}
      </ul>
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
