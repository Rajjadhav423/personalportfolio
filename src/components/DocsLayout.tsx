import Link from "next/link";
import type { DocMetadata, DocModule, DocSeries } from "@/lib/docs";
import type { TocItem } from "@/lib/toc";
import { InShort } from "./InShort";

type Props = {
  series: DocSeries;
  module: DocModule;
  chapter: DocMetadata;
  toc: TocItem[];
  children: React.ReactNode;
};

function SeriesNav({ series, module, chapter }: Omit<Props, "toc" | "children">) {
  return (
    <nav className="docs-nav" aria-label={`${series.title} chapters`}>
      <h2><Link href={`/blog/learn/${series.slug}`} style={{ textDecoration: "none" }}>{series.title}</Link></h2>
      {series.modules.map((m) => (
        <div key={m.slug}>
          <h3 className="label">{m.title}</h3>
          <ol>
            {m.chapters.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/blog/learn/${series.slug}/${m.slug}/${c.slug}`}
                  aria-current={m.slug === module.slug && c.slug === chapter.slug ? "page" : undefined}
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}

// Server-rendered: the mobile chapter list is a native <details>, so this page ships no JavaScript of its own.
export function DocsLayout({ series, module, chapter, toc, children }: Props) {
  const flat = series.modules.flatMap((m) => m.chapters.map((c) => ({ m, c })));
  const i = flat.findIndex(({ m, c }) => m.slug === module.slug && c.slug === chapter.slug);
  const prev = flat[i - 1];
  const next = flat[i + 1];
  const href = (x: (typeof flat)[number]) => `/blog/learn/${series.slug}/${x.m.slug}/${x.c.slug}`;

  return (
    <div className="page docs">
      <SeriesNav series={series} module={module} chapter={chapter} />

      <article>
        <details className="docs-nav-mobile">
          <summary>{series.title}: all chapters</summary>
          <SeriesNav series={series} module={module} chapter={chapter} />
        </details>

        <header className="article-head" style={{ paddingTop: 8 }}>
          <p className="crumbs">
            <Link href="/blog">Writing</Link> / <Link href={`/blog/learn/${series.slug}`}>{series.title}</Link> / {module.title}
          </p>
          <h1>{chapter.title}</h1>
          {chapter.summary && <p className="summary">{chapter.summary}</p>}
        </header>

        {children}
        <InShort points={chapter.tldr} />

        <nav className="pager" aria-label="Chapter navigation">
          {prev ? (
            <Link href={href(prev)}><span className="label">← Previous</span><span>{prev.c.title}</span></Link>
          ) : <span />}
          {next && (
            <Link href={href(next)} className="next"><span className="label">Next →</span><span>{next.c.title}</span></Link>
          )}
        </nav>
      </article>

      {toc.length > 0 && (
        <aside className="toc" aria-label="On this page">
          <p className="label">On this page</p>
          <ol>
            {toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? "l3" : undefined}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ol>
        </aside>
      )}
    </div>
  );
}
