import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { FacebookLogo, GoogleLogo } from "@/components/ui/brand-logos";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/format";
import { ReportCard } from "./report-card";

export async function Hero() {
  const { whatsapp_number } = await getSettings();
  const chat = whatsapp_number && whatsappLink(whatsapp_number, "Hi Next Digitech, I'd like to talk about getting more leads.");
  return (
    <div className="theme-deep relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_80%_at_50%_20%,#000,transparent)]" />
      <div aria-hidden className="live-drift absolute -top-24 -left-24 size-[26rem] rounded-full bg-[#ec4899]/20 blur-3xl" />
      <div aria-hidden className="live-drift absolute top-40 right-[-8rem] size-[30rem] rounded-full bg-[#3b82f6]/20 blur-3xl [animation-delay:-9s]" />
      <div aria-hidden className="live-breathe absolute bottom-[-10rem] left-1/3 size-[24rem] rounded-full bg-[#9333ea]/25 blur-3xl" />
      <Container className="relative grid items-center gap-14 pt-32 pb-20 sm:pt-40 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pb-28">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300">
            <span className="live-beat size-1.5 rounded-full bg-brand-400" />
            Digital marketing &amp; technology agency
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Get more qualified leads from Google and Meta, and <span className="live-shimmer bg-clip-text text-transparent">see what each one costs</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-slate-400">
            A digital marketing agency for online stores, real estate, clinics and local businesses. Ads, SEO,
            websites and automation, run by one team.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact?intent=consultation" size="lg">
              Book a Free Audit <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            {chat && (
              <a href={chat} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg", variant: "secondary" })}>
                <MessageCircle className="size-4 text-brand-400" aria-hidden /> WhatsApp us
              </a>
            )}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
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
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            {["Clear monthly reporting", "Your accounts stay yours", "Working worldwide"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 text-brand-400" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {[
              { value: "2024", label: "Working since" },
              { value: "₹9,999", label: "Monthly plans from" },
              { value: "Free", label: "First audit" },
            ].map((fact, i) => (
              <div key={fact.label} style={{ animationDelay: `${300 + i * 150}ms` }} className="animate-rise flex flex-col-reverse rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-4 text-center backdrop-blur transition hover:-translate-y-1 hover:border-white/25">
                <dt className="mt-1 text-xs text-slate-400">{fact.label}</dt>
                <dd className="text-brand-400 text-xl font-bold sm:text-2xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="animate-rise [animation-delay:150ms]">
          <ReportCard />
        </div>
      </Container>
    </div>
  );
}
