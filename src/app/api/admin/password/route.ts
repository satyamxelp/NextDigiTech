import { NextResponse } from "next/server";
import { z } from "zod";
import { adminRoute } from "@/lib/admin/api";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { signIn } from "@/lib/auth/session";
import { query } from "@/lib/db";
import { jsonError, readJson } from "@/lib/http";
import { allowRequest } from "@/lib/rate-limit";

const schema = z.object({
  current: z.string().min(1, "Enter your current password").max(200),
  next: z.string().min(12, "Use at least 12 characters").max(200),
});

export async function POST(request: Request) {
  return adminRoute(request, async (admin) => {
    const parsed = schema.safeParse(await readJson(request, 2_000));
    if (!parsed.success) {
      return jsonError(422, parsed.error.issues[0]?.message ?? "Check the form.");
    }
    if (!(await allowRequest("password-change", admin.id, 5, 900))) {
      return jsonError(429, "Too many attempts. Wait 15 minutes and try again.");
    }
    const [user] = await query<{ password_hash: string }>("SELECT password_hash FROM admin_users WHERE id = $1", [admin.id]);
    if (!user || !(await verifyPassword(parsed.data.current, user.password_hash))) {
      return jsonError(422, "Your current password is not correct.");
    }
    await query("UPDATE admin_users SET password_hash = $2 WHERE id = $1", [admin.id, await hashPassword(parsed.data.next)]);
    // Sign every other browser out, then give this one a fresh session.
    await query("DELETE FROM admin_sessions WHERE user_id = $1", [admin.id]);
    await signIn(admin.email, parsed.data.next);
    return NextResponse.json({ ok: true });
  });
}
