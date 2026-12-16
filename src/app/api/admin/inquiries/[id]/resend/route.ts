import { NextResponse } from "next/server";
import { adminRoute } from "@/lib/admin/api";
import { isUuid } from "@/lib/admin/repository";
import { sendLeadNotification } from "@/lib/email";
import { jsonError } from "@/lib/http";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return adminRoute(request, async () => {
    const { id } = await params;
    if (!isUuid(id)) return jsonError(404, "Not found.");
    const status = await sendLeadNotification(id);
    if (status === "sent") return NextResponse.json({ ok: true });
    return jsonError(
      502,
      status === "failed" ? "The mail server rejected the message. Check the SMTP settings." : "Email is not configured. Set SMTP_HOST and a notification address.",
    );
  });
}
