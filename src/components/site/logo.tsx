import Link from "next/link";

/** An "N" whose last stroke carries on upward into an arrow. Keep in step with app/icon.svg. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[28%] bg-linear-to-br from-brand-300 via-brand-400 to-accent-teal shadow-[0_6px_20px_-6px_rgb(52_211_153/0.7)] ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 36 36" className="size-full">
        <path d="M9.5 26.5V12l13 13.5V10M17.5 15l5-5 5 5" fill="none" stroke="#04130e" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="NEXT DIGITECH home">
      <LogoMark className="size-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="text-[1.3rem] leading-none font-bold tracking-[-0.035em] whitespace-nowrap text-white">
        Next<span className="ml-[0.22em] font-medium text-brand-300">Digitech</span>
      </span>
    </Link>
  );
}
