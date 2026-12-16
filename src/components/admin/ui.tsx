import Link from "next/link";
import type { ReactNode } from "react";

export function AdminHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        {description && <p className="mt-1 max-w-xl text-sm text-slate-400">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export const Panel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-white/[0.08] bg-ink-900 ${className}`}>{children}</div>
);

export function Table({ head, children, empty }: { head: string[]; children: ReactNode; empty: boolean }) {
  if (empty) return <Panel className="p-10 text-center text-sm text-slate-400">Nothing here yet.</Panel>;
  return (
    <Panel className="overflow-x-auto">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="text-xs text-slate-500">
          <tr>{head.map((label) => <th key={label} scope="col" className="px-4 py-3 font-medium">{label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06] border-t border-white/[0.06]">{children}</tbody>
      </table>
    </Panel>
  );
}

export const cell = "px-4 py-3 align-middle";

export const RowLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="font-medium text-white underline-offset-4 hover:underline">{children}</Link>
);

const EMAIL_STATUS = {
  sent: ["Emailed", "border-emerald-400/30 text-emerald-300"],
  pending: ["Sending", "border-white/15 text-slate-300"],
  failed: ["Email failed", "border-red-400/40 text-red-300"],
  not_configured: ["Email not set up", "border-amber-300/30 text-amber-200"],
} as const;

export function EmailBadge({ status }: { status: keyof typeof EMAIL_STATUS }) {
  const [label, classes] = EMAIL_STATUS[status];
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs whitespace-nowrap ${classes}`}>{label}</span>;
}

export const formatDateTime = (value: Date | string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: process.env.ADMIN_TIME_ZONE || "Asia/Kolkata" }).format(new Date(value));
