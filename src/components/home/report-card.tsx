"use client";

import { motion } from "framer-motion";
import { CountUp } from "./count-up";

// An example only, and labelled as one. 18,000/45 + 12,000/40 + 5,000/10 adds up to 35,000 for 95 leads.
const CHANNELS = [
  { name: "Meta", cost: 300 },
  { name: "Google Search", cost: 400 },
  { name: "Remarketing", cost: 500 },
];

export function ReportCard() {
  return (
    <figure className="rounded-3xl border border-white/10 bg-ink-900 p-5 shadow-[0_40px_80px_-40px_rgb(124_58_237/0.45)] sm:p-7">
      <p className="inline-block rounded-full border border-white/25 px-3 py-1 text-xs font-semibold text-slate-200">Sample report, not client results</p>
      <h2 className="mt-4 text-lg font-semibold">What each lead costs</h2>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 text-slate-300 tabular-nums">
        <span><strong className="text-2xl text-brand-400"><CountUp value={35000} prefix="₹" /></strong> spend</span>
        <span aria-label="gave">→</span>
        <span><strong className="text-2xl text-brand-400"><CountUp value={95} /></strong> leads</span>
        <span aria-label="at">→</span>
      </p>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
        <strong className="text-[3rem] leading-none font-semibold tracking-tight text-brand-400 tabular-nums lg:text-[4.75rem]"><CountUp value={368} prefix="₹" /></strong>
        <span className="text-slate-300">per lead</span>
      </p>
      <ul aria-label="Cost per lead by channel" className="mt-6 space-y-3 border-t border-white/15 pt-5">
        {CHANNELS.map((channel, i) => (
          <li key={channel.name}>
            <p className="flex justify-between text-sm text-slate-200">
              <span>{channel.name}</span>
              <span className="font-semibold tabular-nums">₹{channel.cost} per lead</span>
            </p>
            <div aria-hidden className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                data-reveal
                className="h-full origin-left rounded-full bg-gradient-brand"
                style={{ width: `${(channel.cost / 500) * 100}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 * i }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
