import { Container } from "@/components/ui/section";
import { SITE } from "@/content/site";

// Only facts we can show. Add client numbers, ratings and certifications here when there is proof of them.
const FACTS = [
  { value: SITE.founded, label: "Working since" },
  { value: "₹9,999", label: "Monthly plans from" },
  { value: "Free", label: "First audit" },
];

export function ProofStrip() {
  return (
    <Container className="py-6">
      <dl className="grid grid-cols-3 divide-x divide-line text-center">
        {FACTS.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse px-2">
            <dt className="text-xs text-slate-400">{fact.label}</dt>
            <dd className="text-xl font-semibold text-brand-300 sm:text-2xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
