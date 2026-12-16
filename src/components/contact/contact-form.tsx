"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { useCallback, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { BUDGET_OPTIONS, contactSchema, fieldErrors, SERVICE_OPTIONS, TIME_SLOTS } from "@/lib/validation/contact";

type Intent = "general" | "consultation";

function Field({
  name,
  label,
  error,
  optional,
  className = "",
  children,
}: {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm text-slate-300">
        {label}
        {optional && <span className="text-slate-500"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-300">{error}</p>
      )}
    </div>
  );
}

export function ContactForm({
  initialIntent,
  initialService,
  initialMessage,
}: {
  initialIntent: Intent;
  initialService: string;
  initialMessage: string;
}) {
  const [intent, setIntent] = useState<Intent>(initialIntent);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  // The confirmation is much shorter than the form, so bring it back into view (and to screen readers).
  const showConfirmation = useCallback((node: HTMLDivElement | null) => {
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: "center" });
  }, []);

  const invalid = (name: string) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  function showErrors(next: Record<string, string>) {
    setErrors(next);
    const first = formRef.current?.querySelector<HTMLElement>(
      Object.keys(next).map((name) => `[name="${name}"]`).join(",") || "[aria-invalid=true]",
    );
    first?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailure("");
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "");
    const payload = {
      full_name: value("full_name"),
      business_name: value("business_name"),
      email: value("email"),
      phone: value("phone"),
      website_url: value("website_url"),
      service: value("service"),
      budget: value("budget"),
      message: value("message"),
      intent,
      preferred_date: intent === "consultation" ? value("preferred_date") : "",
      preferred_time: intent === "consultation" ? value("preferred_time") : "",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? "",
      consent: form.get("consent") === "on",
      source_path: window.location.pathname + window.location.search.slice(0, 150),
      company_fax: value("company_fax"),
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) return showErrors(fieldErrors(parsed.error));
    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      if (response.ok) {
        track("generate_lead", { service: payload.service, intent });
        setStatus("sent");
        return;
      }
      setStatus("idle");
      setFailure(result.error ?? "Something went wrong. Please try again.");
      if (result.fields) showErrors(result.fields);
    } catch {
      setStatus("idle");
      setFailure("We could not reach the server. Check your connection and try again.");
    }
  }

  if (status === "sent") {
    return (
      <div ref={showConfirmation} tabIndex={-1} role="status" className="flex min-h-96 flex-col items-center justify-center text-center outline-none">
        <CheckCircle2 className="size-12 text-emerald-300" aria-hidden />
        <h2 className="mt-5 text-2xl font-semibold">Thank you, we have your {intent === "consultation" ? "request" : "enquiry"}.</h2>
        <p className="mt-3 max-w-sm text-slate-400">
          {intent === "consultation" ? "We will be in touch to confirm a time for your call." : "We will reply using the details you shared."}
        </p>
        <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>Send another message</Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      <fieldset>
        <legend className="sr-only">What would you like to do?</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full border border-white/10 p-1">
          {([["general", "Send an enquiry"], ["consultation", "Book a consultation"]] as const).map(([value, label]) => (
            <label key={value} className={`cursor-pointer rounded-full py-2.5 text-center text-sm transition has-focus-visible:outline-2 has-focus-visible:outline-brand-400 ${intent === value ? "bg-white/10 font-medium text-white" : "text-slate-400 hover:text-white"}`}>
              <input type="radio" name="intent" value={value} checked={intent === value} onChange={() => setIntent(value)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field name="full_name" label="Full name" error={errors.full_name}>
          <input {...invalid("full_name")} className="field" autoComplete="name" maxLength={100} />
        </Field>
        <Field name="business_name" label="Business name" error={errors.business_name}>
          <input {...invalid("business_name")} className="field" autoComplete="organization" maxLength={140} />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input {...invalid("email")} type="email" className="field" autoComplete="email" maxLength={200} />
        </Field>
        <Field name="phone" label="Phone / WhatsApp" error={errors.phone}>
          <input {...invalid("phone")} type="tel" className="field" autoComplete="tel" placeholder="+91 …" maxLength={30} />
        </Field>
        <Field name="website_url" label="Website URL" optional error={errors.website_url} className="sm:col-span-2">
          <input {...invalid("website_url")} className="field" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" maxLength={300} />
        </Field>
        <Field name="service" label="Service required" error={errors.service}>
          <select {...invalid("service")} className="field" defaultValue={initialService}>
            <option value="" disabled>Choose one</option>
            {SERVICE_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </Field>
        <Field name="budget" label="Monthly marketing budget" error={errors.budget}>
          <select {...invalid("budget")} className="field" defaultValue="">
            <option value="" disabled>Choose one</option>
            {BUDGET_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </Field>
        {intent === "consultation" && (
          <>
            <Field name="preferred_date" label="Preferred date" optional error={errors.preferred_date}>
              <input {...invalid("preferred_date")} type="date" className="field" min={new Date().toISOString().slice(0, 10)} />
            </Field>
            <Field name="preferred_time" label="Preferred time (your local time)" optional error={errors.preferred_time}>
              <select {...invalid("preferred_time")} className="field" defaultValue="">
                <option value="">Any time</option>
                {TIME_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}
              </select>
            </Field>
          </>
        )}
        <Field name="message" label="Message" optional error={errors.message} className="sm:col-span-2">
          <textarea {...invalid("message")} className="field min-h-28 resize-y" defaultValue={initialMessage} maxLength={3000} />
        </Field>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company_fax">Leave this empty</label>
        <input id="company_fax" name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-5">
        <label className="flex gap-3 text-sm leading-6 text-slate-400">
          <input type="checkbox" {...invalid("consent")} className="mt-1 size-4 shrink-0 accent-brand-500" />
          <span>
            I agree to be contacted about this enquiry, as described in the{" "}
            <Link href="/privacy-policy" className="text-brand-300 underline underline-offset-2">Privacy Policy</Link>.
          </span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-1.5 text-xs text-red-300">{errors.consent}</p>}
      </div>

      {failure && (
        <p role="alert" className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 p-3.5 text-sm text-red-200">{failure}</p>
      )}

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={status === "sending"}>
        {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
        {status === "sending" ? "Sending…" : intent === "consultation" ? "Request my strategy call" : "Send enquiry"}
      </Button>
    </form>
  );
}
