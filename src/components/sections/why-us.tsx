import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { WHY_US } from "@/content/site";

export function WhyUs() {
  return (
    <Section className="theme-deep">
      <SectionHeading eyebrow="Why choose us" title="Marketing you can see the working of." description="Good marketing is measurable, honest about what is not working, and connected to how you actually sell." />
      <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
        {WHY_US.map((item) => (
          <li key={item.title} className="border-t border-line pt-4">
            <h3 className="flex items-center gap-2.5 text-base font-semibold">
              <span className="text-brand-300"><Icon name={item.icon} /></span>
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
