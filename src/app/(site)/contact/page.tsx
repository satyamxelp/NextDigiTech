import { CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { PrefilledContactForm } from "@/components/contact/prefilled-contact-form";
import { SocialLinks } from "@/components/site/social-links";
import { Card } from "@/components/ui/card";
import { PageHero, Section } from "@/components/ui/section";
import { getPricingPlans, getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Contact Us",
  "Send an enquiry or book a free strategy call with NEXT DIGITECH.",
  "/contact",
);

function Channel({ href, icon, label, value, external }: { href: string; icon: ReactNode; label: string; value: string; external?: boolean }) {
  return (
    <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className="flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 transition hover:border-white/25 hover:bg-white/[0.03]">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs text-slate-500">{label}</span>
        <span className="block truncate text-sm text-white">{value}</span>
      </span>
    </a>
  );
}

export default async function ContactPage() {
  const [settings, plans] = await Promise.all([getSettings(), getPricingPlans()]);
  const hasChannels = settings.contact_email || settings.whatsapp_number || settings.phone;

  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us where you want to grow" description="Share a few details and we will come back with questions and a suggested next step. The strategy call is free." />
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Card>
            <Suspense fallback={<ContactForm initialIntent="general" initialService="" initialMessage="" />}>
              <PrefilledContactForm planNames={plans.map((plan) => plan.name)} />
            </Suspense>
          </Card>
          <aside className="space-y-4">
            {hasChannels && (
              <>
                <h2 className="text-lg font-semibold">Prefer to reach us directly?</h2>
                {settings.whatsapp_number && (
                  <Channel external href={whatsappLink(settings.whatsapp_number, "Hi NEXT DIGITECH, I'd like to talk about growing my business.")} icon={<MessageCircle className="size-5" />} label="WhatsApp" value="Chat with us" />
                )}
                {settings.contact_email && (
                  <Channel href={`mailto:${settings.contact_email}`} icon={<Mail className="size-5" />} label="Business email" value={settings.contact_email} />
                )}
                {settings.phone && (
                  <Channel href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} icon={<Phone className="size-5" />} label="Phone" value={settings.phone} />
                )}
              </>
            )}
            {settings.booking_url && (
              <Channel external href={settings.booking_url} icon={<CalendarDays className="size-5" />} label="Book a consultation" value="Pick a time in our calendar" />
            )}
            <SocialLinks settings={settings} />
            <Card>
              <h2 className="text-lg font-semibold">What happens next</h2>
              <ol className="mt-5 space-y-4 text-sm text-slate-400">
                {["We read your enquiry and look at your website.", "We arrange a short call at a time that suits you.", "You receive a suggested plan and quote. No obligation."].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono text-brand-300">0{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}
