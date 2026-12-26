import { ArrowRight, Check } from "lucide-react";
import { FacebookLogo, GoogleLogo } from "@/components/ui/brand-logos";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { ParticleField } from "@/components/ui/particle-field";
import { DemoDashboard } from "./demo-dashboard";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(75%_70%_at_50%_0%,#000,transparent)]" />
      <div aria-hidden className="live-drift absolute -top-56 left-[20%] h-[30rem] w-[30rem] rounded-full bg-brand-500/25 blur-[120px]" />
      <div aria-hidden className="live-drift absolute -top-20 right-[5%] h-80 w-80 rounded-full bg-accent-teal/25 blur-[110px] [animation-delay:-7s]" />
      <div aria-hidden className="live-drift absolute bottom-0 left-[-5%] h-72 w-72 rounded-full bg-lime-300/10 blur-[100px] [animation-delay:-12s]" />
      <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(transparent_4rem,#000_12rem,#000_60%,transparent)]">
        <ParticleField />
      </div>
      <Container className="relative grid items-center gap-14 pt-32 pb-20 sm:pt-40 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pb-28">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300">
            <span className="live-beat size-1.5 rounded-full bg-brand-400" />
            Digital marketing &amp; technology agency
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Digital Marketing Agency for <span className="text-gradient live-shimmer">Leads, Sales and Growth</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-slate-400">
            Your growth is our business. Google Ads, Meta Ads, SEO, websites and automation, run by one team.
            For online stores, real estate, clinics and local businesses.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact?intent=consultation" size="lg">
              Book a Free Audit <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="#services" variant="secondary" size="lg">
              Explore Our Services
            </ButtonLink>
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
        </div>
        <div className="animate-rise [animation-delay:150ms]">
          <div className="live-bob">
            <DemoDashboard />
          </div>
        </div>
      </Container>
    </div>
  );
}
