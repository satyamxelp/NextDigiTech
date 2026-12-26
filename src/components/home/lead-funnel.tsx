import { TriangleAlert } from "lucide-react";

const STAGES: { name: string; width: string; leak?: string }[] = [
  { name: "Impressions", width: "100%", leak: "weak targeting" },
  { name: "Clicks", width: "88%", leak: "slow landing page" },
  { name: "Leads", width: "76%", leak: "late follow-up" },
  { name: "Qualified leads", width: "64%" },
  { name: "Customers", width: "52%" },
];

/** Where buyers drop out, in order. The widths only show narrowing and are not measurements. */
export function LeadFunnel() {
  return (
    <figure className="mb-12">
      <ol aria-label="Sales funnel and common leaks" className="mx-auto max-w-2xl">
        {STAGES.map((stage) => (
          <li key={stage.name}>
            <p className="mx-auto rounded-xl bg-gradient-brand px-4 py-3 text-center font-medium text-white" style={{ width: stage.width }}>{stage.name}</p>
            {stage.leak ? (
              <p className="flex items-center justify-center gap-1.5 py-2 text-sm text-amber-200">
                <TriangleAlert className="size-4" aria-hidden /> Common leak: {stage.leak}
              </p>
            ) : (
              <div aria-hidden className="h-2" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
