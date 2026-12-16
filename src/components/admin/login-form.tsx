"use client";

import { Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { adminRequest, hardNavigate } from "./request";

export function LoginForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const result = await adminRequest("/api/admin/login", "POST", { email: data.get("email"), password: data.get("password") });
    if (result.ok) return hardNavigate("/admin");
    setBusy(false);
    setError(result.error ?? "Could not sign in.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="field" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm text-slate-300">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={busy}>
        {busy && <Loader2 className="size-4 animate-spin" aria-hidden />} Sign in
      </Button>
    </form>
  );
}
