import "./env";
import { hashPassword } from "../src/lib/auth/password";
import { createPool } from "../src/lib/db";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";

if (!email || !email.includes("@") || password.length < 12) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters), then run again.");
  process.exit(1);
}

const pool = createPool();
try {
  const result = await pool.query<{ id: string }>(
    `INSERT INTO admin_users (email, password_hash) VALUES ($1, $2)
     ON CONFLICT (lower(email)) DO UPDATE SET password_hash = EXCLUDED.password_hash
     RETURNING id`,
    [email, await hashPassword(password)],
  );
  // A password reset must end existing sessions.
  await pool.query("DELETE FROM admin_sessions WHERE user_id = $1", [result.rows[0]!.id]);
  console.log("Admin account saved.");
} finally {
  await pool.end();
}
