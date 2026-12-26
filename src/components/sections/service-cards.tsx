import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cardClasses, cardHover } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/content/types";

export function ServiceCards({ services }: { services: Service[] }) {
  return (
    // Six columns so five cards sit as 3 + 2 with no empty slot.
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {services.map((service, i) => (
        <li key={service.slug} className={`${services.length === 5 && i > 2 ? "lg:col-span-3" : "lg:col-span-2"} ${services.length === 5 && i === 4 ? "md:col-span-2" : ""}`}>
          <Reveal delay={(i % 3) * 0.07} className="h-full">
            <article className={`group relative flex h-full flex-col p-5 lg:p-6 ${cardClasses} ${cardHover}`}>
              <div className="flex items-center gap-3">
                <IconTile name={service.icon} />
                <h3 className="text-lg font-semibold">{service.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">{service.summary}</p>
              <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
                {service.features.map((feature) => (
                  <li key={feature.title} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-400">
                    {feature.title}
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-brand-300 after:absolute after:inset-0 after:rounded-3xl">
                Learn More <span className="sr-only">about {service.title}</span>
                <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
