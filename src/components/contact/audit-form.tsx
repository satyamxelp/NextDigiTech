"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { newSubmissionId, saveLead } from "@/lib/lead-handoff";
import { auditLeadSchema, fieldErrors } from "@/lib/validation/contact";
import { AD_BUDGET_OPTIONS } from "@/lib/validation/options";

/** Four fields, so booking an audit takes under a minute on a phone. */
export function AuditForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [sending, setSending] = useState(false);
  const submission = useRef("");
  const started = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "");
    const payload = {
      intent: "audit" as const,
      full_name: value("full_name"),
      phone: value("phone"),
      website_url: value("website_url"),
      budget: value("budget"),
      service: "Not sure yet",
      consent: true, // pressing the button is the agreement, as the line under it says
      source_path: (window.location.pathname + window.location.search).slice(0, 150),
      company_fax: value("company_fax"),
      attribution: getAttribution(),
      submission_id: (submission.current ||= newSubmissionId()),
    };
    setFailure("");
    const parsed = auditLeadSchema.safeParse(payload);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setSending(true);
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { id?: string; error?: string; fields?: Record<string, string> };
      if (response.ok) {
        saveLead({ id: result.id ?? payload.submission_id, service: payload.service, consultation: true, phone: payload.phone, email: "" });
        router.push("/thank-you");
        return;
      }
      if (result.fields) setErrors(result.fields);
      setFailure(result.error ?? "Something went wrong. Please try again.");
    } catch {
      setFailure("We could not reach the server. Check your connection and try again.");
    }
    setSending(false);
  }

  const field = (name: string) => ({
    id: name,
    name,
    className: "field min-h-11",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] && <p id={`${name}-error`} className="mt-1.5 text-xs text-red-300">{errors[name]}</p>;
  const label = "mb-1.5 block text-sm text-slate-300";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-4"
      onFocus={() => {
        if (!started.current) track("form_start", { form: "audit" });
        started.current = true;
      }}
    >
      <h2 className="text-xl font-semibold">Book a Free Audit</h2>
      <div>
        <label htmlFor="full_name" className={label}>Your name</label>
        <input {...field("full_name")} autoComplete="name" maxLength={100} />
        {error("full_name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone / WhatsApp</label>
        <input {...field("phone")} type="tel" autoComplete="tel" placeholder="+91 …" maxLength={30} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor="website_url" className={label}>Website (optional)</label>
        <input {...field("website_url")} inputMode="url" autoComplete="url" placeholder="yourbusiness.in" maxLength={300} />
        {error("website_url")}
      </div>
      <div>
        <label htmlFor="budget" className={label}>Monthly ad budget</label>
        <select {...field("budget")} defaultValue="">
          <option value="" disabled>Choose one</option>
          {AD_BUDGET_OPTIONS.map((option) => <option key={option}>{option}</option>)}
        </select>
        {error("budget")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company_fax">Leave this empty</label>
        <input id="company_fax" name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>
      {failure && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 p-3.5 text-sm text-red-200">{failure}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={sending}>
        {sending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        {sending ? "Sending…" : "Book a Free Audit"}
        {!sending && <ArrowRight className="size-4" aria-hidden />}
      </Button>
      <p className="text-center text-xs leading-5 text-slate-500">
        By pressing the button you agree that we may contact you about this request. See our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>.
      </p>
    </form>
  );
}
