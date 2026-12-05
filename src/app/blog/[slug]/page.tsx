import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPost, getBlogPosts, formatDate } from "@/lib/blog";
import { portfolioData } from "@/data/portfolio";
import { Mdx } from "@/components/Mdx";
import { InShort } from "@/components/InShort";
import { alternates, jsonLd, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const { title, summary, publishedAt } = post.metadata;
  // Preview image comes from ./opengraph-image.tsx.
  return {
    title,
    description: summary,
    alternates: alternates(`/blog/${slug}`),
    openGraph: { title, description: summary, type: "article", publishedTime: publishedAt, authors: [portfolioData.personal.name] },
    twitter: { card: "summary_large_image", title, description: summary },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const posts = getBlogPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const { title, summary, publishedAt, tags, readingMinutes } = post.metadata;

  return (
    <article className="page narrow">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "BlogPosting",
          headline: title,
          description: summary,
          datePublished: publishedAt,
          keywords: tags?.join(", "),
          url: `${siteUrl}/blog/${slug}`,
          author: { "@type": "Person", name: portfolioData.personal.name, url: siteUrl },
        })}
      />
      <header className="article-head">
        <p className="crumbs"><Link href="/blog">Writing</Link> / Essay</p>
        <h1>{title}</h1>
        {summary && <p className="summary">{summary}</p>}
        <p className="byline label">
          <span>{portfolioData.personal.name}</span>
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          <span>{readingMinutes} min read</span>
          {tags && <span>{tags.join(" · ")}</span>}
        </p>
      </header>

      <Mdx source={post.content} />
      <InShort points={post.metadata.tldr} />

      <nav className="pager" aria-label="More essays">
        {older ? (
          <Link href={`/blog/${older.slug}`}><span className="label">← Older</span><span>{older.title}</span></Link>
        ) : <span />}
        {newer && (
          <Link href={`/blog/${newer.slug}`} className="next"><span className="label">Newer →</span><span>{newer.title}</span></Link>
        )}
      </nav>
    </article>
  );
}
