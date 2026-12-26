"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { newSubmissionId, saveLead } from "@/lib/lead-handoff";
import { AD_BUDGET_OPTIONS, LANDING_SERVICES, PROJECT_BUDGET_OPTIONS } from "@/lib/validation/options";

/*
 * Kept light on purpose (no validation library in the bundle): this checks what it must
 * before sending, and the server validates everything again.
 */
function check(data: { full_name: string; phone: string; service: string; budget: string; consent: boolean }) {
  const errors: Record<string, string> = {};
  if (data.full_name.trim().length < 2) errors.full_name = "Please enter your name";
  if (!/^\+?[\d\s().-]+$/.test(data.phone.trim()) || data.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number";
  if (!data.service) errors.service = "Choose a service";
  if (!data.budget) errors.budget = "Choose a budget range";
  if (!data.consent) errors.consent = "Please agree so we can reply to you";
  return errors;
}

export function LandingForm({ service, budget }: { service: string; budget: "advertising" | "project" }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const router = useRouter();
  const submission = useRef("");
  const started = useRef(false);
  const busy = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const element = event.currentTarget;
    const form = new FormData(element);
    const value = (name: string) => String(form.get(name) ?? "");
    const payload = {
      intent: "landing",
      service: value("service"),
      full_name: value("full_name"),
      phone: value("phone"),
      website_url: value("website_url"),
      budget: value("budget"),
      consent: form.get("consent") === "on",
      company_fax: value("company_fax"),
      source_path: (window.location.pathname + window.location.search).slice(0, 150),
      attribution: getAttribution(),
      submission_id: (submission.current ||= newSubmissionId()) || undefined,
    };
    const showErrors = (next: Record<string, string>) => {
      setErrors(next);
      element.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
    };

    setFailure("");
    const found = check(payload);
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    busy.current = true;
    setSending(true);

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { id?: string; error?: string; fields?: Record<string, string> };
      if (response.ok) {
        saveLead({ id: result.id ?? payload.submission_id ?? "", service: payload.service, consultation: true, phone: payload.phone, email: "" });
        router.push("/thank-you");
        return; // stays disabled until the page changes
      }
      if (result.fields) showErrors(result.fields);
      setFailure(result.error ?? "Something went wrong. Please try again.");
    } catch {
      setFailure("We could not reach the server. Check your connection and try again.");
    }
    busy.current = false;
    setSending(false);
  }

  const invalid = (name: string) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    "aria-required": true,
  });
  const error = (name: string) => errors[name] && <p id={`${name}-error`} className="mt-1 text-xs text-red-300">{errors[name]}</p>;
  const label = "mb-1 block text-sm text-slate-300";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-3"
      onFocus={() => {
        if (!started.current) track("form_start", { form: "landing", service });
        started.current = true;
      }}
    >
      <h2 className="text-xl font-semibold">Get a free marketing audit</h2>
      <div>
        <label htmlFor="full_name" className={label}>Full name</label>
        <input {...invalid("full_name")} className="field" autoComplete="name" maxLength={100} />
        {error("full_name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>Mobile number / WhatsApp</label>
        <input {...invalid("phone")} type="tel" className="field" autoComplete="tel" placeholder="+91 …" maxLength={30} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor="website_url" className={label}>Website URL (optional)</label>
        <input {...invalid("website_url")} aria-required={false} className="field" inputMode="url" autoComplete="url" placeholder="yourbusiness.in" maxLength={300} />
        {error("website_url")}
      </div>
      <div>
        <label htmlFor="service" className={label}>Required service</label>
        <select {...invalid("service")} className="field" defaultValue={service}>
          {LANDING_SERVICES.map((option) => <option key={option}>{option}</option>)}
        </select>
        {error("service")}
      </div>
      <div>
        <label htmlFor="budget" className={label}>{budget === "advertising" ? "Monthly advertising budget" : "Approximate budget"}</label>
        <select {...invalid("budget")} className="field" defaultValue="">
          <option value="" disabled>Choose one</option>
          {(budget === "advertising" ? AD_BUDGET_OPTIONS : PROJECT_BUDGET_OPTIONS).map((option) => <option key={option}>{option}</option>)}
        </select>
        {error("budget")}
      </div>
      <div>
        <label className="flex gap-3 text-xs leading-5 text-slate-400">
          <input type="checkbox" {...invalid("consent")} className="mt-0.5 size-5 shrink-0 accent-brand-500" />
          <span>
            I agree to be contacted by call or WhatsApp about this enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="text-brand-300 underline underline-offset-2">Privacy Policy</Link>.
          </span>
        </label>
        {error("consent")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company_fax">Leave this empty</label>
        <input id="company_fax" name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>
      {failure && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">{failure}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={sending}>
        {sending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {sending ? "Sending…" : "Get My Free Audit"}
        {!sending && <ArrowRight className="size-4" aria-hidden />}
      </Button>
    </form>
  );
}
