"use client";

import { animate, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from "react";
import { useMotionState } from "@/lib/motion";

// Entirely illustrative numbers. Nothing here describes a real client or campaign.
const RANGES = {
  "30d": {
    label: "30 days",
    leads: 486,
    leadsChange: "+18%",
    conversion: 4.8,
    conversionChange: "+0.6 pts",
    unit: "Week",
    traffic: [2100, 2380, 2250, 2790, 3010, 2940, 3420, 3380, 3760, 4090],
    points: ["1", "4", "7", "10", "13", "16", "19", "22", "26", "30"].map((d) => `Day ${d}`),
    campaigns: [
      { name: "Search · High intent", leads: 214, cpl: "₹310" },
      { name: "Meta · Lead forms", leads: 178, cpl: "₹265" },
      { name: "Retargeting", leads: 94, cpl: "₹190" },
    ],
  },
  "90d": {
    label: "90 days",
    leads: 1248,
    leadsChange: "+42%",
    conversion: 4.3,
    conversionChange: "+1.1 pts",
    unit: "Period",
    traffic: [4200, 4900, 5600, 5350, 6400, 7100, 7900, 8600, 9100, 10400],
    points: ["9", "18", "27", "36", "45", "54", "63", "72", "81", "90"].map((d) => `Day ${d}`),
    campaigns: [
      { name: "Search · High intent", leads: 561, cpl: "₹335" },
      { name: "Meta · Lead forms", leads: 452, cpl: "₹288" },
      { name: "Retargeting", leads: 235, cpl: "₹205" },
    ],
  },
} as const;

type RangeKey = keyof typeof RANGES;

const WIDTH = 400;
const HEIGHT = 120;

const formatNumber = (n: number, decimals: number, suffix: string) =>
  `${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value * 0.4);
  const motionState = useMotionState();

  useEffect(() => {
    const node = ref.current;
    if (!node || motionState === "unknown") return;
    const show = (n: number) => {
      shown.current = n;
      node.textContent = formatNumber(n, decimals, suffix);
    };
    if (motionState !== "on") return show(value);
    const controls = animate(shown.current, value, { duration: 0.9, ease: "easeOut", onUpdate: show });
    return () => controls.stop();
  }, [value, decimals, suffix, motionState]);

  return <span ref={ref}>{formatNumber(value, decimals, suffix)}</span>;
}

function TrafficChart({ values, points, range }: { values: readonly number[]; points: readonly string[]; range: string }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.ceil((Math.max(...values) * 1.08) / 2000) * 2000;
  const x = (i: number) => (i / (values.length - 1)) * WIDTH;
  const y = (v: number) => HEIGHT - (v / max) * HEIGHT;
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    setActive(Math.round(ratio * (values.length - 1)));
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    setActive((i) => Math.min(values.length - 1, Math.max(0, (i ?? (step > 0 ? -1 : values.length)) + step)));
  };

  return (
    <div className="mt-3">
      <div className="flex gap-2">
        <div className="flex h-30 flex-col justify-between text-right text-[0.65rem] text-slate-500" aria-hidden>
          <span className="-translate-y-1.5">{max / 1000}k</span>
          <span>{max / 2000}k</span>
          <span className="translate-y-1.5">0</span>
        </div>
        <div
          className="relative h-30 flex-1 touch-pan-y"
          role="group"
          aria-label="Website traffic chart. Use left and right arrow keys to read values."
          tabIndex={0}
          onPointerMove={onPointer}
          onPointerDown={onPointer}
          onPointerLeave={() => setActive(null)}
          onKeyDown={onKey}
          onBlur={() => setActive(null)}
        >
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="size-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="traffic-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#34d399" stopOpacity="0.28" />
                <stop offset="1" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, HEIGHT / 2, HEIGHT].map((gy) => (
              <line key={gy} x1="0" x2={WIDTH} y1={gy} y2={gy} stroke="rgb(148 163 184 / 0.14)" vectorEffect="non-scaling-stroke" />
            ))}
            <motion.path
              key={`fill-${range}`}
              fill="url(#traffic-fill)"
              initial={{ opacity: 0, d: `${line} L${WIDTH},${HEIGHT} L0,${HEIGHT} Z` }}
              animate={{ opacity: 1, d: `${line} L${WIDTH},${HEIGHT} L0,${HEIGHT} Z` }}
              transition={{ d: { duration: 1 }, opacity: { duration: 0.8, delay: 0.5 } }}
            />
            <motion.path
              key={range}
              fill="none"
              stroke="#34d399"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ clipPath: "inset(-10% 100% -10% 0)", d: line }}
              animate={{ clipPath: "inset(-10% -2% -10% 0)", d: line }}
              transition={{ d: { duration: 1 }, clipPath: { duration: 1.3, ease: "easeInOut" } }}
            />
          </svg>
          {active !== null && (
            <>
              <span className="pointer-events-none absolute inset-y-0 w-px bg-white/25" style={{ left: `${(active / (values.length - 1)) * 100}%` }} />
              <span
                className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400 ring-2 ring-ink-900"
                style={{ left: `${(active / (values.length - 1)) * 100}%`, top: `${(y(values[active]!) / HEIGHT) * 100}%` }}
              />
              <span
                role="status"
                className="pointer-events-none absolute -top-2 z-10 rounded-lg border border-white/12 bg-ink-800 px-2.5 py-1.5 text-xs whitespace-nowrap shadow-xl"
                style={{
                  left: `${(active / (values.length - 1)) * 100}%`,
                  transform: `translate(-${(active / (values.length - 1)) * 100}%, -100%)`,
                }}
              >
                <strong className="font-semibold text-white">{values[active]!.toLocaleString("en-US")}</strong>
                <span className="text-slate-400"> visits · {points[active]}</span>
              </span>
            </>
          )}
        </div>
      </div>
      <div className="mt-2 flex justify-between pl-7 text-[0.65rem] text-slate-500" aria-hidden>
        <span>{points[0]}</span>
        <span>{points[Math.floor(points.length / 2)]}</span>
        <span>{points.at(-1)}</span>
      </div>
      <table className="sr-only">
        <caption>Website traffic (demo data)</caption>
        <thead><tr><th>Point</th><th>Visits</th></tr></thead>
        <tbody>
          {values.map((v, i) => (
            <tr key={points[i]}><td>{points[i]}</td><td>{v}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Stat({ label, change, children }: { label: string; change: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white sm:text-3xl">{children}</p>
      <p className="mt-1 flex items-center gap-1 text-xs text-emerald-300">
        <ArrowUpRight className="size-3.5" aria-hidden />
        {change}
        <span className="text-slate-500 max-sm:hidden">vs previous</span>
      </p>
    </div>
  );
}

const EVENTS = [
  "New lead from a search ad",
  "WhatsApp enquiry answered",
  "Lead form completed on Meta",
  "Returning visitor booked a call",
  "Follow-up message delivered",
];

/** Advances every few seconds while the card is on screen and motion is allowed. */
function useTicker(target: RefObject<HTMLElement | null>): number {
  const [tick, setTick] = useState(0);
  const moving = useMotionState() === "on";

  useEffect(() => {
    const node = target.current;
    if (!node || !moving) return;
    let visible = false;
    const seen = new IntersectionObserver(([entry]) => (visible = Boolean(entry?.isIntersecting)));
    seen.observe(node);
    const timer = window.setInterval(() => {
      if (visible && !document.hidden) setTick((n) => n + 1);
    }, 2500);
    return () => {
      window.clearInterval(timer);
      seen.disconnect();
    };
  }, [target, moving]);

  return tick;
}

export function DemoDashboard() {
  const ref = useRef<HTMLElement>(null);
  const [range, setRange] = useState<RangeKey>("30d");
  const tick = useTicker(ref);
  const base = RANGES[range];

  // A simulation: small, bounded movement around the sample figures. All zero at tick 0.
  const wave = (phase: number) => Math.sin(tick * 0.9 + phase) - Math.sin(phase);
  const traffic = base.traffic.map((v, i) => Math.round(v * (1 + 0.035 * wave(i * 1.3))));
  const extra = tick % 40; // loops, so a tab left open never shows absurd totals
  const campaigns = base.campaigns.map((c, i) => ({ ...c, leads: c.leads + Math.floor((extra + 2 - i) / 3) }));
  const leads = base.leads + extra;
  const conversion = base.conversion + 0.12 * wave(2);
  const top = Math.max(...campaigns.map((c) => c.leads)) * 1.06;

  return (
    <figure ref={ref} className="relative rounded-[1.75rem] border border-white/10 bg-ink-900/90 p-4 shadow-[0_40px_120px_-40px_rgb(16_185_129/0.45)] backdrop-blur sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-medium">Growth overview</h2>
          <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-amber-200 uppercase">
            Demo data
          </span>
        </div>
        <div role="group" aria-label="Date range" className="flex rounded-full border border-white/10 p-0.5">
          {(Object.keys(RANGES) as RangeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={range === key}
              onClick={() => setRange(key)}
              className={`rounded-full px-3 py-1 text-xs transition ${range === key ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}
            >
              {RANGES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2.5 overflow-hidden rounded-xl border border-brand-400/20 bg-brand-500/[0.07] px-3 py-2 text-xs">
        <span className="live-beat size-2 shrink-0 rounded-full bg-brand-400" aria-hidden />
        <span className="shrink-0 font-medium text-brand-300">Simulation</span>
        <span key={tick} className="animate-rise truncate text-slate-300">{EVENTS[tick % EVENTS.length]}</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Leads generated" change={base.leadsChange}>
          <CountUp value={leads} />
        </Stat>
        <Stat label="Conversion rate" change={base.conversionChange}>
          <CountUp value={conversion} decimals={1} suffix="%" />
        </Stat>
      </div>

      <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
        <p className="text-xs text-slate-400">Website traffic</p>
        <TrafficChart values={traffic} points={base.points} range={range} />
      </div>

      <div className="mt-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
        <div className="flex justify-between text-xs text-slate-400">
          <p>Campaign performance</p>
          <p>Leads · cost per lead</p>
        </div>
        <ul className="mt-3 space-y-3">
          {campaigns.map((campaign, i) => (
            <li key={campaign.name}>
              <div className="flex justify-between gap-3 text-xs">
                <span className="truncate text-slate-300">{campaign.name}</span>
                <span className="shrink-0 tabular-nums">
                  <strong className="font-semibold text-white">{campaign.leads}</strong>
                  <span className="text-slate-500"> · {campaign.cpl}</span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full bg-brand-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${(campaign.leads / top) * 100}%` }}
                  transition={{ duration: 0.9, delay: tick ? 0 : 0.25 + i * 0.1, ease: "easeOut" }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-[0.7rem] text-slate-500">
        Simulated sample figures, not results from a client account.
      </figcaption>
    </figure>
  );
}
