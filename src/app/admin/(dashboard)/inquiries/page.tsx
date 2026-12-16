import { AdminHeader, cell, EmailBadge, formatDateTime, RowLink, Table } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { query } from "@/lib/db";

export const metadata = { title: "Inquiries" };

interface Row {
  id: string;
  full_name: string;
  business_name: string;
  service: string;
  intent: string;
  email_status: "sent" | "pending" | "failed" | "not_configured";
  created_at: Date;
}

export default async function InquiriesPage() {
  await requireAdmin();
  const rows = await query<Row>(
    "SELECT id, full_name, business_name, service, intent, email_status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 300",
  );
  return (
    <>
      <AdminHeader title="Inquiries" description="Every submission from the website’s contact form, newest first." />
      <Table head={["Name", "Business", "Service", "Type", "Received", "Email"]} empty={rows.length === 0}>
        {rows.map((row) => (
          <tr key={row.id}>
            <td className={cell}><RowLink href={`/admin/inquiries/${row.id}`}>{row.full_name}</RowLink></td>
            <td className={cell}>{row.business_name}</td>
            <td className={cell}>{row.service}</td>
            <td className={cell}>{row.intent === "consultation" ? "Consultation" : "Enquiry"}</td>
            <td className={`${cell} whitespace-nowrap text-slate-400`}>{formatDateTime(row.created_at)}</td>
            <td className={cell}><EmailBadge status={row.email_status} /></td>
          </tr>
        ))}
      </Table>
    </>
  );
}
