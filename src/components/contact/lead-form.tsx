"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/brand-logos";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { getAttribution } from "@/lib/attribution";
import { newSubmissionId, saveLead } from "@/lib/lead-handoff";
import { track } from "@/lib/analytics";
import { whatsappLink } from "@/lib/format";
import { fieldErrors, quickLeadSchema, SERVICE_OPTIONS } from "@/lib/validation/contact";

/** Name, phone, service. Kept short for people arriving from an ad on their phone. */
export function LeadForm({ whatsapp }: { whatsapp: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [failure, setFailure] = useState("");
  const router = useRouter();
  const submission = useRef("");
  const started = useRef(false);

  const chat = whatsapp ? whatsappLink(whatsapp, "Hi Next Digitech, I saw your ad and I'd like to talk about growing my business.") : "";
  const chatButton = chat && (
    <a href={chat} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-400/60">
      <WhatsAppLogo className="size-4.5 text-[#25D366]" /> Message us on WhatsApp
    </a>
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const value = (name: string) => String(form.get(name) ?? "");
    const payload = {
      intent: "quick",
      full_name: value("full_name"),
      phone: value("phone"),
      service: value("service"),
      consent: true, // pressing the button is the agreement, as the line under it says
      source_path: (window.location.pathname + window.location.search).slice(0, 150),
      company_fax: value("company_fax"),
      attribution: getAttribution(),
      submission_id: (submission.current ||= newSubmissionId()),
    };
    setFailure("");
    const parsed = quickLeadSchema.safeParse(payload);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      element.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { id?: string; error?: string; fields?: Record<string, string> };
      if (response.ok) {
        saveLead({ id: result.id ?? payload.submission_id ?? "", service: payload.service, consultation: false, phone: payload.phone, email: "" });
        router.push("/thank-you");
        return;
      }
      if (result.fields) setErrors(result.fields);
      setFailure(result.error ?? "Something went wrong. Please try again.");
    } catch {
      setFailure("We could not reach the server. Check your connection and try again.");
    }
    setStatus("idle");
  }

  const invalid = (name: string) => ({
    id: name,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-xs text-red-300">{errors[name]}</p>
    );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-4"
      onFocus={() => {
        if (!started.current) track("form_start", { form: "get-started" });
        started.current = true;
      }}
    >
      <h2 className="text-xl font-semibold">Get your free audit</h2>
      <div>
        <label htmlFor="full_name" className="mb-1.5 block text-sm text-slate-300">Your name</label>
        <input {...invalid("full_name")} className="field" autoComplete="name" maxLength={100} />
        {error("full_name")}
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm text-slate-300">Phone / WhatsApp</label>
        <input {...invalid("phone")} type="tel" className="field" autoComplete="tel" placeholder="+91 …" maxLength={30} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm text-slate-300">What do you need?</label>
        <select {...invalid("service")} className="field" defaultValue="">
          <option value="" disabled>Choose one</option>
          {SERVICE_OPTIONS.map((option) => <option key={option}>{option}</option>)}
        </select>
        {error("service")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company_fax">Leave this empty</label>
        <input id="company_fax" name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>
      {failure && (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 p-3.5 text-sm text-red-200">{failure}</p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
        {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
        {status === "sending" ? "Sending…" : "Book a Free Audit"}
        {status !== "sending" && <ArrowRight className="size-4" aria-hidden />}
      </Button>
      <p className="text-center text-xs leading-5 text-slate-500">
        By pressing the button you agree that we may contact you about this request. See our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>.
      </p>
      {chatButton}
    </form>
  );
}
