import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import { type Strategy, STRATEGIES } from "@/content/work";
import { formatInr } from "@/lib/format";
import { DemoTag } from "./demo-tag";

function Bar({ label, value, text, max }: { label: string; value: number; text: string; max: number }) {
  return (
    <li>
      <p className="flex justify-between gap-3 text-sm"><span>{label}</span><span className="font-semibold text-white tabular-nums">{text}</span></p>
      <div aria-hidden className="mt-1 h-2 rounded-full bg-ink-800"><div className="h-2 rounded-full bg-brand-600" style={{ width: `${max ? (value / max) * 100 : 0}%` }} /></div>
    </li>
  );
}

const show = (value: number, unit: string) => (unit === "₹" ? formatInr(value) : `${value}${unit}`);

const Fact = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h4 className="text-sm font-semibold">{title}</h4>
    <div className="mt-1 text-sm leading-6 text-slate-400">{children}</div>
  </div>
);
const bullets = (items: string[]) => <ul className="list-disc pl-5">{items.map((item) => <li key={item}>{item}</li>)}</ul>;

function StrategyCard({ item }: { item: Strategy }) {
  return (
    <article id={item.slug} className={`scroll-mt-24 p-6 sm:p-8 ${cardClasses}`}>
      <p className="flex flex-wrap items-center gap-2 text-xs text-slate-400">{item.isDemo && <DemoTag>Demonstration strategy</DemoTag>}{item.industry}</p>
      <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
      <p className="mt-2 max-w-2xl leading-7 text-slate-400">{item.overview}</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Fact title="Challenges">{bullets(item.challenges)}</Fact>
        <Fact title="Marketing strategy">{bullets(item.plan)}</Fact>
        <Fact title="Where to start measuring"><p>{item.startingPoint}</p></Fact>
        <Fact title={item.isDemo ? "What we would track" : "Measured"}>{bullets(item.measures)}</Fact>
        <Fact title={item.isDemo ? "Suggested ad budget and test period" : "Ad budget and duration"}><p>{item.budget} · {item.duration}</p></Fact>
        <Fact title={item.isDemo ? "Planned budget split" : "Budget split"}>
          <ul className="mt-2 space-y-2">{item.split.map((s) => <Bar key={s.label} label={s.label} value={s.share} text={`${s.share}%`} max={100} />)}</ul>
        </Fact>
      </div>
      {!item.isDemo && item.results && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold">Before and after</h4>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {item.results.map((r) => (
              <div key={r.label}>
                <p className="mb-2 text-sm text-slate-400">{r.label}</p>
                <ul className="space-y-2">
                  <Bar label="Before" value={r.before} text={show(r.before, r.unit)} max={Math.max(r.before, r.after)} />
                  <Bar label="After" value={r.after} text={show(r.after, r.unit)} max={Math.max(r.before, r.after)} />
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
      <ButtonLink href="/contact?intent=consultation" className="mt-6">Book a Free Audit <ArrowRight className="size-4" aria-hidden /></ButtonLink>
    </article>
  );
}

export function StrategyList() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold sm:text-3xl">Campaign strategies by industry</h2>
      <p className="max-w-2xl text-slate-400">How we would plan each one. Strategies marked as demonstrations are not completed client work, and they carry no results.</p>
      {STRATEGIES.map((item) => <StrategyCard key={item.slug} item={item} />)}
    </div>
  );
}
