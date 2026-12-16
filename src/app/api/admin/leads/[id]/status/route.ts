import { NextResponse } from "next/server";
import { z } from "zod";
import { adminRoute } from "@/lib/admin/api";
import { isUuid } from "@/lib/admin/repository";
import { LEAD_STATUSES } from "@/lib/admin/resources";
import { query } from "@/lib/db";
import { jsonError, readJson } from "@/lib/http";

const schema = z.object({ status: z.enum(LEAD_STATUSES) });

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return adminRoute(request, async () => {
    const { id } = await params;
    const parsed = schema.safeParse(await readJson(request, 500));
    if (!parsed.success || !isUuid(id)) return jsonError(422, "Invalid status.");
    const rows = await query("UPDATE leads SET status = $2 WHERE id = $1 RETURNING id", [id, parsed.data.status]);
    return rows.length ? NextResponse.json({ ok: true }) : jsonError(404, "That lead no longer exists.");
  });
}
