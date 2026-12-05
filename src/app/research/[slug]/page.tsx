import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPaper, getPapers, statusLabel } from "@/lib/research";
import { formatDate } from "@/lib/blog";
import { alternates } from "@/lib/site";
import { Mdx } from "@/components/Mdx";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPapers().map((paper) => ({ slug: paper.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = getPaper((await params).slug);
  if (!result) return {};
  const { title, abstract, authors, publishedAt, pdf } = result.paper;
  return {
    title,
    description: abstract,
    alternates: alternates(`/research/${result.paper.slug}`),
    // Google Scholar indexing tags.
    other: {
      citation_title: title,
      citation_author: authors,
      citation_publication_date: publishedAt.replaceAll("-", "/"),
      ...(pdf ? { citation_pdf_url: pdf } : {}),
    },
  };
}

export default async function PaperPage({ params }: Props) {
  const result = getPaper((await params).slug);
  if (!result) notFound();
  const { paper, content } = result;

  const links = [
    paper.pdf && { href: paper.pdf, label: "PDF" },
    paper.doi && { href: `https://doi.org/${paper.doi}`, label: `DOI ${paper.doi}` },
    paper.arxiv && { href: `https://arxiv.org/abs/${paper.arxiv}`, label: `arXiv:${paper.arxiv}` },
    paper.code && { href: paper.code, label: "Code" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <article className="page narrow">
      <header className="article-head">
        <p className="crumbs"><Link href="/research">Research</Link> / {statusLabel[paper.status]}</p>
        <h1>{paper.title}</h1>
        <p className="summary">{paper.authors.join(", ")}</p>
        <p className="byline label">
          {paper.venue && <span>{paper.venue}</span>}
          <time dateTime={paper.publishedAt}>{formatDate(paper.publishedAt)}</time>
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </p>
      </header>

      <section className="prose" aria-labelledby="abstract">
        <h4 id="abstract">Abstract</h4>
        <p>{paper.abstract}</p>
      </section>

      <Mdx source={content} />
    </article>
  );
}
