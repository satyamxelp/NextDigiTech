import "server-only";
import { query } from "../db";
import type { ResourceDef } from "./resources";

// Table and column names come only from the constant definitions; every value is a bound parameter.
export type AdminRecord = Record<string, unknown> & { id: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (value: string) => UUID.test(value);

function values(resource: ResourceDef, data: Record<string, unknown>) {
  const columns = resource.fields.map((field) => field.name);
  const params = resource.fields.map((field) =>
    // pg would send a JS array as a Postgres array, not JSON.
    field.type === "list" || field.type === "pairs"
      ? JSON.stringify(data[field.name])
      : field.type === "date" && !data[field.name]
        ? null // an empty optional date
        : data[field.name],
  );
  return { columns, params };
}

export const listRecords = (resource: ResourceDef) =>
  query<AdminRecord>(`SELECT * FROM ${resource.table} ORDER BY ${resource.orderBy} LIMIT 500`);

export async function getRecord(resource: ResourceDef, id: string): Promise<AdminRecord | undefined> {
  if (!isUuid(id)) return undefined;
  const [row] = await query<AdminRecord>(`SELECT * FROM ${resource.table} WHERE id = $1`, [id]);
  return row;
}

export async function createRecord(resource: ResourceDef, data: Record<string, unknown>): Promise<string> {
  const { columns, params } = values(resource, data);
  const [row] = await query<{ id: string }>(
    `INSERT INTO ${resource.table} (${columns.join(", ")}) VALUES (${columns.map((_, i) => `$${i + 1}`).join(", ")}) RETURNING id`,
    params,
  );
  return row!.id;
}

export async function updateRecord(resource: ResourceDef, id: string, data: Record<string, unknown>): Promise<boolean> {
  if (!isUuid(id)) return false;
  const { columns, params } = values(resource, data);
  const rows = await query(
    `UPDATE ${resource.table} SET ${columns.map((column, i) => `${column} = $${i + 2}`).join(", ")} WHERE id = $1 RETURNING id`,
    [id, ...params],
  );
  return rows.length > 0;
}

export async function deleteRecord(table: string, id: string): Promise<boolean> {
  if (!isUuid(id)) return false;
  return (await query(`DELETE FROM ${table} WHERE id = $1 RETURNING id`, [id])).length > 0;
}
