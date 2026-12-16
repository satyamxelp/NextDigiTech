import { NextResponse } from "next/server";
import { adminRoute } from "@/lib/admin/api";
import { deleteRecord } from "@/lib/admin/repository";
import { jsonError } from "@/lib/http";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return adminRoute(request, async () => {
    const deleted = await deleteRecord("inquiries", (await params).id);
    return deleted ? NextResponse.json({ ok: true }) : jsonError(404, "That enquiry no longer exists.");
  });
}
