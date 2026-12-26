import { ArrowRight, Check, Globe, Search, ThumbsUp } from "lucide-react";
import { FacebookLogo, GoogleLogo, WhatsAppLogo } from "@/components/ui/brand-logos";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/format";
import { ReportCard } from "./report-card";

const CHANNEL_CHIPS = [
  { label: "Google Ads", Icon: Search, place: "top-0 left-0", delay: "0s" },
  { label: "Meta Ads", Icon: ThumbsUp, place: "top-0 right-0", delay: "-2s" },
  { label: "Websites", Icon: Globe, place: "bottom-0 left-0", delay: "-4s" },
  { label: "WhatsApp follow-up", Icon: WhatsAppLogo, place: "bottom-0 right-0", delay: "-1s" },
];

export async function Hero() {
  const { whatsapp_number } = await getSettings();
  const chat = whatsapp_number && whatsappLink(whatsapp_number, "Hi Next Digitech, I'd like to talk about getting more leads.");
  return (
    <div className="bg-brand-600 px-2 pt-18 pb-2 sm:px-5 sm:pb-5">
    <div className="theme-deep relative overflow-hidden rounded-2xl">
      <div aria-hidden className="live-drift absolute top-24 right-[-8rem] size-[30rem] rounded-full bg-[#f97316]/10 blur-3xl" />
      <div aria-hidden className="live-breathe absolute bottom-[-10rem] left-1/4 size-[24rem] rounded-full bg-[#7c3aed]/10 blur-3xl" />
      <Container className="relative grid items-center gap-14 py-12 lg:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300">
            <span className="live-beat size-1.5 rounded-full bg-brand-400" />
            Digital marketing &amp; technology agency
          </p>
          <h1 className="mt-6 text-4xl font-medium tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Get more qualified leads from Google and Meta, and <span className="live-shimmer bg-clip-text text-transparent">see what each one costs</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-slate-400">
            A digital marketing agency for online stores, real estate, clinics and local businesses. Ads, SEO,
            websites and automation, run by one team.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact?intent=consultation" size="lg">
              Book a Free Audit <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            {chat && (
              <a href={chat} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg", variant: "secondary" })}>
                <WhatsAppLogo className="size-4 text-[#25D366]" /> WhatsApp us
              </a>
            )}
          </div>
          <div className="mt-6 hidden flex-wrap items-center gap-3 text-sm text-slate-400 sm:flex">
            <span>We run ads on</span>
            {[
              { name: "Google", Logo: GoogleLogo },
              { name: "Facebook", Logo: FacebookLogo },
            ].map(({ name, Logo }) => (
              <span key={name} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-3.5 pl-2 font-medium text-white">
                <Logo /> {name}
              </span>
            ))}
          </div>
          <ul className="mt-5 hidden flex-wrap gap-x-6 gap-y-2 text-sm sm:flex text-slate-400">
            {["Clear monthly reporting", "Your accounts stay yours", "Working worldwide"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 text-brand-400" aria-hidden /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-rise relative [animation-delay:150ms] lg:px-4 lg:py-12">
          <ReportCard />
          {CHANNEL_CHIPS.map(({ label, Icon, place, delay }) => (
            <p key={label} aria-hidden className={`live-bob absolute hidden items-center gap-2 rounded-2xl border border-white/10 bg-ink-900 py-2 pr-4 pl-2 text-sm font-medium text-white shadow-lg lg:flex ${place}`} style={{ animationDelay: delay }}>
              <span className="bg-brand-600 inline-flex size-7 items-center justify-center rounded-xl text-[#fff]"><Icon className="size-4" /></span>
              {label}
            </p>
          ))}
        </div>
      </Container>
    </div>
    </div>
  );
}
