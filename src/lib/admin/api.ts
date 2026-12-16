import "server-only";
import { revalidatePath } from "next/cache";
import { getAdmin, type AdminUser } from "../auth/session";
import { isSameOrigin, jsonError } from "../http";

/** Every admin write goes through here: same-origin check, live session, safe errors. */
export async function adminRoute(request: Request, handler: (admin: AdminUser) => Promise<Response>): Promise<Response> {
  if (!isSameOrigin(request)) return jsonError(403, "Request not allowed.");
  try {
    const admin = await getAdmin();
    if (!admin) return jsonError(401, "Your session has ended. Sign in again.");
    return await handler(admin);
  } catch (error) {
    if ((error as { code?: string }).code === "23505") {
      return jsonError(409, "That URL slug is already in use.", { fields: { slug: "Already in use" } });
    }
    console.error("[admin]", error);
    return jsonError(500, "Something went wrong. Nothing was changed.");
  }
}

/** Public pages are cached; make edits visible straight away. */
export const refreshSite = () => revalidatePath("/", "layout");
