import { ArrowUpRight, BadgeCheck, Quote, Star } from "lucide-react";
import Image from "next/image";
import type { ClientTestimonial } from "@/content/testimonials";
import { formatDate } from "@/lib/format";

const initials = (name: string) =>
  name.replace(/^(Dr|Mr|Mrs|Ms)\.?\s+/i, "").split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

/** Every optional part is left out when it is empty. Samples carry a label and can never look verified. */
export function TestimonialCard({ item }: { item: ClientTestimonial }) {
  const verified = !item.isSample && item.isVerified && item.reviewUrl;
  return (
    <figure className="flex h-full flex-col rounded-[20px] border border-line bg-ink-900 p-6 shadow-[0_10px_30px_-18px_rgb(20_16_31/0.2)] transition duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <Quote className="size-7 shrink-0 text-brand-400" aria-hidden />
        {item.isSample && <span className="rounded-full border border-dashed border-brand-400/60 px-2.5 py-1 text-xs font-medium text-brand-300">Illustrative sample</span>}
        {item.companyLogo && !item.isSample && <Image src={item.companyLogo} alt={`${item.companyName} logo`} width={96} height={32} className="h-8 w-24 object-contain object-right" />}
      </div>
      {!item.isSample && item.rating ? (
        <p className="mt-3 flex gap-0.5 text-amber-200" role="img" aria-label={`Rated ${item.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`size-4 ${n <= item.rating! ? "fill-current" : "opacity-30"}`} aria-hidden />)}
        </p>
      ) : null}
      <blockquote className="mt-4 text-[0.9375rem] leading-7 text-slate-300">“{item.review}”</blockquote>
      <figcaption className="mt-auto pt-5">
        {(item.industry || item.service) && (
          <p className="mb-4 flex flex-wrap gap-2 text-xs">
            {item.industry && <span className="rounded-full bg-ink-800 px-2.5 py-1 font-medium text-brand-300">{item.industry}</span>}
            {item.service && <span className="rounded-full border border-line px-2.5 py-1 text-slate-400">{item.service}</span>}
          </p>
        )}
        <div className="flex items-center gap-3 border-t border-line pt-4">
          {item.profileImage && !item.isSample ? (
            <Image src={item.profileImage} alt={item.clientName} width={48} height={48} className="size-12 rounded-full object-cover" />
          ) : (
            <span aria-hidden className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-600 font-semibold text-[#fff]">{initials(item.clientName)}</span>
          )}
          <div className="min-w-0 text-sm">
            <h3 className="font-semibold">{item.clientName}</h3>
            <p className="text-slate-400">{[item.designation, item.companyName].filter(Boolean).join(", ")}</p>
          </div>
        </div>
        {(verified || item.reviewDate) && !item.isSample && (
          <p className="mt-3 flex flex-wrap items-center gap-x-3 text-xs text-slate-400">
            {verified && (
              <a href={item.reviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-brand-300">
                <BadgeCheck className="size-4" aria-hidden /> Verified on {item.reviewSource || "the source"} <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            )}
            {item.reviewDate && <time dateTime={item.reviewDate}>{formatDate(item.reviewDate)}</time>}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
