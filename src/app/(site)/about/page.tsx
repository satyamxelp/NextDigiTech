import { GrowthSystem } from "@/components/illustrations/growth-system";
import { FinalCta } from "@/components/sections/final-cta";
import { Process } from "@/components/sections/process";
import { WhyUs } from "@/components/sections/why-us";
import { Card } from "@/components/ui/card";
import { Eyebrow, PageHero, Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About Next Digitech: Digital Marketing Agency in India",
  "Meet Next Digitech, a digital marketing agency in India. We bring ads, SEO, websites and automation together to help you win more leads. Book a free call.",
  "/about",
);

const PRINCIPLES = [
  { title: "Honest numbers", text: "We report what happened, including what did not work. No vanity metrics dressed up as progress." },
  { title: "Ownership stays with you", text: "Ad accounts, analytics, website and data belong to your business." },
  { title: "Technology where it helps", text: "Automation removes delay and repetition. It does not replace a real conversation with your customer." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="About Next Digitech" description="We are a digital marketing and technology agency for ambitious businesses in India, the USA, the UK, Australia and beyond." />
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>What we believe</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">Marketing and technology work better as one system</h2>
            <p className="mt-5 leading-7 text-slate-400">
              Many businesses buy ads from one vendor, a website from another and never connect either to their sales
              follow-up. Leads get lost in the gaps.
            </p>
            <p className="mt-4 leading-7 text-slate-400">
              We bring campaigns, search, social, websites and automation together, so every step from first click to
              signed customer can be measured and improved.
            </p>
          </div>
          <GrowthSystem />
        </div>
      </Section>
      <Section className="!pt-0">
        <ul className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <li key={item.title}>
              <Card className="h-full">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <WhyUs />
      <Process />
      <FinalCta />
    </>
  );
}
