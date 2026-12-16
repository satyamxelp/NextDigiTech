import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero, Section } from "@/components/ui/section";

export function LegalPage({ title, description, updated, email, children }: { title: string; description: string; updated: string; email: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} />
      <Section>
        <article className="prose-page mx-auto max-w-2xl">
          <p className="text-sm text-slate-500">Last updated: {updated}</p>
          {children}
          <h2>Contact us</h2>
          <p>
            Questions about this page can be sent through our <Link href="/contact">contact form</Link>
            {email && (<> or by email to <a href={`mailto:${email}`}>{email}</a></>)}.
          </p>
        </article>
      </Section>
    </>
  );
}
