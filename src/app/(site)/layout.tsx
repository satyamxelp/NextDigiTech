import type { ReactNode } from "react";
import { Analytics } from "@/components/site/analytics";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LiveEffects } from "@/components/site/live-effects";
import { WhatsAppChat } from "@/components/site/whatsapp-chat";
import { MotionProvider } from "@/components/ui/motion-provider";
import { getServices, getSettings } from "@/lib/content";

// Admin edits refresh pages immediately; this is the safety net for anything edited directly in the database.
export const revalidate = 300;

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  return (
    <MotionProvider>
      <a href="#main" className="sr-only z-[70] rounded-full bg-white px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer services={services} settings={settings} />
      <WhatsAppChat number={settings.whatsapp_number} />
      <LiveEffects />
      <Analytics />
    </MotionProvider>
  );
}
