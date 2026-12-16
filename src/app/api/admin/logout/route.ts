import { NextResponse } from "next/server";
import { adminRoute } from "@/lib/admin/api";
import { signOut } from "@/lib/auth/session";

export async function POST(request: Request) {
  return adminRoute(request, async () => {
    await signOut();
    return NextResponse.json({ ok: true });
  });
}
