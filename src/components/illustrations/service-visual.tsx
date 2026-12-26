import type { ServiceIconName } from "@/content/types";

const GREEN = "#8b5cf6";
const TEAL = "#f97316";
const panel = { fill: "var(--color-ink-900)", stroke: "rgba(11,31,25,0.10)" };
const bar = (x: number, y: number, width: number, opacity = 0.14) => (
  <rect key={`${x}-${y}`} x={x} y={y} width={width} height="7" rx="3.5" fill="#94a3b8" opacity={opacity * 2} />
);

/** Small abstract interface drawings, one per service. Decorative: no data, no brands. */
function Drawing({ kind }: { kind: ServiceIconName }) {
  switch (kind) {
    case "target":
      return (
        <>
          <circle cx="130" cy="150" r="84" fill="none" stroke="rgba(11,31,25,0.08)" />
          <circle cx="130" cy="150" r="56" fill="none" stroke="rgba(11,31,25,0.12)" />
          <circle cx="130" cy="150" r="28" fill={GREEN} opacity="0.18" />
          <circle className="live-beat" cx="130" cy="150" r="9" fill={GREEN} />
          <path d="M130 150 C200 150 205 80 262 80" fill="none" stroke={TEAL} strokeWidth="2" strokeDasharray="4 5" className="live-flow" />
          <rect x="262" y="52" width="180" height="60" rx="14" {...panel} />
          {bar(280, 70, 90)}
          {bar(280, 88, 130, 0.08)}
          <rect x="262" y="130" width="180" height="120" rx="14" {...panel} />
          {[34, 52, 46, 68, 86].map((h, i) => (
            <rect className="live-bar" style={{ animationDelay: `${i * -0.45}s` }} key={h} x={284 + i * 30} y={232 - h} width="16" height={h} rx="4" fill={GREEN} opacity={0.35 + i * 0.16} />
          ))}
        </>
      );
    case "search":
      return (
        <>
          <rect x="50" y="40" width="380" height="44" rx="22" {...panel} />
          <circle cx="78" cy="61" r="7" fill="none" stroke={GREEN} strokeWidth="2" />
          <path d="m83 66 6 6" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
          {bar(104, 58, 150)}
          {[0, 1, 2].map((i) => (
            <g key={i} className="live-beat" style={{ animationDelay: `${i * -0.7}s`, animationDuration: "3s" }}>
              <rect x="50" y={102 + i * 58} width="380" height="48" rx="12" {...panel} stroke={i === 0 ? GREEN : panel.stroke} />
              <text x="70" y={131 + i * 58} fill={i === 0 ? GREEN : "#64748b"} fontSize="13" fontWeight="600">{i + 1}</text>
              {bar(96, 115 + i * 58, 180 - i * 24, i === 0 ? 0.25 : 0.12)}
              {bar(96, 131 + i * 58, 290 - i * 40, 0.07)}
            </g>
          ))}
        </>
      );
    case "share":
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${48 + i * 132} ${i === 1 ? 44 : 66})`}>
              <g className="live-bob" style={{ animationDelay: `${i * -2.3}s` }}>
              <rect width="120" height="190" rx="16" {...panel} />
              <circle cx="22" cy="22" r="8" fill={i === 1 ? TEAL : GREEN} opacity="0.7" />
              {bar(38, 19, 54)}
              <rect x="12" y="42" width="96" height="96" rx="10" fill={i === 1 ? TEAL : GREEN} opacity={i === 1 ? 0.3 : 0.16} />
              <path d={["M28 122 52 92l18 20 12-12 14 22Z", "M60 66a24 24 0 1 1 0 48 24 24 0 0 1 0-48Z", "M30 70h60v14H30zM30 96h40v14H30z"][i]} fill="var(--color-white)" opacity="0.18" />
              {bar(14, 152, 92)}
              {bar(14, 168, 60, 0.08)}
              </g>
            </g>
          ))}
        </>
      );
    case "code":
      return (
        <>
          <rect x="40" y="42" width="320" height="216" rx="16" {...panel} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={60 + i * 14} cy="62" r="4" fill="#475569" />
          ))}
          <path d="M40 80h320" stroke="rgba(11,31,25,0.08)" />
          {bar(64, 106, 150, 0.3)}
          {bar(64, 124, 118, 0.3)}
          {bar(64, 148, 170, 0.08)}
          <rect className="live-beat" x="64" y="172" width="86" height="28" rx="14" fill={GREEN} />
          <rect x="246" y="104" width="90" height="96" rx="12" fill={TEAL} opacity="0.25" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={64 + i * 94} y="220" width="82" height="24" rx="6" fill="#94a3b8" opacity="0.1" />
          ))}
          <rect x="332" y="96" width="112" height="188" rx="20" fill="var(--color-ink-900)" stroke="rgba(11,31,25,0.18)" />
          {bar(348, 124, 72, 0.3)}
          {bar(348, 140, 54, 0.3)}
          <rect className="live-bar" x="348" y="162" width="80" height="62" rx="8" fill={TEAL} opacity="0.25" />
          <rect x="348" y="240" width="80" height="24" rx="12" fill={GREEN} />
        </>
      );
    case "workflow":
      return (
        <>
          <path d="M140 150h60M280 150h24c14 0 14-72 30-72M280 150h54M280 150h24c14 0 14 72 30 72" fill="none" stroke={GREEN} strokeWidth="1.5" strokeDasharray="4 5" opacity="0.8" className="live-flow" />
          {[
            [40, 126, "New lead"],
            [200, 126, "Qualify"],
            [334, 54, "WhatsApp"],
            [334, 126, "CRM"],
            [334, 198, "Follow-up"],
          ].map(([x, y, label], i) => (
            <g key={label as string}>
              <rect x={x as number} y={y as number} width={i < 2 ? 100 : 108} height="48" rx="14" {...panel} stroke={i === 1 ? TEAL : panel.stroke} />
              <circle className="live-beat" style={{ animationDelay: `${i * -0.4}s` }} cx={(x as number) + 18} cy={(y as number) + 24} r="4" fill={i === 1 ? TEAL : GREEN} />
              <text x={(x as number) + 30} y={(y as number) + 28} fill="var(--color-slate-200)" fontSize="12">{label as string}</text>
            </g>
          ))}
        </>
      );
  }
}

export function ServiceVisual({ kind, className = "" }: { kind: ServiceIconName; className?: string }) {
  return (
    <div aria-hidden className={`overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 bg-grid ${className}`}>
      <svg viewBox="0 0 480 300" className="h-auto w-full">
        <Drawing kind={kind} />
      </svg>
    </div>
  );
}
