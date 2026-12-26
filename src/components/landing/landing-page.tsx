import { ArrowRight, Check, Phone, Plus } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/brand-logos";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClasses } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import { Container, Eyebrow } from "@/components/ui/section";
import type { LandingContent } from "@/content/landing";
import type { Item } from "@/content/landing/types";
import { LANDING_PAGES } from "@/content/landing";
import { SITE } from "@/content/site";
import type { CaseStudy, Testimonial } from "@/content/types";
import { type Category, PROJECTS } from "@/content/work";
import { TestimonialsSection } from "@/components/testimonials/testimonials-section";
import { ProjectCard } from "@/components/work/project-card";
import { formatInr, whatsappLink } from "@/lib/format";
import { siteUrl } from "@/lib/site-url";
import { LandingForm } from "./landing-form";

const RELATED: Record<string, Category[]> = {
  "google-ads-agency": ["Google Ads"],
  "meta-ads-agency": ["Meta Ads"],
  "lead-generation-agency": ["Google Ads", "Meta Ads", "Business Automation"],
  "real-estate-lead-generation": ["Meta Ads", "Business Automation"],
  "healthcare-digital-marketing": ["Google Ads", "SEO"],
  "ecommerce-marketing": ["Shopify Development", "Meta Ads"],
  "shopify-development": ["Shopify Development"],
  "website-development-company": ["Website Development"],
  "seo-agency": ["SEO"],
  "business-automation": ["Business Automation"],
};

/* Server-rendered with no scroll animations, so ad visitors on phones get content immediately. */

function Block({ id, title, intro, children }: { id?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-white/[0.07] py-14 [content-visibility:auto] [contain-intrinsic-size:auto_700px] sm:py-20">
      <Container>
        <h2 className="max-w-2xl text-2xl font-semibold sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-slate-400">{intro}</p>}
        <div className="mt-8 sm:mt-10">{children}</div>
      </Container>
    </section>
  );
}

function Cards({ items, columns = "sm:grid-cols-2 lg:grid-cols-3" }: { items: Item[]; columns?: string }) {
  return (
    <ul className={`grid gap-3 ${columns}`}>
      {items.map(([title, text]) => (
        <li key={title} className={`${cardClasses} p-5`}>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
        </li>
      ))}
    </ul>
  );
}

const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export function LandingPage({ page, whatsapp, phone, studies, testimonials }: { page: LandingContent; whatsapp: string; phone: string; studies: CaseStudy[]; testimonials: Testimonial[] }) {
  const projects = PROJECTS.filter((item) => RELATED[page.slug]?.includes(item.category));
  const chat = whatsapp && whatsappLink(whatsapp, `Hi Next Digitech, I'd like to know about ${page.service}.`);
  const url = `${siteUrl}/${page.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Service", name: page.service, description: page.metaDescription, url, areaServed: "IN", provider: { "@type": "Organization", name: SITE.name, url: siteUrl } },
            { "@type": "FAQPage", mainEntity: page.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
          ],
        }}
      />

      {/* 1. Hero and form. On phones the form follows the buttons; benefits come after it. */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid [mask-image:radial-gradient(80%_95%_at_50%_0%,#000,transparent)]" />
        <Container className="relative grid gap-x-12 gap-y-7 pt-8 pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:pt-14">
          <div className="lg:col-start-1">
            <p className="inline-block rounded-full border border-brand-400/30 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">{page.badge}</p>
            <h1 className="mt-4 text-[2rem] leading-[1.12] font-semibold sm:text-5xl lg:text-6xl">{page.headline}</h1>
            <p className="mt-4 max-w-xl leading-7 text-slate-300 sm:text-lg">{page.subheadline}</p>
            <p className="mt-5 text-white">
              <span className="text-sm text-slate-400">{page.startingPrice.startsWith("₹") ? "Starting at " : "Pricing: "}</span>
              <strong className="text-2xl font-semibold">{page.startingPrice}</strong>
            </p>
            <p className="mt-1 text-xs text-slate-400">{page.priceNote}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#enquire" data-track="book_audit_click" className={buttonClasses({ size: "lg" })}>Get a Free Marketing Audit <ArrowRight className="size-4" aria-hidden /></a>
              {chat && (
                <a href={chat} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg", variant: "secondary" })}>
                  <WhatsAppLogo className="size-4 text-[#25D366]" /> Talk to an Expert
                </a>
              )}
            </div>
          </div>
          <div id="enquire" className="scroll-mt-20 self-start rounded-3xl border border-brand-400/25 bg-ink-900 p-5 shadow-[0_24px_80px_-24px_rgb(124_58_237/0.35)] sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <LandingForm service={page.service} budget={page.budget} />
          </div>
          <ul className="grid content-start gap-2.5 sm:grid-cols-2 lg:col-start-1">
            {page.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2.5 text-sm text-slate-200">
                <Check className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden /> {benefit}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Block title={page.problemsTitle}><Cards items={page.problems} columns="sm:grid-cols-2" /></Block>
      <Block id="services" title={page.servicesTitle}><Cards items={page.services} /></Block>
      <Block title={page.industriesTitle}><Cards items={page.industries} columns="sm:grid-cols-2 lg:grid-cols-4" /></Block>

      <Block title={page.processTitle}>
        <ol className="grid gap-5 lg:grid-cols-5">
          {page.process.map(([title, text], i) => (
            <li key={title} className="border-l border-white/10 pl-5 lg:border-t lg:border-l-0 lg:pt-5 lg:pl-0">
              <p className="font-mono text-xs text-brand-300">0{i + 1}</p>
              <h3 className="mt-2 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block title={page.whyTitle}><Cards items={page.why} /></Block>

      <Block title={page.report.title} intro={page.report.intro}>
        <figure className={`${cardClasses} p-4 sm:p-6`}>
          <p className="inline-block rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200 uppercase">Sample data, not client results</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {page.report.stats.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/[0.08] p-4">
                <dt className="text-xs text-slate-400">{label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={`${page.report.title} table`}>
            <table className="w-full min-w-[26rem] text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr>{page.report.columns.map((column) => <th key={column} scope="col" className="py-2 pr-4 font-medium">{column}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {page.report.rows.map((row) => (
                  <tr key={row[0]}>{row.map((value, i) => <td key={i} className="py-2.5 pr-4 text-slate-200">{value}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      </Block>

      <Block id="pricing" title={page.plansTitle}>
        <ul className="grid gap-4 lg:grid-cols-3">
          {page.plans.map((plan) => (
            <li key={plan.name} className={`relative flex flex-col p-6 ${cardClasses} ${plan.recommended ? "!border-brand-400/60" : ""}`}>
              {plan.recommended && <p className="absolute -top-3 left-6 rounded-full bg-gradient-brand px-3 py-1 text-xs font-medium text-white">Recommended</p>}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-3">
                <span className="text-3xl font-semibold text-white">{plan.price === null ? "Custom quote" : formatInr(plan.price)}</span>
                {plan.price !== null && <span className="text-sm text-slate-400">{plan.unit ?? "/month"}</span>}
              </p>
              <ul className="mt-5 mb-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm text-slate-300">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden /> {feature}
                  </li>
                ))}
              </ul>
              <a href="#enquire" data-track="pricing_click" className={buttonClasses({ size: "lg", variant: plan.recommended ? "primary" : "secondary" }, "mt-auto")}>
                Ask about {plan.name}
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-6 space-y-1 text-sm text-slate-400">
          {page.planNotes.map((note) => <li key={note}>{note}</li>)}
        </ul>
      </Block>

      {studies.length > 0 ? (
        <Block title="Case studies">
          <ul className="grid gap-3 lg:grid-cols-3">
            {studies.slice(0, 3).map((study) => (
              <li key={study.slug} className={`${cardClasses} p-5`}>
                <p className="text-xs text-brand-300">{study.industry}</p>
                <h3 className="mt-2 text-base font-semibold"><Link href={`/case-studies/${study.slug}`} className="underline-offset-4 hover:underline">{study.title}</Link></h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{study.summary}</p>
              </li>
            ))}
          </ul>
        </Block>
      ) : (
        <Block title="How we would approach it" intro="Demonstration scenarios to show our thinking. These are not client projects or results.">
          <Cards items={page.scenarios.map(([title, text]) => [`Demonstration: ${title}`, text] as Item)} />
        </Block>
      )}

      <TestimonialsSection fromDatabase={testimonials} />

      {projects.length > 0 && (
        <Block title="Related projects" intro={projects.every((item) => item.isDemo) ? "Demonstration concepts that show our approach. They are not client work." : undefined}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((item) => <li key={item.slug}><ProjectCard project={item} /></li>)}
          </ul>
        </Block>
      )}

      <Block title="Frequently asked questions">
        <div className="max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {page.faqs.map(([question, answer]) => (
            <details key={question} name="faq" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium text-white [&::-webkit-details-marker]:hidden">
                {question}
                <Plus className="size-5 shrink-0 text-slate-400 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pr-8 pb-4 text-sm leading-7 text-slate-400">{answer}</p>
            </details>
          ))}
        </div>
      </Block>

      <section className="py-14">
        <Container>
          <div className="rounded-[2rem] border border-white/10 bg-ink-800 px-6 py-12 text-center">
            <h2 className="mx-auto max-w-2xl text-2xl font-semibold sm:text-4xl">{page.ctaTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">{page.ctaText}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#enquire" data-track="book_audit_click" className={buttonClasses({ size: "lg" })}>Get a Free Marketing Audit</a>
              {phone && (
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={buttonClasses({ size: "lg", variant: "secondary" })}>
                  <Phone className="size-4" aria-hidden /> Call {phone}
                </a>
              )}
            </div>
          </div>
          <nav aria-label="Other services" className="mt-8">
            <Eyebrow>Other services</Eyebrow>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {LANDING_PAGES.filter((other) => other.slug !== page.slug).map((other) => (
                <li key={other.slug}><Link href={`/${other.slug}`} prefetch={false} className="text-slate-400 hover:text-white">{other.name}</Link></li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Mobile action bar. The layout leaves room for it below the footer. */}
      <div data-sticky-bar className="fixed inset-x-0 bottom-0 z-50 grid auto-cols-[minmax(0,auto)] grid-flow-col justify-stretch gap-2 border-t border-white/10 bg-ink-950/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
        {phone && (
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={buttonClasses({ variant: "secondary" }, "!h-12 !gap-1.5 !px-3 !text-[0.8125rem] whitespace-nowrap")}>
            <Phone className="size-4" aria-hidden /> Call Now
          </a>
        )}
        {chat && (
          <a href={chat} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: "secondary" }, "!h-12 !gap-1.5 !px-3 !text-[0.8125rem] whitespace-nowrap")}>
            <WhatsAppLogo className="size-4 text-[#25D366]" /> WhatsApp
          </a>
        )}
        <a href="#enquire" data-track="book_audit_click" className={buttonClasses({}, "!h-12 !gap-1.5 !px-3 !text-[0.8125rem] whitespace-nowrap")}>Free Audit</a>
      </div>
    </>
  );
}
