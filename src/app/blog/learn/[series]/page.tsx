import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { alternates } from "@/lib/site";
import { getSeriesMetadata, getAllSeries, getSeriesChapterCount } from "@/lib/docs";

type Props = { params: Promise<{ series: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSeries().map((s) => ({ series: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const series = getSeriesMetadata((await params).series);
  return series ? { title: series.title, description: series.description, alternates: alternates(`/blog/learn/${series.slug}`) } : {};
}

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export default async function SeriesPage({ params }: Props) {
  const series = getSeriesMetadata((await params).series);
  if (!series) notFound();

  const firstModule = series.modules.find((m) => m.chapters.length > 0);
  const first = firstModule && `/blog/learn/${series.slug}/${firstModule.slug}/${firstModule.chapters[0].slug}`;

  return (
    <div className="page narrow">
      <header className="index-head">
        <p className="crumbs"><Link href="/blog">Writing</Link> / Series</p>
        <h1>{series.title}</h1>
        <p>{series.description}</p>
        <p className="label" style={{ marginTop: 18 }}>
          {series.modules.length} modules · {getSeriesChapterCount(series)} chapters
        </p>
        {first && <Link href={first} className="btn" style={{ marginTop: 20 }}>Start reading →</Link>}
      </header>

      {series.modules.map((module, i) => (
        <section key={module.slug} className="module" aria-labelledby={`m-${module.slug}`}>
          <div className="sec-num" aria-hidden>{roman[i] ?? i + 1}</div>
          <div>
            <h2 id={`m-${module.slug}`} className="sec-title" style={{ fontSize: 31.25 }}>{module.title}</h2>
            {module.description && <p className="sec-lede">{module.description}</p>}
            {module.chapters.length === 0 ? (
              <p className="muted" style={{ marginTop: 12 }}>Chapters coming soon.</p>
            ) : (
              <ol>
                {module.chapters.map((chapter, j) => (
                  <li key={chapter.slug}>
                    <Link href={`/blog/learn/${series.slug}/${module.slug}/${chapter.slug}`}>
                      <span className="label">{String(j + 1).padStart(2, "0")}</span>
                      <b>{chapter.title}</b>
                      {chapter.summary && <small>{chapter.summary}</small>}
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
