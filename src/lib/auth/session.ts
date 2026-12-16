import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasDatabase, query } from "../db";
import { SESSION_COOKIE } from "./cookie";
import { hashPassword, verifyPassword } from "./password";

const SESSION_HOURS = 12;
const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

export interface AdminUser {
  id: string;
  email: string;
}

export async function signIn(email: string, password: string): Promise<boolean> {
  const [user] = await query<{ id: string; password_hash: string }>(
    "SELECT id, password_hash FROM admin_users WHERE lower(email) = lower($1)",
    [email],
  );
  // Hash even for unknown addresses so response time does not reveal which accounts exist.
  const valid = await verifyPassword(password, user?.password_hash ?? (await dummyHash));
  if (!user || !valid) return false;

  // Only the hash is stored: a leaked database cannot be used to log in.
  const token = randomBytes(32).toString("base64url");
  await query("DELETE FROM admin_sessions WHERE expires_at < now()");
  await query(
    "INSERT INTO admin_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + make_interval(hours => $3))",
    [sha256(token), user.id, SESSION_HOURS],
  );
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
  return true;
}

const dummyHash = hashPassword("no-such-account");

export async function getAdmin(): Promise<AdminUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || !hasDatabase()) return null;
  const [user] = await query<AdminUser>(
    `SELECT u.id, u.email FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)],
  );
  return user ?? null;
}

/** For admin pages. Every page calls it: a layout check alone does not protect its children. */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await query("DELETE FROM admin_sessions WHERE token_hash = $1", [sha256(token)]);
  store.delete(SESSION_COOKIE);
}
