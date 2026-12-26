const LIVE_URL = "https://www.nextdigitech.in";

const configured = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");
const isLocal = !configured || /\/\/(localhost|127\.0\.0\.1)/.test(configured);

// Render sets RENDER itself. There, a missing or localhost value must not reach canonical tags or the sitemap.
export const siteUrl = isLocal && process.env.RENDER ? LIVE_URL : configured || "http://localhost:3400";
