import "./env";
import { readdir, readFile } from "node:fs/promises";
import { createPool } from "../src/lib/db";

const pool = createPool();
const client = await pool.connect();
try {
  // Serialises concurrent deploys.
  await client.query("SELECT pg_advisory_lock(hashtext('novagrow:migrate'))");
  await client.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  const applied = new Set(
    (await client.query<{ name: string }>("SELECT name FROM schema_migrations")).rows.map((row) => row.name),
  );
  const files = (await readdir("db/migrations")).filter((file) => file.endsWith(".sql")).sort();

  for (const file of files) {
    if (applied.has(file)) continue;
    await client.query("BEGIN");
    try {
      await client.query(await readFile(`db/migrations/${file}`, "utf8"));
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
      await client.query("COMMIT");
      console.log(`applied ${file}`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  }
  console.log("database is up to date");
} finally {
  client.release();
  await pool.end();
}
