import type { SubmittedLead } from "./analytics";

/* Passes a saved enquiry to the thank-you page in this tab. It is removed once counted, so a refresh counts nothing. */
const KEY = "nd-lead";
let memory: SubmittedLead | null = null;

/** randomUUID needs HTTPS; without it the server simply cannot spot a repeat. */
export const newSubmissionId = () => globalThis.crypto?.randomUUID?.() ?? "";

export function saveLead(lead: SubmittedLead): void {
  memory = lead;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(lead));
  } catch {
    // Storage blocked: the in-memory copy covers the in-app redirect.
  }
}

export function pendingLead(): SubmittedLead | null {
  if (memory) return memory;
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") as SubmittedLead | null;
  } catch {
    return null;
  }
}

export function clearLead(): void {
  memory = null;
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing stored.
  }
}
