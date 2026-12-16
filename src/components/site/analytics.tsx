"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { analyticsEnabled, CONSENT_KEY, GA_ID, GTM_ID, META_PIXEL_ID, track } from "@/lib/analytics";

type Consent = "granted" | "denied" | "unset" | "server";

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

function writeConsent(value: "granted" | "denied" | null) {
  try {
    if (value) window.localStorage.setItem(CONSENT_KEY, value);
    else window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Storage blocked: the choice simply is not remembered.
  }
  listeners.forEach((listener) => listener());
}

/** Loads GA4 / GTM only after the visitor opts in (required for UK and EU visitors). */
export function Analytics() {
  const consent = useSyncExternalStore<Consent>(subscribe, readConsent, () => "server");

  // Count every WhatsApp link in one place, wherever it is on the page.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest?.('a[href^="https://wa.me/"]')) track("whatsapp_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!analyticsEnabled) return null;

  return (
    <>
      {consent === "granted" && GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});`}
        </Script>
      )}
      {consent === "granted" && GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
          </Script>
        </>
      )}
      {consent === "granted" && META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {consent === "unset" && (
        <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-2xl border border-white/12 bg-ink-800 p-5 shadow-2xl">
          <p className="text-sm leading-6 text-slate-300">
            We use analytics and advertising cookies to see how the site is used and how well our ads work. They load only if you accept.
          </p>
          <div className="mt-4 flex gap-3">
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
