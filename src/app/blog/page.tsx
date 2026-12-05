import Link from "next/link";
import type { Metadata } from "next";
import { getBlogPosts, formatDate } from "@/lib/blog";
import { alternates } from "@/lib/site";
import { getAllSeries, getSeriesChapterCount } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Writing",
  description: "Long-form series on Java and DevOps, and essays from building software.",
  alternates: alternates("/blog"),
};

export default function BlogIndex() {
  const posts = getBlogPosts();
  const series = getAllSeries();

  return (
    <div className="page">
      <header className="index-head">
        <p className="label">Writing</p>
        <h1>Notes from the <em style={{ color: "var(--accent)" }}>workbench.</em></h1>
        <p>Series build a topic from the ground up, one chapter at a time. Essays are shorter pieces about things I built or learned at work.</p>
      </header>

      <section className="sec" aria-labelledby="series-title">
        <div className="sec-num" aria-hidden>I</div>
        <div>
          <h2 id="series-title" className="sec-title">Series</h2>
          <div className="sec-body">
            {series.map((s) => (
              <article key={s.slug} className="row">
                <h3 className="row-title"><Link href={`/blog/learn/${s.slug}`}>{s.title}</Link></h3>
                <span className="row-meta">{s.modules.length} modules · {getSeriesChapterCount(s)} chapters</span>
                <p className="row-desc">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="essays-title">
        <div className="sec-num" aria-hidden>II</div>
        <div>
          <h2 id="essays-title" className="sec-title">Essays</h2>
          <div className="sec-body">
            {posts.map((post) => (
              <article key={post.slug} className="row">
                <h3 className="row-title"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <span className="row-meta">{formatDate(post.publishedAt)}{post.draft ? " · draft" : ""}</span>
                <p className="row-desc">{post.summary}</p>
                {post.tags && <p className="row-tags">{post.tags.join(" · ")} · {post.readingMinutes} min read</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
