import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton, ResendButton } from "@/components/admin/actions";
import { AdminHeader, EmailBadge, formatDateTime, Panel } from "@/components/admin/ui";
import { buttonClasses } from "@/components/ui/button";
import { isUuid } from "@/lib/admin/repository";
import { requireAdmin } from "@/lib/auth/session";
import { query } from "@/lib/db";
import { formatDate, whatsappLink } from "@/lib/format";

export const metadata = { title: "Inquiry" };

interface Inquiry {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  website_url: string;
  service: string;
  budget: string;
  message: string;
  intent: string;
  preferred_date: string | null;
  preferred_time: string;
  timezone: string;
  source_path: string;
  email_status: "sent" | "pending" | "failed" | "not_configured";
  email_error: string;
  created_at: Date;
}

export default async function InquiryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const [inquiry] = await query<Inquiry>("SELECT * FROM inquiries WHERE id = $1", [id]);
  if (!inquiry) notFound();

  const details: [string, string][] = [
    ["Business", inquiry.business_name || "—"],
    ["Business type", (inquiry as Inquiry & { business_type?: string }).business_type || "—"],
    ["Email", inquiry.email],
    ["Phone / WhatsApp", inquiry.phone],
    ["Website", inquiry.website_url || "—"],
    ["Service", inquiry.service],
    ["Monthly budget", inquiry.budget],
    ...(inquiry.intent === "consultation"
      ? ([
          ["Preferred date", inquiry.preferred_date ? formatDate(inquiry.preferred_date) : "Any day"],
          ["Preferred time", `${inquiry.preferred_time || "Any time"}${inquiry.timezone ? ` (${inquiry.timezone})` : ""}`],
        ] as [string, string][])
      : []),
    ["Sent from", inquiry.source_path || "—"],
  ];

  return (
    <>
      <Link href="/admin/inquiries" className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="size-4" aria-hidden /> All inquiries
      </Link>
      <AdminHeader title={inquiry.full_name} description={`${inquiry.intent === "consultation" ? "Consultation request" : "Enquiry"} · ${formatDateTime(inquiry.created_at)}`}>
        <div className="flex gap-2">
          {inquiry.email && <a className={buttonClasses({ size: "sm" })} href={`mailto:${inquiry.email}`}>Reply by email</a>}
          {/* wa.me needs a country code, so only offer it when the number was given with one. */}
          {inquiry.phone.startsWith("+") && (
            <a className={buttonClasses({ size: "sm", variant: "secondary" })} href={whatsappLink(inquiry.phone, `Hi ${inquiry.full_name}, thanks for contacting NEXT DIGITECH.`)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          )}
        </div>
      </AdminHeader>
      <Panel className="p-6">
        <dl className="grid gap-5 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-slate-500">{label}</dt>
              <dd className="mt-1 text-sm break-words text-white">{value}</dd>
            </div>
          ))}
          <div className="sm:col-span-2">
            <dt className="text-xs text-slate-500">Message</dt>
            <dd className="mt-1 text-sm leading-6 break-words whitespace-pre-wrap text-slate-200">{inquiry.message || "—"}</dd>
          </div>
        </dl>
      </Panel>
      <Panel className="mt-4 p-6">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold">Email notification</h2>
          <EmailBadge status={inquiry.email_status} />
        </div>
        {inquiry.email_error && <p className="mt-2 text-sm break-words text-slate-400">{inquiry.email_error}</p>}
        <div className="mt-4"><ResendButton id={inquiry.id} /></div>
      </Panel>
      <div className="mt-6">
        <DeleteButton url={`/api/admin/inquiries/${inquiry.id}`} redirectTo="/admin/inquiries" label="Delete inquiry" />
        <p className="mt-2 text-xs text-slate-500">To erase a person’s data, also delete their entry under Leads.</p>
      </div>
    </>
  );
}
