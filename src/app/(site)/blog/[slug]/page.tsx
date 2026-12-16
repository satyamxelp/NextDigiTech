import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero, Section } from "@/components/ui/section";
import { getPost, getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? pageMetadata(post.title, post.excerpt, `/blog/${post.slug}`) : {};
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <PageHero eyebrow={`${formatDate(post.published_at)} · ${post.author}`} title={post.title} description={post.excerpt} />
      <Section>
        <article className="prose-page mx-auto max-w-2xl">
          {/* react-markdown does not render raw HTML, so post bodies cannot inject markup. */}
          <ReactMarkdown>{post.body}</ReactMarkdown>
          <p className="border-t border-white/10 pt-6">
            <Link href="/blog" className="inline-flex items-center gap-2"><ArrowLeft className="size-4" aria-hidden /> All articles</Link>
          </p>
        </article>
      </Section>
      <FinalCta />
    </>
  );
}
