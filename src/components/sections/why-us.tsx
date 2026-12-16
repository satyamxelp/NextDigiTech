import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, Section } from "@/components/ui/section";
import { WHY_US } from "@/content/site";

export function WhyUs() {
  return (
    <Section className="border-t border-white/[0.07]">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Why choose us</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-[2.5rem] sm:leading-[1.15]">Marketing you can see the working of.</h2>
          <p className="mt-4 leading-7 text-slate-400">
            Good marketing is measurable, honest about what is not working, and connected to how you actually sell.
          </p>
        </div>
        <ul className="divide-y divide-white/[0.08]">
          {WHY_US.map((item) => (
            <li key={item.title} className="py-7 first:pt-0 last:pb-0">
              <Reveal className="flex gap-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-brand-300">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
