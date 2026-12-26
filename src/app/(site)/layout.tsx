import type { ReactNode } from "react";
import { Analytics } from "@/components/site/analytics";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LiveEffects } from "@/components/site/live-effects";
import { WhatsAppChat } from "@/components/site/whatsapp-chat";
import { MotionProvider } from "@/components/ui/motion-provider";
import { NAV_LINKS } from "@/content/site";
import { getCaseStudies, getServices, getSettings } from "@/lib/content";

// Admin edits refresh pages immediately; this is the safety net for anything edited directly in the database.
export const revalidate = 300;

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [services, settings, studies] = await Promise.all([getServices(), getSettings(), getCaseStudies()]);
  // The Case Studies link appears once there is a real one to show.
  const links = NAV_LINKS.filter((link) => link.href !== "/case-studies" || studies.length > 0);
  // The header carries the few pages that lead to an enquiry; the footer keeps them all.
  const headerLinks = [
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    ...(studies.length > 0 ? [{ href: "/case-studies", label: "Results" }] : []),
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];
  return (
    <MotionProvider>
      <a href="#main" className="sr-only z-[70] rounded-full bg-white px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header links={headerLinks} />
      <main id="main">{children}</main>
      <Footer links={links} services={services} settings={settings} />
      <WhatsAppChat number={settings.whatsapp_number} />
      <LiveEffects />
      <Analytics />
    </MotionProvider>
  );
}
