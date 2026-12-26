/* Simple one-colour line drawings. Decorative: the text beside them says the same thing. */
const DRAWINGS: Record<string, string> = {
  "real-estate": "M8 56h80M16 56V26l20-14 20 14v30M30 56V40h12v16M56 56V30h24v26M64 38h8M64 46h8",
  healthcare: "M6 34h22l7-18 12 34 9-24 6 8h28M70 8v14M63 15h14",
  restaurants: "M48 12a22 22 0 1 0 .1 0M48 22a12 12 0 1 0 .1 0M16 10v14a5 5 0 0 0 10 0V10M21 10v46M76 56V10c-8 6-8 22 0 26",
  ecommerce: "M10 12h10l10 32h40l8-22H24M34 54a3 3 0 1 0 .1 0M66 54a3 3 0 1 0 .1 0M44 30h18",
  "saas-technology": "M14 10h68v36H14zM6 54h84M30 36l10-8 8 6 18-14M58 20h8v8",
  goals: "M32 8a24 24 0 1 0 .1 0M32 18a14 14 0 1 0 .1 0M32 29a3 3 0 1 0 .1 0M34 30l40-20M66 10h8v8",
  roadmap: "M8 52c20 0 16-20 36-20s16-20 40-20M8 52a4 4 0 1 0 .1 0M44 32a4 4 0 1 0 .1 0M84 12a4 4 0 1 0 .1 0",
  campaigns: "M12 10h66v44H12zM12 20h66M20 30h30M20 38h22M58 30l14 7-7 2-2 7z",
  tests: "M10 54h76M22 54V34h14v20M52 54V18h14v36M24 24h10M55 8l4 4 8-8",
  report: "M22 6h40l12 12v40H22zM62 6v12h12M32 46V36M44 46V28M56 46V32M30 52h36",
};

export function LineArt({ name, className = "h-14 w-24" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 96 64" className={`text-brand-400 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={DRAWINGS[name]} />
    </svg>
  );
}
