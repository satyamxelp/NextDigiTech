export function DemoTag({ children = "Demonstration, not client work" }: { children?: string }) {
  return <span className="inline-block rounded-full border border-dashed border-brand-400/60 px-2.5 py-1 text-xs font-medium text-brand-300">{children}</span>;
}
