import { META_PIXEL_ID } from "@/content/tracking";

/*
 * All browser tracking. Every ID comes from the environment, nothing loads before the visitor
 * accepts, and no name, phone or email is ever sent to Google Analytics.
 */
export { META_PIXEL_ID };
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "";
const ENHANCED = process.env.NEXT_PUBLIC_ENHANCED_CONVERSIONS === "true";
export const analyticsEnabled = Boolean(GA_ID || GTM_ID || ADS_ID || META_PIXEL_ID);
export const CONSENT_KEY = "nd-analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
    _fbq?: unknown;
    ndTagsLoaded?: boolean;
  }
}

export type Consent = "granted" | "denied" | "unset" | "server";

const listeners = new Set<() => void>();
export const subscribeConsent = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

export function writeConsent(value: "granted" | "denied" | null) {
  try {
    if (value) window.localStorage.setItem(CONSENT_KEY, value);
    else window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Storage blocked: the choice simply is not remembered.
  }
  listeners.forEach((listener) => listener());
}

function addScript(src: string) {
  // A tag already on the page (added by hand or by the host) is not loaded twice.
  if (document.querySelector(`script[src^="${src}"]`)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/**
 * Loads the tags once, after consent. With a GTM container, GA4 and Google Ads are configured inside
 * GTM and are not loaded here as well, so nothing is counted twice.
 */
export function loadTags(): void {
  if (typeof window === "undefined" || window.ndTagsLoaded || readConsent() !== "granted") return;
  window.ndTagsLoaded = true;

  if (GTM_ID || GA_ID || ADS_ID) {
    window.dataLayer ??= [];
    const gtag = function () {
      // Google's loader expects the arguments object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    } as (...args: unknown[]) => void;
    gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });

    if (GTM_ID) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
    } else {
      window.gtag ??= gtag;
      window.gtag("js", new Date());
      if (GA_ID) window.gtag("config", GA_ID);
      if (ADS_ID) window.gtag("config", ADS_ID, ENHANCED ? { allow_enhanced_conversions: true } : {});
      addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID || ADS_ID)}`);
    }
  }

  if (META_PIXEL_ID && !window.fbq) {
    const fbq: NonNullable<Window["fbq"]> = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    };
    Object.assign(fbq, { queue: [], loaded: true, version: "2.0", push: fbq });
    window.fbq = window._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
  }
}

/** Reports an event. Does nothing unless the visitor has accepted. */
export function track(event: string, params: Record<string, string> = {}): void {
  if (typeof window === "undefined" || readConsent() !== "granted") return;
  loadTags();
  // Meta's standard names, so ads can be optimised for them.
  if (event === "generate_lead") window.fbq?.("track", "Lead", { content_name: params.service }, { eventID: params.transaction_id });
  if (event === "whatsapp_click" || event === "phone_click") window.fbq?.("track", "Contact");
  if (GTM_ID) window.dataLayer?.push({ event, ...params });
  else window.gtag?.("event", event, params);
}

export interface SubmittedLead {
  id: string;
  service: string;
  consultation: boolean;
  phone: string;
  email: string;
}

/** Indian mobiles typed without +91 are completed, as Google expects the country code. */
export function toE164(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+")) return `+${digits}`;
  if (/^0?[6-9]\d{9}$/.test(digits)) return `+91${digits.slice(-10)}`;
  return "";
}

/** The confirmed-lead conversion. Called once, from the thank-you page, after the server accepted the form. */
export function trackLead(lead: SubmittedLead): void {
  const params = { service: lead.service, transaction_id: lead.id };
  const phone = toE164(lead.phone);
  const userData = ENHANCED ? { ...(lead.email && { email: lead.email }), ...(phone && { phone_number: phone }) } : {};

  track("generate_lead", params);
  track("form_submit_success", params);
  if (lead.consultation) track("consultation_booking", params);

  if (readConsent() !== "granted") return;
  // With GTM, the conversion tag is triggered by generate_lead; user_data is offered for enhanced conversions.
  if (GTM_ID) {
    if (ENHANCED) window.dataLayer?.push({ event: "lead_user_data", user_data: userData, transaction_id: lead.id });
  } else if (ADS_ID && ADS_LEAD_LABEL) {
    if (ENHANCED) window.gtag?.("set", "user_data", userData);
    window.gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_LEAD_LABEL}`, transaction_id: lead.id });
  }
}
