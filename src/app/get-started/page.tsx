import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/contact/lead-form";
import { Analytics } from "@/components/site/analytics";
import { Logo } from "@/components/site/logo";
import { getSettings } from "@/lib/content";

// The page your ads point to: one message, one short form, no menu. Kept out of search results.
export const metadata: Metadata = {
  title: "Free Strategy Call",
  description: "Tell us your name, number and what you need. NEXT DIGITECH will get in touch for a free strategy call.",
  robots: { index: false, follow: true },
};

const POINTS = ["Free strategy call, no obligation", "Clear monthly reporting", "Your ad accounts stay yours"];

export default async function GetStartedPage() {
  const { whatsapp_number } = await getSettings();
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div aria-hidden className="absolute -top-48 left-1/2 h-96 w-[44rem] max-w-none -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
      <header className="relative mx-auto max-w-5xl px-5 py-5">
        <Logo />
      </header>
      <main className="relative mx-auto grid max-w-5xl items-center gap-8 px-5 pb-12 lg:min-h-[75dvh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Get more leads for <span className="text-gradient">your business</span>
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Instagram and Google ads, SEO and websites, planned around the customers you want.
          </p>
          <ul className="mt-6 space-y-2.5 text-slate-300">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <Check className="size-4.5 shrink-0 text-brand-400" aria-hidden /> {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-ink-900 p-6 shadow-[0_30px_90px_-40px_rgb(16_185_129/0.5)]">
          <LeadForm whatsapp={whatsapp_number} />
        </div>
      </main>
      <footer className="relative mx-auto max-w-5xl px-5 pb-8 text-center text-xs text-slate-500">
        © NEXT DIGITECH · <Link href="/privacy-policy" className="hover:text-white">Privacy</Link> ·{" "}
        <Link href="/terms" className="hover:text-white">Terms</Link>
      </footer>
      <Analytics />
    </div>
  );
}
