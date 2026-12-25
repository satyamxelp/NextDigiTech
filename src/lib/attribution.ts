import { ATTRIBUTION_KEYS, type Attribution } from "./validation/options";

/*
 * Remembers which ad or page brought the visitor, so the enquiry can carry it.
 * It lasts for the visit; with cookie consent it is also remembered for 90 days.
 */
const KEY = "nd-attribution";
const DAYS_90 = 90 * 24 * 60 * 60 * 1000;
const CAMPAIGN_KEYS = ATTRIBUTION_KEYS.filter((key) => key !== "landing_page" && key !== "referrer");

type Stored = Attribution & { at: number };
let memory: Stored | null = null;

/** The newest ad click or campaign wins; ordinary browsing never overwrites it. */
export function nextAttribution(previous: Stored | null, href: string, referrer: string, now = Date.now()): Stored {
  const url = new URL(href);
  const campaign = Object.fromEntries(
    CAMPAIGN_KEYS.map((key) => [key, url.searchParams.get(key)?.slice(0, 500)]).filter(([, value]) => value),
  );
  if (previous && now - previous.at < DAYS_90 && Object.keys(campaign).length === 0) return previous;

  const external = referrer && new URL(referrer).host !== url.host ? referrer.slice(0, 500) : "";
  return { ...campaign, landing_page: (url.pathname + url.search).slice(0, 500), referrer: external, at: now };
}

function read(storage: () => Storage): Stored | null {
  try {
    return JSON.parse(storage().getItem(KEY) ?? "null") as Stored | null;
  } catch {
    return null;
  }
}

export function captureAttribution(consented: boolean): void {
  const previous = memory ?? read(() => sessionStorage) ?? read(() => localStorage);
  memory = nextAttribution(previous, window.location.href, document.referrer);
  try {
    sessionStorage.setItem(KEY, JSON.stringify(memory));
    if (consented) localStorage.setItem(KEY, JSON.stringify(memory));
    else localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the copy in memory still reaches the form.
  }
}

export function getAttribution(): Attribution {
  const stored = memory ?? read(() => sessionStorage);
  return Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, stored?.[key] ?? ""]));
}
