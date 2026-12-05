import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSeriesMetadata, getModuleMetadata, getChapter, getAllSeries } from "@/lib/docs";
import { getToc } from "@/lib/toc";
import { DocsLayout } from "@/components/DocsLayout";
import { Mdx } from "@/components/Mdx";
import { portfolioData } from "@/data/portfolio";
import { alternates, jsonLd, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ series: string; module: string; chapter: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSeries().flatMap((series) =>
    series.modules.flatMap((module) =>
      module.chapters.map((chapter) => ({ series: series.slug, module: module.slug, chapter: chapter.slug })),
    ),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { series: s, module: m, chapter: c } = await params;
  const series = getSeriesMetadata(s);
  const chapter = getChapter(s, m, c);
  if (!series || !chapter) return {};
  return {
    title: `${chapter.metadata.title} · ${series.title}`,
    description: chapter.metadata.summary,
    alternates: alternates(`/blog/learn/${s}/${m}/${c}`),
    openGraph: { type: "article", authors: [portfolioData.personal.name] },
  };
}

export default async function ChapterPage({ params }: Props) {
  const { series: s, module: m, chapter: c } = await params;
  const series = getSeriesMetadata(s);
  const mod = getModuleMetadata(s, m);
  const chapter = getChapter(s, m, c);
  if (!series || !mod || !chapter) notFound();

  return (
    <DocsLayout series={series} module={mod} chapter={chapter.metadata} toc={getToc(chapter.content)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "TechArticle",
          headline: chapter.metadata.title,
          description: chapter.metadata.summary,
          url: `${siteUrl}/blog/learn/${s}/${m}/${c}`,
          isPartOf: { "@type": "CreativeWorkSeries", name: series.title, url: `${siteUrl}/blog/learn/${s}` },
          author: { "@type": "Person", name: portfolioData.personal.name, url: siteUrl },
        })}
      />
      <Mdx source={chapter.content} />
    </DocsLayout>
  );
}
