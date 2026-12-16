import { NextResponse } from "next/server";
import { adminRoute, refreshSite } from "@/lib/admin/api";
import { deleteRecord, updateRecord } from "@/lib/admin/repository";
import { getResource, resourceSchema } from "@/lib/admin/resources";
import { jsonError, readJson } from "@/lib/http";
import { fieldErrors } from "@/lib/validation/contact";

type Context = { params: Promise<{ resource: string; id: string }> };

export async function PUT(request: Request, { params }: Context) {
  return adminRoute(request, async () => {
    const { resource: key, id } = await params;
    const resource = getResource(key);
    if (!resource) return jsonError(404, "Not found.");
    const parsed = resourceSchema(resource).safeParse(await readJson(request));
    if (!parsed.success) return jsonError(422, "Please check the highlighted fields.", { fields: fieldErrors(parsed.error) });

    if (!(await updateRecord(resource, id, parsed.data))) return jsonError(404, "That item no longer exists.");
    refreshSite();
    return NextResponse.json({ ok: true });
  });
}

export async function DELETE(request: Request, { params }: Context) {
  return adminRoute(request, async () => {
    const { resource: key, id } = await params;
    const resource = getResource(key);
    if (!resource || !(await deleteRecord(resource.table, id))) return jsonError(404, "That item no longer exists.");
    refreshSite();
    return NextResponse.json({ ok: true });
  });
}
