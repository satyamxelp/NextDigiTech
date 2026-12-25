import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/actions";
import { ResourceForm } from "@/components/admin/resource-form";
import { AdminHeader, formatDateTime, Panel } from "@/components/admin/ui";
import { getRecord } from "@/lib/admin/repository";
import { getResource } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";
import { ATTRIBUTION_KEYS } from "@/lib/validation/options";

export async function generateMetadata({ params }: { params: Promise<{ resource: string }> }) {
  return { title: `Edit ${getResource((await params).resource)?.singular ?? "item"}` };
}

const ORIGIN = [...ATTRIBUTION_KEYS, "qualified_at", "converted_at"] as const;

/** Captured automatically, so shown but not editable. */
function LeadOrigin({ record }: { record: Record<string, unknown> }) {
  const rows = [["created_at", record.created_at], ...ORIGIN.map((key) => [key, record[key]])].filter(([, value]) => value);
  return (
    <Panel className="mb-4 p-6">
      <h2 className="mb-3 text-sm font-semibold">Where this lead came from</h2>
      <dl className="grid gap-3 sm:grid-cols-2">
        {rows.map(([key, value]) => (
          <div key={String(key)}>
            <dt className="text-xs text-slate-500">{String(key).replaceAll("_", " ")}</dt>
            <dd className="mt-0.5 text-sm break-all text-white">{value instanceof Date ? formatDateTime(value) : String(value)}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

export default async function EditRecordPage({ params }: { params: Promise<{ resource: string; id: string }> }) {
  await requireAdmin();
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  const record = await getRecord(resource, id);
  if (!record) notFound();

  // Only the editable fields cross to the browser (timestamps are not serialisable form values).
  const editable = Object.fromEntries(resource.fields.map((field) => [field.name, record[field.name]]));

  return (
    <>
      <Link href={`/admin/${resource.key}`} className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="size-4" aria-hidden /> {resource.label}
      </Link>
      <AdminHeader title={`Edit ${resource.singular}`} />
      {resource.key === "leads" && <LeadOrigin record={record} />}
      <Panel className="p-6"><ResourceForm resourceKey={resource.key} record={{ ...editable, id }} /></Panel>
      <div className="mt-6">
        <DeleteButton url={`/api/admin/${resource.key}/${id}`} redirectTo={`/admin/${resource.key}`} label={`Delete ${resource.singular}`} />
      </div>
    </>
  );
}
