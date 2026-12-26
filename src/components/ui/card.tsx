import type { ReactNode } from "react";

export const cardClasses =
  "spotlight rounded-2xl border border-line bg-ink-900";

export const cardHover = "transition duration-300 hover:-translate-y-1 hover:border-brand-400/40";

export function Card({ children, className = "", interactive = false }: { children: ReactNode; className?: string; interactive?: boolean }) {
  return <div className={`${cardClasses} ${interactive ? cardHover : ""} p-6 sm:p-7 ${className}`}>{children}</div>;
}
