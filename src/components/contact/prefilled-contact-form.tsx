"use client";

import { useSearchParams } from "next/navigation";
import { SERVICE_OPTIONS } from "@/lib/validation/options";
import { AuditForm } from "./audit-form";
import { ContactForm } from "./contact-form";

/** Prefills the form from links such as /contact?plan=Scale. */
export function PrefilledContactForm({ planNames }: { planNames: string[] }) {
  const params = useSearchParams();

  // Only prefill from known values, never arbitrary text from the address bar.
  const plan = planNames.find((name) => name === params.get("plan"));
  const service = SERVICE_OPTIONS.find((item) => item === params.get("service")) ?? (plan === "Complete" ? "Complete growth strategy" : "");
  const intent = params.get("intent") === "consultation" ? "consultation" : "general";
  const message = plan ? `I'm interested in the ${plan} plan.` : "";

  if (intent === "consultation") return <AuditForm />;
  return <ContactForm key={`${intent}-${service}-${message}`} initialIntent={intent} initialService={service} initialMessage={message} />;
}
