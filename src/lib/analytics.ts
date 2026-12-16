export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
export const analyticsEnabled = Boolean(GA_ID || GTM_ID);
export const CONSENT_KEY = "nd-analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Reports a conversion. A no-op until the visitor has accepted and a tag has loaded. */
export function track(event: string, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  if (window.gtag) window.gtag("event", event, params);
  else window.dataLayer?.push({ event, ...params });
}
