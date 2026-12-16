import type { ReactNode } from "react";

export const cardClasses =
  "spotlight rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.045] to-white/[0.015]";

export const cardHover = "transition duration-300 hover:-translate-y-1 hover:border-white/20";

export function Card({ children, className = "", interactive = false }: { children: ReactNode; className?: string; interactive?: boolean }) {
  return <div className={`${cardClasses} ${interactive ? cardHover : ""} p-6 sm:p-7 ${className}`}>{children}</div>;
}
