import { ArrowRight, BarChart3, FileBarChart, Headset, KeyRound, ReceiptIndianRupee, Search } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/brand-logos";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { whatsappLink } from "@/lib/format";

// Each of these is a promise to every client. Remove any the business cannot keep.
const COMMITMENTS = [
  { Icon: KeyRound, title: "Account Ownership", text: "Your advertising accounts and business data remain yours." },
  { Icon: ReceiptIndianRupee, title: "Transparent Pricing", text: "Clear service fees and advertising budgets." },
  { Icon: FileBarChart, title: "Performance Reporting", text: "Understand your campaign performance and advertising spend through regular reports." },
  { Icon: Headset, title: "Dedicated Support", text: "Direct communication with the team managing your campaigns." },
  { Icon: BarChart3, title: "Data-Driven Decisions", text: "Campaign improvements based on measurable performance." },
  { Icon: Search, title: "Free Initial Audit", text: "Discover marketing opportunities before committing to a paid service." },
];

export function TrustAndCta({ whatsapp }: { whatsapp?: string }) {
  return (
    <Section className="!pt-0">
      <SectionHeading align="center" title="Why Businesses Choose Next Digitech" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMMITMENTS.map(({ Icon, title, text }, i) => (
          <li key={title} className={`p-6 ${cardClasses}`}>
            <p className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-ink-800 text-brand-300"><Icon className="size-5" aria-hidden /></span>
              <span aria-hidden className="text-sm font-semibold text-slate-500">0{i + 1}</span>
            </p>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
          </li>
        ))}
      </ul>
      <div className="relative mt-10 overflow-hidden rounded-[20px] border border-line bg-ink-800 px-6 py-10 text-center sm:px-12">
        <div aria-hidden className="absolute -top-24 -left-16 size-64 rounded-full bg-[#7c3aed]/15 blur-3xl" />
        <div aria-hidden className="absolute -right-16 -bottom-24 size-64 rounded-full bg-[#f97316]/15 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-xl text-2xl font-semibold sm:text-3xl">Ready to Turn More Clicks Into Customers?</h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-400">
            Let&apos;s review your current marketing strategy and identify opportunities to generate more qualified leads for your business.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact?intent=consultation" size="lg">
              Book a Free Audit <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            {whatsapp && (
              <a href={whatsappLink(whatsapp, "Hi Next Digitech, I'd like a review of my marketing.")} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg", variant: "secondary" })}>
                <WhatsAppLogo className="size-4 text-[#25D366]" /> Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
