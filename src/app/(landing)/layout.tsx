import { Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Analytics, CookieSettingsButton } from "@/components/site/analytics";
import { Logo } from "@/components/site/logo";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { SITE } from "@/content/site";
import { getContactDetails } from "@/lib/contact-info";

export const revalidate = 300;

/** A header and footer with few ways out, so ad visitors stay on the offer. */
export default async function LandingLayout({ children }: { children: ReactNode }) {
  const { phone, email } = await getContactDetails();
  return (
    <div className="relative isolate">
      <div aria-hidden className="bg-aurora absolute inset-x-0 top-0 -z-10 h-[56rem]" />
      <a href="#main" className="sr-only z-[70] rounded-full bg-white px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <header className="border-b border-white/[0.08]">
        <Container className="flex h-16 items-center justify-between gap-3">
          <Logo />
          {phone && (
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={buttonClasses({ size: "sm", variant: "secondary" }, "max-md:hidden")}>
              <Phone className="size-4" aria-hidden /> {phone}
            </a>
          )}
        </Container>
      </header>
      <main id="main">{children}</main>
      <footer className="border-t border-white/[0.07] pb-[calc(2rem+var(--sticky-bar,0px))] pt-8 text-xs text-slate-400">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>© {new Date().getFullYear()} {SITE.name}. {SITE.type}.</p>
            <p className="mt-1">
              {phone && <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">{phone}</a>}
              {phone && email && " · "}
              {email && <a href={`mailto:${email}`} className="hover:text-white">{email}</a>}
            </p>
          </div>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <CookieSettingsButton />
          </div>
        </Container>
      </footer>
      <Analytics />
    </div>
  );
}
