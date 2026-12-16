import { notFound } from "next/navigation";
import { AdminHeader, cell, RowLink, Table } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";
import { listRecords } from "@/lib/admin/repository";
import { getResource } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";

type Props = { params: Promise<{ resource: string }> };

export async function generateMetadata({ params }: Props) {
  return { title: getResource((await params).resource)?.label };
}

const show = (value: unknown) => (typeof value === "boolean" ? (value ? "Yes" : "No") : String(value ?? "—"));

export default async function ResourceListPage({ params }: Props) {
  await requireAdmin();
  const resource = getResource((await params).resource);
  if (!resource) notFound();
  const rows = await listRecords(resource);
  return (
    <>
      <AdminHeader title={resource.label} description={resource.description}>
        <ButtonLink href={`/admin/${resource.key}/new`} size="sm">Add {resource.singular}</ButtonLink>
      </AdminHeader>
      <Table head={resource.columns.map((column) => column.label)} empty={rows.length === 0}>
        {rows.map((row) => (
          <tr key={row.id}>
            {resource.columns.map((column, i) => (
              <td key={column.name} className={cell}>
                {i === 0 ? <RowLink href={`/admin/${resource.key}/${row.id}`}>{show(row[column.name])}</RowLink> : show(row[column.name])}
              </td>
            ))}
          </tr>
        ))}
      </Table>
    </>
  );
}
