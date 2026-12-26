import { ArrowRight, Check, CircleAlert } from "lucide-react";
import { FinalCta } from "@/components/sections/final-cta";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Container, PageHero } from "@/components/ui/section";
import { INDUSTRIES } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Digital Marketing by Industry | Next Digitech",
  "Marketing for real estate, healthcare, dental, restaurants, e-commerce and SaaS. See how Next Digitech helps businesses like yours get more leads.",
  "/industries",
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Growth strategies that fit your industry" description="Buyers behave differently in every sector. Here is how we approach the ones we focus on. We also work with small and medium businesses and startups outside them." />
      {INDUSTRIES.map((industry) => (
        <section key={industry.slug} id={industry.slug} className="scroll-mt-20 border-b border-white/[0.07] py-16 sm:py-20">
          <Container className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <Reveal>
              <IconTile name={industry.icon} />
              <h2 className="mt-5 text-3xl font-semibold">{industry.title}</h2>
              <p className="mt-4 leading-7 text-slate-400">{industry.summary}</p>
              <ButtonLink href="/contact?intent=consultation" variant="secondary" className="mt-7">
                Discuss your business <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.08} className="grid gap-4 sm:grid-cols-2">
              <Card>
                <h3 className="text-sm font-semibold">Common challenges</h3>
                <ul className="mt-5 space-y-4">
                  {industry.challenges.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-400">
                      <CircleAlert className="mt-1 size-4 shrink-0 text-slate-500" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card>
                <h3 className="text-sm font-semibold">Our approach</h3>
                <ul className="mt-5 space-y-4">
                  {industry.approach.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                      <Check className="mt-1 size-4 shrink-0 text-brand-400" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </Container>
        </section>
      ))}
      <FinalCta />
    </>
  );
}
