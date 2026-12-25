import { LeadStatusSelect } from "@/components/admin/actions";
import { AdminHeader, cell, formatDateTime, RowLink, Table } from "@/components/admin/ui";
import { Button, ButtonLink, buttonClasses } from "@/components/ui/button";
import { CHANNELS, leadWhere, parseLeadFilters } from "@/lib/admin/lead-filters";
import { LEAD_STATUSES, statusLabel, type LeadStatus } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";
import { query } from "@/lib/db";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Leads" };

interface Lead {
  id: string;
  full_name: string;
  business_name: string;
  business_type: string;
  email: string;
  phone: string;
  service: string;
  status: LeadStatus;
  source: string;
  utm_source: string;
  utm_campaign: string;
  gclid: string;
  assigned_to: string;
  follow_up_on: string | null;
  created_at: Date;
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function LeadsPage({ searchParams }: Props) {
  await requireAdmin();
  const filters = parseLeadFilters(await searchParams);
  const { where, values } = leadWhere(filters);
  const rows = await query<Lead>(`SELECT * FROM leads WHERE ${where} ORDER BY created_at DESC LIMIT 300`, values);
  const active = new URLSearchParams(Object.entries(filters).filter((entry): entry is [string, string] => Boolean(entry[1]))).toString();
  const filterKey = active || "all";

  return (
    <>
      <AdminHeader title="Leads" description="Website enquiries appear here automatically. Add leads from calls or referrals by hand.">
        <div className="flex flex-wrap gap-2">
          <a className={buttonClasses({ size: "sm", variant: "secondary" })} href={`/api/admin/export?type=leads&${active}`}>Export CSV</a>
          <a className={buttonClasses({ size: "sm", variant: "secondary" })} href={`/api/admin/export?type=google-offline&${active}`}>Google Ads offline conversions</a>
          <ButtonLink href="/admin/leads/new" size="sm">Add lead</ButtonLink>
        </div>
      </AdminHeader>
      <form key={filterKey} action="/admin/leads" className="mb-4 grid gap-2 sm:grid-cols-3 xl:grid-cols-4">
        <input type="search" name="q" defaultValue={filters.q} placeholder="Name, email, phone" aria-label="Search leads" className="field !py-1.5" />
        <select name="status" defaultValue={filters.status ?? ""} aria-label="Status" className="field !py-1.5 capitalize">
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((value) => <option key={value} value={value}>{statusLabel(value)}</option>)}
        </select>
        <select name="channel" defaultValue={filters.channel ?? ""} aria-label="Channel" className="field !py-1.5">
          <option value="">All channels</option>
          {Object.entries(CHANNELS).map(([value, [label]]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <input name="campaign" defaultValue={filters.campaign} placeholder="Campaign (utm_campaign)" aria-label="Campaign" className="field !py-1.5" />
        <input name="assigned" defaultValue={filters.assigned} placeholder="Assigned to" aria-label="Assigned to" className="field !py-1.5" />
        <input type="date" name="from" defaultValue={filters.from} aria-label="Added from" className="field !py-1.5" />
        <input type="date" name="to" defaultValue={filters.to} aria-label="Added until" className="field !py-1.5" />
        <div className="flex gap-2">
          <Button type="submit" size="sm">Apply</Button>
          <ButtonLink href="/admin/leads" size="sm" variant="ghost">Clear</ButtonLink>
        </div>
      </form>
      <Table head={["Name", "Contact", "Service", "Source", "Follow up", "Added", "Status"]} empty={rows.length === 0}>
        {rows.map((lead) => (
          <tr key={lead.id}>
            <td className={cell}>
              <RowLink href={`/admin/leads/${lead.id}`}>{lead.full_name}</RowLink>
              <span className="block text-xs text-slate-500">{lead.business_name || lead.business_type}</span>
            </td>
            <td className={cell}>
              {lead.phone}
              <span className="block text-xs text-slate-500">{lead.email}</span>
            </td>
            <td className={cell}>{lead.service || "—"}</td>
            <td className={cell}>
              {lead.gclid ? "Google Ads" : lead.utm_source || <span className="capitalize">{lead.source}</span>}
              <span className="block text-xs text-slate-500">{lead.utm_campaign}</span>
            </td>
            <td className={`${cell} whitespace-nowrap text-slate-400`}>
              {lead.follow_up_on ? formatDate(lead.follow_up_on) : "—"}
              <span className="block text-xs text-slate-500">{lead.assigned_to}</span>
            </td>
            <td className={`${cell} whitespace-nowrap text-slate-400`}>{formatDateTime(lead.created_at)}</td>
            <td className={cell}><LeadStatusSelect key={lead.status} id={lead.id} status={lead.status} name={lead.full_name} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
