import { NextResponse } from "next/server";
import { adminRoute, refreshSite } from "@/lib/admin/api";
import { createRecord } from "@/lib/admin/repository";
import { getResource, resourceSchema } from "@/lib/admin/resources";
import { jsonError, readJson } from "@/lib/http";
import { fieldErrors } from "@/lib/validation/contact";

export async function POST(request: Request, { params }: { params: Promise<{ resource: string }> }) {
  return adminRoute(request, async () => {
    const resource = getResource((await params).resource);
    if (!resource) return jsonError(404, "Not found.");
    const parsed = resourceSchema(resource).safeParse(await readJson(request));
    if (!parsed.success) return jsonError(422, "Please check the highlighted fields.", { fields: fieldErrors(parsed.error) });

    const id = await createRecord(resource, parsed.data);
    refreshSite();
    return NextResponse.json({ id }, { status: 201 });
  });
}
