import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/landing-page";
import { getLanding, LANDING_PAGES } from "@/content/landing";
import { getContactDetails } from "@/lib/contact-info";
import { getCaseStudies, getTestimonials } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => LANDING_PAGES.map((page) => ({ landing: page.slug }));

type Props = { params: Promise<{ landing: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLanding((await params).landing);
  return page ? pageMetadata(page.metaTitle, page.metaDescription, `/${page.slug}`) : {};
}

export default async function Page({ params }: Props) {
  const page = getLanding((await params).landing);
  if (!page) notFound();
  const [{ whatsapp, phone }, studies, testimonials] = await Promise.all([getContactDetails(), getCaseStudies(), getTestimonials()]);
  return <LandingPage page={page} whatsapp={whatsapp} phone={phone} studies={studies} testimonials={testimonials} />;
}
