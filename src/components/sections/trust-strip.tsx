import { FacebookLogo, GoogleLogo } from "@/components/ui/brand-logos";
import { Icon } from "@/components/ui/icon";
import { PauseMotion } from "@/components/site/pause-motion";
import { Container } from "@/components/ui/section";
import { CAPABILITIES } from "@/content/site";

// Each half holds the list twice, so one half is always wider than the frame and the loop has no gap.
const ITEMS = [...CAPABILITIES, ...CAPABILITIES];

function Row({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {ITEMS.map((item, i) => (
        <li key={`${item.label}-${i}`} aria-hidden={i >= CAPABILITIES.length || undefined} className={`flex shrink-0 items-center gap-2.5 text-sm font-medium text-slate-300 ${i >= CAPABILITIES.length ? "motion-reduce:hidden" : ""}`}>
          {item.icon === "google" ? (
            <GoogleLogo />
          ) : item.icon === "meta" ? (
            <FacebookLogo />
          ) : (
            <Icon name={item.icon} className="size-4.5 text-brand-400" />
          )}
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export function TrustStrip() {
  return (
    <div className="border-y border-white/[0.07] bg-ink-900/50">
      <Container className="py-8">
        <h2 className="text-center text-xs font-medium tracking-[0.18em] text-slate-500 uppercase">
          Platforms and disciplines we work with
        </h2>
        <div className="mt-5 flex items-center gap-3">
        <div className="live-marquee-frame min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] motion-reduce:[mask-image:none]">
          <div className="live-marquee flex w-max">
            <Row />
            <Row copy />
          </div>
        </div>
        <PauseMotion />
        </div>
        <p className="mt-4 text-center text-[0.7rem] text-slate-500">
          Google and Facebook logos are trademarks of their owners. No partnership or endorsement is implied.
        </p>
      </Container>
    </div>
  );
}
