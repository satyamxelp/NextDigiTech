import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-xs font-medium tracking-[0.18em] text-brand-300 uppercase">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <header className={`mb-12 max-w-2xl sm:mb-16 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-semibold sm:text-[2.5rem] sm:leading-[1.15]">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-pretty text-slate-400 sm:text-lg">{description}</p>}
    </header>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.07]">
      <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_90%_at_50%_0%,#000,transparent)]" />
      <div aria-hidden className="live-breathe absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />
      <Container className="relative pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="max-w-3xl animate-rise">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-4xl font-semibold sm:text-6xl sm:leading-[1.08]">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-slate-400">{description}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </div>
  );
}
