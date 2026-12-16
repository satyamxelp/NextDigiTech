import { NextResponse } from "next/server";

export const jsonError = (status: number, error: string, extra: Record<string, unknown> = {}) =>
  NextResponse.json({ error, ...extra }, { status });

/** Browsers always send Origin on cross-site writes, so a mismatch is a forged request. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Set by the platform's reverse proxy. Without a proxy it is client-controlled, so never trust it alone. */
export function clientIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

export async function readJson(request: Request, maxBytes = 100_000): Promise<unknown> {
  if (!request.headers.get("content-type")?.includes("application/json")) return undefined;
  const body = await request.text();
  if (body.length > maxBytes) return undefined;
  try {
    return JSON.parse(body) as unknown;
  } catch {
    return undefined;
  }
}
