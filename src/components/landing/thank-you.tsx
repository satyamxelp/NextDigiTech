"use client";

import { useEffect, useSyncExternalStore } from "react";
import { type Consent, readConsent, subscribeConsent, trackLead } from "@/lib/analytics";
import { clearLead, pendingLead } from "@/lib/lead-handoff";

/**
 * Counts the conversion for an enquiry the server has accepted. Visiting or refreshing the page
 * without one counts nothing. If the cookie choice is still open, it waits for it.
 */
export function LeadConversion() {
  const consent = useSyncExternalStore<Consent>(subscribeConsent, readConsent, () => "server");

  useEffect(() => {
    if (consent !== "granted" && consent !== "denied") return;
    const lead = pendingLead();
    if (!lead) return;
    clearLead();
    if (consent === "granted") trackLead(lead);
  }, [consent]);

  return null;
}
