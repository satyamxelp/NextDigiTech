import "server-only";
import { createHmac } from "node:crypto";
import { query } from "./db";

/**
 * Fixed-window counter kept in Postgres so the limit holds across instances.
 * The identifier is hashed: raw IPs and emails are never stored.
 */
export async function allowRequest(
  scope: string,
  identifier: string,
  limit: number,
  windowSeconds: number,
): Promise<boolean> {
  const secret = process.env.APP_SECRET || "development-only-secret";
  const key = `${scope}:${createHmac("sha256", secret).update(identifier.toLowerCase()).digest("hex")}`;
  const rows = await query<{ count: number }>(
    `INSERT INTO rate_limits AS r (key, count) VALUES ($1, 1)
     ON CONFLICT (key) DO UPDATE SET
       count = CASE WHEN r.window_start < now() - make_interval(secs => $2) THEN 1 ELSE r.count + 1 END,
       window_start = CASE WHEN r.window_start < now() - make_interval(secs => $2) THEN now() ELSE r.window_start END
     RETURNING count`,
    [key, windowSeconds],
  );
  return (rows[0]?.count ?? 1) <= limit;
}
