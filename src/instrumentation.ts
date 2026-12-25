// Render's free plan puts a service to sleep after 15 minutes without incoming requests.
const PING_EVERY_MS = 10 * 60 * 1000;

/** Runs once when the server starts. On Render, the site then calls its own public address so it stays awake. */
export function register() {
  // Render sets RENDER_EXTERNAL_URL itself, so this does nothing locally or on other hosts.
  const base = process.env.RENDER_EXTERNAL_URL;
  if (process.env.NEXT_RUNTIME !== "nodejs" || !base) return;

  setInterval(async () => {
    try {
      const response = await fetch(new URL("/api/health", base), { signal: AbortSignal.timeout(30_000) });
      if (!response.ok) console.warn(`[keep-alive] health check returned ${response.status}`);
    } catch (error) {
      console.warn("[keep-alive] ping failed:", error instanceof Error ? error.message : error);
    }
  }, PING_EVERY_MS).unref();
}
