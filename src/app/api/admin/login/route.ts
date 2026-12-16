import { NextResponse } from "next/server";
import { z } from "zod";
import { signIn } from "@/lib/auth/session";
import { hasDatabase } from "@/lib/db";
import { clientIp, isSameOrigin, jsonError, readJson } from "@/lib/http";
import { allowRequest } from "@/lib/rate-limit";

const schema = z.object({ email: z.email().max(200), password: z.string().min(1).max(200) });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError(403, "Request not allowed.");
  if (!hasDatabase()) return jsonError(503, "No database is configured, so sign-in is unavailable.");

  const parsed = schema.safeParse(await readJson(request, 2_000));
  if (!parsed.success) return jsonError(422, "Enter your email and password.");

  try {
    const ip = clientIp(request);
    const allowed =
      (await allowRequest("login-ip", ip, 20, 900)) &&
      (await allowRequest("login-account", `${ip}|${parsed.data.email}`, 6, 900)) &&
      // Holds even if someone forges forwarding headers to look like many addresses.
      (await allowRequest("login-email", parsed.data.email, 30, 900));
    if (!allowed) return jsonError(429, "Too many attempts. Wait 15 minutes and try again.");

    const ok = await signIn(parsed.data.email, parsed.data.password);
    return ok ? NextResponse.json({ ok: true }) : jsonError(401, "Incorrect email or password.");
  } catch (error) {
    console.error("[login]", error);
    return jsonError(503, "Sign-in is temporarily unavailable.");
  }
}
