import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { AdminHeader, Panel } from "@/components/admin/ui";
import { getResource } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";

export async function generateMetadata({ params }: { params: Promise<{ resource: string }> }) {
  return { title: `New ${getResource((await params).resource)?.singular ?? "item"}` };
}

export default async function NewRecordPage({ params }: { params: Promise<{ resource: string }> }) {
  await requireAdmin();
  const resource = getResource((await params).resource);
  if (!resource) notFound();
  return (
    <>
      <Link href={`/admin/${resource.key}`} className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="size-4" aria-hidden /> {resource.label}
      </Link>
      <AdminHeader title={`New ${resource.singular}`} />
      <Panel className="p-6"><ResourceForm resourceKey={resource.key} /></Panel>
    </>
  );
}
