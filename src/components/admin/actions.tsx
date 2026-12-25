"use client";

import { Loader2, LogOut, Mail, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { LEAD_STATUSES, statusLabel, type LeadStatus } from "@/lib/admin/resources";
import { adminRequest, hardNavigate } from "./request";

/** Two clicks to delete, so one stray tap never destroys a record. */
export function DeleteButton({ url, redirectTo, label = "Delete" }: { url: string; redirectTo: string; label?: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setBusy(true);
    const result = await adminRequest(url, "DELETE");
    setBusy(false);
    if (!result.ok) return setError(result.error ?? "Could not delete.");
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {confirming ? (
        <>
          <Button variant="danger" size="sm" disabled={busy} onClick={remove}>
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden />} Confirm delete
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>Cancel</Button>
        </>
      ) : (
        <Button variant="danger" size="sm" onClick={() => setConfirming(true)}>
          <Trash2 className="size-4" aria-hidden /> {label}
        </Button>
      )}
      {error && <span role="alert" className="text-sm text-red-300">{error}</span>}
    </div>
  );
}

export function LeadStatusSelect({ id, status, name }: { id: string; status: LeadStatus; name: string }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  async function change(next: LeadStatus) {
    const previous = value;
    setValue(next);
    setError("");
    const result = await adminRequest(`/api/admin/leads/${id}/status`, "PUT", { status: next });
    if (!result.ok) {
      setValue(previous);
      return setError(result.error ?? "Not saved");
    }
    startTransition(() => router.refresh());
  }

  return (
    <span className="inline-flex items-center gap-2">
      <select
        aria-label={`Status for ${name}`}
        className="field !w-36 !py-1.5 text-sm capitalize"
        value={value}
        disabled={pending}
        onChange={(event) => change(event.target.value as LeadStatus)}
      >
        {LEAD_STATUSES.map((option) => <option key={option} value={option}>{statusLabel(option)}</option>)}
      </select>
      {error && <span role="alert" className="text-xs text-red-300">{error}</span>}
    </span>
  );
}

export function ResendButton({ id }: { id: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function resend() {
    setBusy(true);
    setMessage("");
    const result = await adminRequest(`/api/admin/inquiries/${id}/resend`, "POST");
    setBusy(false);
    setMessage(result.ok ? "Email sent." : (result.error ?? "Could not send."));
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" size="sm" disabled={busy} onClick={resend}>
        {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Mail className="size-4" aria-hidden />}
        Email this enquiry again
      </Button>
      {message && <span role="status" className="text-sm text-slate-400">{message}</span>}
    </div>
  );
}

export function LogoutButton() {
  const [error, setError] = useState(false);
  async function logout() {
    const result = await adminRequest("/api/admin/logout", "POST");
    if (!result.ok && result.status !== 401) return setError(true);
    hardNavigate("/admin/login");
  }
  return (
    <Button variant="ghost" size="sm" onClick={logout}>
      <LogOut className="size-4" aria-hidden /> {error ? "Try again" : "Sign out"}
    </Button>
  );
}
