import { cardClasses } from "@/components/ui/card";

const ROWS = [
  ["Google Search", "₹18,000", "45", "₹400"],
  ["Meta lead ads", "₹12,000", "40", "₹300"],
  ["Remarketing", "₹5,000", "10", "₹500"],
];

/** An example of the monthly report a client receives. The figures are made up and labelled as such. */
export function SampleReport() {
  return (
    <figure className={`${cardClasses} p-5 sm:p-6`}>
      <p className="inline-block rounded-full bg-lime-300/20 px-3 py-1 text-xs font-semibold text-brand-300">Sample report, not client results</p>
      <h2 className="mt-4 text-lg font-semibold">What you get every month</h2>
      <table className="mt-4 w-full text-left text-sm">
        <thead className="text-xs text-slate-400">
          <tr>{["Channel", "Spend", "Leads", "Per lead"].map((h) => <th key={h} scope="col" className="py-2 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-slate-200">
          {ROWS.map((row) => (
            <tr key={row[0]}>{row.map((cell, i) => <td key={i} className="py-3">{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-4 text-sm leading-6 text-slate-400">Plus what we changed, and what we will do next.</figcaption>
    </figure>
  );
}
