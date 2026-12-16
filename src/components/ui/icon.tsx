import {
  BarChart3,
  Building2,
  Code2,
  Cpu,
  FileBarChart,
  HeartPulse,
  Megaphone,
  Search,
  Share2,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  TrendingUp,
  UtensilsCrossed,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICONS = {
  target: Target,
  search: Search,
  share: Share2,
  code: Code2,
  workflow: Workflow,
  google: Target,
  meta: Megaphone,
  seo: Search,
  web: Code2,
  automation: Workflow,
  data: BarChart3,
  report: FileBarChart,
  roi: TrendingUp,
  custom: SlidersHorizontal,
  tech: Wrench,
  building: Building2,
  health: HeartPulse,
  food: UtensilsCrossed,
  shop: ShoppingBag,
  cpu: Cpu,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const Component = ICONS[name as IconName] ?? Target;
  return <Component aria-hidden className={className} strokeWidth={1.6} />;
}

export function IconTile({ name }: { name: string }) {
  return (
    <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-brand-400/25 bg-brand-500/10 text-brand-300">
      <Icon name={name} />
    </span>
  );
}
