import { NextResponse } from "next/server";
import { adminRoute, refreshSite } from "@/lib/admin/api";
import { transaction } from "@/lib/db";
import { jsonError, readJson } from "@/lib/http";
import { fieldErrors } from "@/lib/validation/contact";
import { settingsSchema } from "@/lib/validation/settings";

export async function PUT(request: Request) {
  return adminRoute(request, async () => {
    const parsed = settingsSchema.safeParse(await readJson(request, 10_000));
    if (!parsed.success) return jsonError(422, "Please check the highlighted fields.", { fields: fieldErrors(parsed.error) });

    await transaction(async (client) => {
      for (const [key, value] of Object.entries(parsed.data)) {
        await client.query(
          `INSERT INTO site_settings (key, value) VALUES ($1, $2)
           ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
          [key, value],
        );
      }
    });
    refreshSite();
    return NextResponse.json({ ok: true });
  });
}
