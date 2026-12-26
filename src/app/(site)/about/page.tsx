import { ArrowRight, MapPin, Phone, Plus } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/brand-logos";
import Link from "next/link";
import { GrowthSystem } from "@/components/illustrations/growth-system";
import { FinalCta } from "@/components/sections/final-cta";
import { Process } from "@/components/sections/process";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow, PageHero, Section, SectionHeading } from "@/components/ui/section";
import { SITE } from "@/content/site";
import { getContactDetails } from "@/lib/contact-info";
import { whatsappLink } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";

export const metadata = pageMetadata(
  "About Next Digitech | Digital Marketing Agency in Delhi",
  "Next Digitech is a digital marketing and technology agency in Delhi, founded in 2024. Google Ads, Meta Ads, SEO, websites and automation.",
  "/about",
);

const WHAT_WE_DO = [
  { title: "Attract", text: "Google Ads, Meta Ads, SEO and social media bring the right people to you." },
  { title: "Convert", text: "Fast websites and landing pages turn visitors into enquiries." },
  { title: "Follow up", text: "WhatsApp and CRM automation help you reply to every lead quickly." },
  { title: "Improve", text: "Monthly reports show what worked, what it cost and what comes next." },
];

const WHY_CHOOSE_US = [
  { title: "Honest reporting", text: "We report what happened, including what did not work." },
  { title: "You own everything", text: "Your ad accounts, analytics, website and data belong to your business." },
  { title: "Built for your business", text: "Your plan depends on how you sell, who you serve and your budget." },
];

const FAQS = [
  { q: "What is Next Digitech?", a: `Next Digitech is a digital marketing and technology agency based in ${SITE.city}, India, founded in ${SITE.founded}.` },
  { q: "Where are you based?", a: `We are based in ${SITE.city}, India, and work with clients online.` },
  { q: "What services do you offer?", a: "Google Ads, Meta Ads, SEO, social media marketing, websites, landing pages, WhatsApp and CRM automation, and reporting." },
  { q: "Who do you work with?", a: "Small and growing businesses in India, the USA, the UK and Australia." },
];

export default async function AboutPage() {
  const { phone, whatsapp, email } = await getContactDetails();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        url: `${siteUrl}/about`,
        name: "About Next Digitech",
        about: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: SITE.name,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon.png`,
        foundingDate: SITE.founded,
        address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "IN" },
        ...(phone && { telephone: phone }),
        ...(email && { email }),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow="About us"
        title="About Next Digitech"
        description={`We are a digital marketing and technology agency in ${SITE.city}, India. We help businesses get more leads and customers online.`}
      >
        <ButtonLink href="/contact?intent=consultation" size="lg">
          Book a Free Audit <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
      </PageHero>
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">Marketing and technology, run together</h2>
            <p className="mt-5 leading-7 text-slate-400">
              Next Digitech started in {SITE.city} in {SITE.founded}. Many businesses buy ads from one vendor and a
              website from another, and leads get lost in the gaps. We bring both together, so every step from first
              click to customer can be measured and improved.
            </p>
            <p className="mt-4 leading-7 text-slate-400">
              See our <Link href="/services" className="text-brand-300 underline underline-offset-4">services</Link>,{" "}
              <Link href="/pricing" className="text-brand-300 underline underline-offset-4">pricing</Link> or go back to the{" "}
              <Link href="/" className="text-brand-300 underline underline-offset-4">home page</Link>.
            </p>
          </div>
          <GrowthSystem />
        </div>
      </Section>
      {[
        { heading: "What we do", items: WHAT_WE_DO, columns: "sm:grid-cols-2 lg:grid-cols-4" },
        { heading: "Why choose us", items: WHY_CHOOSE_US, columns: "md:grid-cols-3" },
      ].map((group) => (
        <Section key={group.heading} className="border-t border-white/[0.07]">
          <SectionHeading title={group.heading} />
          <ul className={`grid gap-4 ${group.columns}`}>
            {group.items.map((item) => (
              <li key={item.title}>
                <Card className="h-full">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Process />
      <Section className="border-t border-white/[0.07]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold">Questions about us</h2>
            <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium text-white [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <Plus className="size-5 shrink-0 text-slate-500 transition group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="pb-5 text-sm leading-7 text-slate-400">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
          <Card className="self-start">
            <h2 className="text-2xl font-semibold">Contact us</h2>
            <ul className="mt-5 space-y-4 text-slate-300">
              <li className="flex items-center gap-3"><MapPin className="size-5 text-brand-400" aria-hidden /> {SITE.city}, India</li>
              {phone && (
                <li className="flex items-center gap-3">
                  <Phone className="size-5 text-brand-400" aria-hidden />
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">{phone}</a>
                </li>
              )}
              {whatsapp && (
                <li className="flex items-center gap-3">
                  <WhatsAppLogo className="size-5 text-[#25D366]" />
                  <a href={whatsappLink(whatsapp, "Hi Next Digitech, I'd like to know more about you.")} target="_blank" rel="noopener noreferrer" className="hover:text-white">Chat on WhatsApp</a>
                </li>
              )}
              {email && <li><a href={`mailto:${email}`} className="hover:text-white">{email}</a></li>}
            </ul>
            <ButtonLink href="/contact" variant="secondary" className="mt-6">Send an enquiry</ButtonLink>
          </Card>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
