"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/content/types";
import { adminRequest } from "./request";

const FIELDS: { name: keyof SiteSettings; label: string; placeholder: string }[] = [
  { name: "contact_email", label: "Business email", placeholder: "hello@yourdomain.com" },
  { name: "whatsapp_number", label: "WhatsApp number", placeholder: "+91 …" },
  { name: "phone", label: "Phone number", placeholder: "+91 …" },
  { name: "booking_url", label: "Booking calendar link", placeholder: "https://calendly.com/…" },
  { name: "instagram_url", label: "Instagram", placeholder: "https://instagram.com/…" },
  { name: "facebook_url", label: "Facebook", placeholder: "https://facebook.com/…" },
  { name: "linkedin_url", label: "LinkedIn", placeholder: "https://linkedin.com/company/…" },
  { name: "x_url", label: "X", placeholder: "https://x.com/…" },
  { name: "youtube_url", label: "YouTube", placeholder: "https://youtube.com/@…" },
];

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [values, setValues] = useState(settings);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    const result = await adminRequest("/api/admin/settings", "PUT", values);
    setBusy(false);
    setErrors(result.fields ?? {});
    setMessage(result.ok ? { ok: true, text: "Saved. The website is updated." } : { ok: false, text: result.error ?? "Could not save." });
    if (result.ok) router.refresh();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {FIELDS.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="mb-1.5 block text-sm text-slate-300">{field.label}</label>
          <input id={field.name} name={field.name} className="field" placeholder={field.placeholder} value={values[field.name]} aria-invalid={Boolean(errors[field.name])} onChange={(e) => setValues({ ...values, [field.name]: e.target.value })} />
          {errors[field.name] && <p className="mt-1.5 text-xs text-red-300">{errors[field.name]}</p>}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" disabled={busy}>{busy && <Loader2 className="size-4 animate-spin" aria-hidden />} Save settings</Button>
        {message && <p role="status" className={`text-sm ${message.ok ? "text-emerald-300" : "text-red-300"}`}>{message.text}</p>}
      </div>
    </form>
  );
}

export function PasswordForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    const result = await adminRequest("/api/admin/password", "POST", { current: data.get("current"), next: data.get("next") });
    setBusy(false);
    setMessage(result.ok ? { ok: true, text: "Password changed." } : { ok: false, text: result.error ?? "Could not change it." });
    if (result.ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="current" className="mb-1.5 block text-sm text-slate-300">Current password</label>
        <input id="current" name="current" type="password" autoComplete="current-password" required className="field" />
      </div>
      <div>
        <label htmlFor="next" className="mb-1.5 block text-sm text-slate-300">New password (12+ characters)</label>
        <input id="next" name="next" type="password" autoComplete="new-password" required minLength={12} className="field" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" variant="secondary" disabled={busy}>Change password</Button>
        {message && <p role="status" className={`text-sm ${message.ok ? "text-emerald-300" : "text-red-300"}`}>{message.text}</p>}
      </div>
    </form>
  );
}
