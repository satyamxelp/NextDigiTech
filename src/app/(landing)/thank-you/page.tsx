import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { LeadConversion } from "@/components/landing/thank-you";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/format";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

export default async function ThankYouPage() {
  const settings = await getSettings();
  return (
    <Container className="flex min-h-[70dvh] flex-col items-center justify-center py-16 text-center">
      <LeadConversion />
      <CheckCircle2 className="size-14 text-emerald-300" aria-hidden />
      <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">Thank you, we have your request.</h1>
      <p className="mt-4 max-w-md text-slate-400">
        We will call or message you on the details you shared. To move things along, keep your website address and current advertising figures handy.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {settings.whatsapp_number && (
          <a className={buttonClasses({ size: "lg" })} href={whatsappLink(settings.whatsapp_number, "Hi NEXT DIGITECH, I have just sent an enquiry.")} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        )}
        <ButtonLink href="/" variant="secondary" size="lg">Visit our website</ButtonLink>
      </div>
    </Container>
  );
}
