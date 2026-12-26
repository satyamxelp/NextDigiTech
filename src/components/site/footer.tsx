import { Mail, Phone } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/brand-logos";
import Link from "next/link";
import { Container } from "@/components/ui/section";
import { LANDING_PAGES } from "@/content/landing";
import { type NAV_LINKS, SITE } from "@/content/site";
import type { Service, SiteSettings } from "@/content/types";
import { whatsappLink } from "@/lib/format";
import { CookieSettingsButton } from "./analytics";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

const linkClass = "inline-flex min-h-11 items-center text-sm text-slate-400 transition hover:text-white";

export function Footer({ links, services, settings }: { links: readonly (typeof NAV_LINKS)[number][]; services: Service[]; settings: SiteSettings }) {
  return (
    <footer className="theme-deep border-t border-white/[0.07]">
      <Container className="py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div className="max-lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">{SITE.tagline}</p>
            <SocialLinks settings={settings} className="mt-5" />
          </div>
          <nav aria-label="Services">
            <h2 className="mb-1 text-sm font-semibold">Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClass}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="mb-1 text-sm font-semibold">Company</h2>
            <ul>
              {[...links.filter((l) => l.href !== "/services" && !LANDING_PAGES.some((page) => `/${page.slug}` === l.href)), { href: "/contact", label: "Contact" }].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-1 text-sm font-semibold">Get in touch</h2>
            <ul>
              {settings.contact_email && (
                <li>
                  <a href={`mailto:${settings.contact_email}`} className={`${linkClass} gap-2 break-all`}>
                    <Mail className="size-4 shrink-0" aria-hidden /> {settings.contact_email}
                  </a>
                </li>
              )}
              {settings.phone && (
                <li>
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} className={`${linkClass} gap-2`}>
                    <Phone className="size-4" aria-hidden /> {settings.phone}
                  </a>
                </li>
              )}
              {settings.whatsapp_number && (
                <li>
                  <a href={whatsappLink(settings.whatsapp_number, "Hi Next Digitech, I'd like to talk about growing my business.")} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2`}>
                    <WhatsAppLogo className="size-4" /> WhatsApp us
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact?intent=consultation" className={linkClass}>Book a consultation</Link>
              </li>
            </ul>
          </div>
        </div>
        <nav aria-label="Solutions" className="mt-6 flex flex-wrap gap-x-5 border-t border-white/[0.07] pt-6">
          {LANDING_PAGES.map((page) => (
            <Link key={page.slug} href={`/${page.slug}`} prefetch={false} className="inline-flex min-h-11 items-center text-xs text-slate-400 hover:text-white">{page.name}</Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Serving {SITE.markets.slice(0, 4).join(", ")} and worldwide.</p>
          <div className="flex flex-wrap gap-x-5 [&>*]:inline-flex [&>*]:min-h-11 [&>*]:items-center">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <CookieSettingsButton />
          </div>
        </div>
      </Container>
    </footer>
  );
}
