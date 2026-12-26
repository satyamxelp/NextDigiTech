import Link from "next/link";

/** An "N" drawn as connected points, ending in a brighter one. Keep in step with app/icon.png and app/favicon.ico. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[23%] border border-brand-400/30 bg-ink-900 shadow-[0_6px_20px_-6px_rgb(139_92_246/0.6)] ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 96 96" className="size-full">
        <path d="M28 70V28L68 68V26" fill="none" stroke="#c084fc" strokeWidth="6" strokeLinejoin="round" />
        <g fill="#8b5cf6">
          <circle cx="28" cy="70" r="9" fill="#f97316" />
          <circle cx="28" cy="28" r="9" />
          <circle cx="68" cy="68" r="9" />
        </g>
        <circle cx="68" cy="26" r="12" fill="#f97316" />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex min-h-11 items-center gap-2.5" aria-label="Next Digitech home">
      <LogoMark className="size-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="text-[1.3rem] leading-none font-bold tracking-[-0.035em] whitespace-nowrap text-white">
        Next<span className="ml-[0.22em] font-medium text-brand-300">Digitech</span>
      </span>
    </Link>
  );
}
