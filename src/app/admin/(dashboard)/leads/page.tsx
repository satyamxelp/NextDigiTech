import Link from "next/link";
import { LeadStatusSelect } from "@/components/admin/actions";
import { AdminHeader, cell, formatDateTime, RowLink, Table } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";
import { query } from "@/lib/db";

export const metadata = { title: "Leads" };

interface Lead {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  service: string;
  status: LeadStatus;
  source: string;
  created_at: Date;
}

type Props = { searchParams: Promise<{ status?: string; q?: string }> };

export default async function LeadsPage({ searchParams }: Props) {
  await requireAdmin();
  const params = await searchParams;
  const status = LEAD_STATUSES.find((item) => item === params.status);
  const search = (typeof params.q === "string" ? params.q : "").trim().slice(0, 100);
  const rows = await query<Lead>(
    `SELECT * FROM leads
     WHERE ($1::text IS NULL OR status = $1)
       AND ($2 = '' OR strpos(lower(concat_ws(' ', full_name, business_name, email, phone)), lower($2)) > 0)
     ORDER BY created_at DESC LIMIT 300`,
    [status ?? null, search],
  );
  const tab = (value?: LeadStatus) => {
    const next = new URLSearchParams({ ...(value && { status: value }), ...(search && { q: search }) }).toString();
    return `/admin/leads${next ? `?${next}` : ""}`;
  };

  return (
    <>
      <AdminHeader title="Leads" description="Website enquiries appear here automatically. Add leads from calls or referrals by hand.">
        <ButtonLink href="/admin/leads/new" size="sm">Add lead</ButtonLink>
      </AdminHeader>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Filter by status" className="flex flex-wrap gap-1">
          {[undefined, ...LEAD_STATUSES].map((value) => (
            <Link key={value ?? "all"} href={tab(value)} aria-current={status === value ? "page" : undefined} className={`rounded-full px-3 py-1.5 text-sm capitalize ${status === value ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>
              {value ?? "all"}
            </Link>
          ))}
        </nav>
        <form action="/admin/leads" className="flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <input key={search} type="search" name="q" defaultValue={search} placeholder="Search name, email, phone" aria-label="Search leads" className="field !w-60 !py-1.5" />
        </form>
      </div>
      <Table head={["Name", "Contact", "Service", "Source", "Added", "Status"]} empty={rows.length === 0}>
        {rows.map((lead) => (
          <tr key={lead.id}>
            <td className={cell}>
              <RowLink href={`/admin/leads/${lead.id}`}>{lead.full_name}</RowLink>
              <span className="block text-xs text-slate-500">{lead.business_name}</span>
            </td>
            <td className={cell}>
              {lead.email}
              <span className="block text-xs text-slate-500">{lead.phone}</span>
            </td>
            <td className={cell}>{lead.service || "—"}</td>
            <td className={`${cell} capitalize`}>{lead.source}</td>
            <td className={`${cell} whitespace-nowrap text-slate-400`}>{formatDateTime(lead.created_at)}</td>
            <td className={cell}><LeadStatusSelect key={lead.status} id={lead.id} status={lead.status} name={lead.full_name} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
