export interface ApiResult {
  ok: boolean;
  status: number;
  id?: string;
  error?: string;
  fields?: Record<string, string>;
}

/** A full page load on sign-in and sign-out, so nothing from the previous session stays in memory. */
export function hardNavigate(path: string): void {
  window.location.assign(path);
}

export async function adminRequest(url: string, method: "POST" | "PUT" | "DELETE", body?: unknown): Promise<ApiResult> {
  try {
    const response = await fetch(url, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = (await response.json().catch(() => ({}))) as Omit<ApiResult, "ok" | "status">;
    if (response.status === 401 && !url.endsWith("/login")) hardNavigate("/admin/login");
    return { ...data, ok: response.ok, status: response.status };
  } catch {
    return { ok: false, status: 0, error: "Could not reach the server." };
  }
}
