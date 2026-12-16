import "./env";
import {
  DEFAULT_CASE_STUDIES,
  DEFAULT_POSTS,
  DEFAULT_PRICING,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
} from "../src/content/defaults";
import { createPool } from "../src/lib/db";

const pool = createPool();

/** Fills empty tables only, so running it again never overwrites admin edits. */
async function seed(table: string, rows: object[]) {
  const existing = await pool.query(`SELECT 1 FROM ${table} LIMIT 1`);
  if (existing.rowCount) return console.log(`${table}: already has content, skipped`);

  for (const row of rows) {
    const columns = Object.keys(row);
    const values = Object.values(row).map((value) => (Array.isArray(value) ? JSON.stringify(value) : value));
    const placeholders = columns.map((_, index) => `$${index + 1}`);
    await pool.query(`INSERT INTO ${table} (${columns.join(", ")}) VALUES (${placeholders.join(", ")})`, values);
  }
  console.log(`${table}: added ${rows.length}`);
}

try {
  await seed("services", DEFAULT_SERVICES);
  await seed("pricing_plans", DEFAULT_PRICING);
  await seed("case_studies", DEFAULT_CASE_STUDIES);
  await seed("testimonials", DEFAULT_TESTIMONIALS);
  await seed("blog_posts", DEFAULT_POSTS);
} finally {
  await pool.end();
}
