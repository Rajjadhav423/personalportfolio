import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPapers, getShelf, hasResearch, statusLabel } from "@/lib/research";
import type { ShelfStatus } from "@/content/papershelf";
import { portfolioData } from "@/data/portfolio";
import { alternates } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research",
  description: "Papers I've written and papers I'm reading, with short takeaways.",
  alternates: alternates("/research"),
};

const shelfGroups: { status: ShelfStatus; title: string }[] = [
  { status: "reading", title: "Reading now" },
  { status: "read", title: "Read" },
  { status: "to-read", title: "Up next" },
];

export default function ResearchIndex() {
  // Hidden until there is a paper or a papershelf entry to show.
  if (!hasResearch()) notFound();
  const papers = getPapers();
  const shelf = getShelf();
  const experience = portfolioData.experiences.filter((e) => e.type === "Research");
  let n = 0;
  const num = () => ["I", "II", "III", "IV"][n++];

  return (
    <div className="page">
      <header className="index-head">
        <p className="label">Research</p>
        <h1>Papers, read <em style={{ color: "var(--accent)" }}>and written.</em></h1>
        <p>My own papers as they come out, and a shelf of the papers I&apos;m reading, each with a short takeaway.</p>
      </header>

      {papers.length > 0 && (
        <section className="sec" aria-labelledby="papers-title">
          <div className="sec-num" aria-hidden>{num()}</div>
          <div>
            <h2 id="papers-title" className="sec-title">Publications</h2>
            <div className="sec-body">
              {papers.map((paper) => (
                <article key={paper.slug} className="row">
                  <h3 className="row-title"><Link href={`/research/${paper.slug}`}>{paper.title}</Link></h3>
                  <span className="row-meta">{statusLabel[paper.status]} · {new Date(paper.publishedAt).getFullYear()}</span>
                  <p className="row-desc">{paper.authors.join(", ")}{paper.venue && <>. <i>{paper.venue}</i></>}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {shelf.length > 0 && (
        <section id="papershelf" className="sec" aria-labelledby="shelf-title">
          <div className="sec-num" aria-hidden>{num()}</div>
          <div>
            <h2 id="shelf-title" className="sec-title">Papershelf</h2>
            <p className="sec-lede">Papers I&apos;m working through, mostly distributed systems and machine learning.</p>
            {shelfGroups.map(({ status, title }) => {
              const list = shelf.filter((p) => p.status === status);
              if (list.length === 0) return null;
              return (
                <div key={status} className="sec-body">
                  <h3 className="label">{title}</h3>
                  {list.map((p) => (
                    <article key={p.url} className="row">
                      <h4 className="row-title"><a href={p.url}>{p.title}</a></h4>
                      <span className="row-meta">{p.venue} {p.year}{p.draft ? " · draft" : ""}</span>
                      <p className="row-desc">{p.note ?? p.authors}</p>
                      <p className="row-tags">{p.tags.join(" · ")}</p>
                    </article>
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="sec" aria-labelledby="exp-title">
        <div className="sec-num" aria-hidden>{num()}</div>
        <div>
          <h2 id="exp-title" className="sec-title">Research experience</h2>
          <div className="sec-body">
            {experience.map((job) => (
              <article key={job.company} className="job">
                <div className="job-head">
                  <h3 className="row-title">{job.role}, <i>{job.company}</i></h3>
                  <span className="row-meta">{job.duration}</span>
                </div>
                <ul>{job.highlights.map((h) => <li key={h.text}>{h.text}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
