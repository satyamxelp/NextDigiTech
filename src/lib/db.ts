import { Pool, types, type PoolClient, type QueryResultRow } from "pg";

// Return DATE columns as "YYYY-MM-DD" strings: parsing them into Date shifts the day by timezone.
types.setTypeParser(types.builtins.DATE, (value) => value);

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

export function createPool(connectionString = process.env.DATABASE_URL): Pool {
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  return new Pool({
    connectionString,
    max: 8,
    connectionTimeoutMillis: 5_000,
    ssl: process.env.DATABASE_SSL === "require" ? { rejectUnauthorized: true } : undefined,
  });
}

// One pool per process, surviving dev-mode module reloads.
const globalForDb = globalThis as unknown as { novagrowPool?: Pool };

export function db(): Pool {
  if (!globalForDb.novagrowPool) {
    const pool = createPool();
    // An idle client dropped by the server must not crash the process.
    pool.on("error", (error) => console.error("[db] idle client error:", error.message));
    globalForDb.novagrowPool = pool;
  }
  return globalForDb.novagrowPool;
}

export async function query<T extends QueryResultRow>(text: string, params: unknown[] = []): Promise<T[]> {
  const result = await db().query<T>(text, params);
  return result.rows;
}

export async function transaction<T>(work: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await db().connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}
