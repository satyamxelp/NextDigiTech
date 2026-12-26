import Link from "next/link";
import { cardClasses, cardHover } from "@/components/ui/card";
import { PageHero, Section } from "@/components/ui/section";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Digital Marketing Blog: SEO, Ads and Leads | Next Digitech",
  "Simple, practical guides on SEO, Google Ads, Meta Ads, lead generation and automation for growing businesses, from the Next Digitech team.",
  "/blog",
);

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero eyebrow="Blog" title="Practical notes on growth" description="Short, useful writing on getting more from your marketing." />
      <Section>
        {posts.length === 0 && <p className="text-slate-400">No articles yet. Check back soon.</p>}
        <ul className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <article className={`relative flex h-full flex-col p-7 ${cardClasses} ${cardHover}`}>
                <time dateTime={post.published_at} className="text-xs text-slate-500">{formatDate(post.published_at)}</time>
                <h2 className="mt-3 text-xl font-semibold">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{post.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">{post.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
