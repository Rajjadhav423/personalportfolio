import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSeriesMetadata, getModuleMetadata, getChapter, getAllSeries } from "@/lib/docs";
import { getToc } from "@/lib/toc";
import { DocsLayout } from "@/components/DocsLayout";
import { Mdx } from "@/components/Mdx";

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
  return { title: `${chapter.metadata.title} · ${series.title}`, description: chapter.metadata.summary };
}

export default async function ChapterPage({ params }: Props) {
  const { series: s, module: m, chapter: c } = await params;
  const series = getSeriesMetadata(s);
  const mod = getModuleMetadata(s, m);
  const chapter = getChapter(s, m, c);
  if (!series || !mod || !chapter) notFound();

  return (
    <DocsLayout series={series} module={mod} chapter={chapter.metadata} toc={getToc(chapter.content)}>
      <Mdx source={chapter.content} />
    </DocsLayout>
  );
}
