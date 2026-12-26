"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { analyticsEnabled, type Consent, loadTags, readConsent, subscribeConsent, track, writeConsent } from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";

/** Cookie banner, tag loading and attribution. Tags load only after the visitor opts in. */
export function Analytics() {
  const consent = useSyncExternalStore<Consent>(subscribeConsent, readConsent, () => "server");

  useEffect(() => {
    if (consent === "server") return;
    captureAttribution(consent === "granted");
    loadTags();
  }, [consent]);

  // Count contact links in one place, wherever they are on the page. These are clicks, not leads.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element).closest?.("a, button");
      const href = target?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      if (href.startsWith("tel:")) track("phone_click");
      const named = target?.getAttribute("data-track");
      if (named) track(named);
      else if (href.includes("intent=consultation")) track("book_audit_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!analyticsEnabled) return null;

  return (
    <>
      {consent === "unset" && (
        <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-4 bottom-[calc(1rem+var(--sticky-bar,0px))] z-[60] mx-auto max-w-xl rounded-2xl border border-white/12 bg-ink-800 p-3.5 shadow-2xl sm:p-5">
          <p className="text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
            We use analytics and advertising cookies to see how the site is used and how well our ads work. They load only if you accept.
          </p>
          <div className="mt-3 flex gap-3 sm:mt-4">
            <Button size="sm" onClick={() => writeConsent("granted")}>Accept</Button>
            <Button size="sm" variant="secondary" onClick={() => writeConsent("denied")}>Decline</Button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsButton() {
  if (!analyticsEnabled) return null;
  return (
    <button
      type="button"
      className="hover:text-white"
      onClick={() => {
        writeConsent(null);
        // Already-loaded tags can only be removed by reloading.
        window.location.reload();
      }}
    >
      Cookie settings
    </button>
  );
}
