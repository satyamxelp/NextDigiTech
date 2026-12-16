import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { LogoutButton } from "@/components/admin/actions";
import { AdminNav } from "@/components/admin/nav";
import { Logo } from "@/components/site/logo";
import { requireAdmin } from "@/lib/auth/session";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="mx-auto grid min-h-dvh max-w-7xl content-start gap-6 px-4 py-5 lg:grid-cols-[13rem_1fr] lg:gap-10 lg:px-8">
      <aside className="min-w-0 lg:sticky lg:top-5 lg:flex lg:h-[calc(100dvh-2.5rem)] lg:flex-col">
        <div className="mb-5 flex items-center justify-between">
          <Logo />
          <div className="lg:hidden"><LogoutButton /></div>
        </div>
        <AdminNav />
        <div className="mt-auto hidden space-y-2 pt-4 lg:block">
          <Link href="/" target="_blank" className="flex items-center gap-2 px-3 text-sm text-slate-400 hover:text-white">
            <ExternalLink className="size-4" aria-hidden /> View website
          </Link>
          <p className="truncate px-3 text-xs text-slate-500">{admin.email}</p>
          <LogoutButton />
        </div>
      </aside>
      <main className="min-w-0 pb-16">{children}</main>
    </div>
  );
}
