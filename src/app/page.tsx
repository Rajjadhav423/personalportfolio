import Link from "next/link";
import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { getBlogPosts, formatDate } from "@/lib/blog";
import { getAllSeries, getSeriesChapterCount } from "@/lib/docs";
import { getPapers, getShelf, hasResearch, statusLabel } from "@/lib/research";
import { getNotes } from "@/lib/notes";
import { ContactForm } from "@/components/ContactForm";
import { alternates, jsonLd, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: alternates("/") };

const { personal, experiences, projects, skills, education } = portfolioData;

function Section({ id, num, title, lede, children }: { id: string; num: string; title: string; lede?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="sec" aria-labelledby={`${id}-title`}>
      <div className="sec-num" aria-hidden>{num}</div>
      <div>
        <h2 id={`${id}-title`} className="sec-title">{title}</h2>
        {lede && <p className="sec-lede">{lede}</p>}
        <div className="sec-body">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  const allPosts = getBlogPosts();
  const posts = allPosts.slice(0, 3);
  const series = getAllSeries();
  const papers = getPapers().slice(0, 3);
  const notes = getNotes();
  const shelf = getShelf();
  const chapterCount = series.reduce((total, s) => total + getSeriesChapterCount(s), 0);

  // Real, growing counts (each links to its section); empty ones are left out.
  const counts = [
    { value: "1+", label: "Year in industry", href: "/#experience" },
    { value: chapterCount, label: "Series chapters", href: "/blog" },
    { value: allPosts.length, label: "Essays", href: "/blog" },
    { value: notes.length, label: "Notes", href: "/notes" },
    { value: shelf.length, label: "Papers on my shelf", href: "/research#papershelf" },
  ].filter((c) => c.value !== 0);
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "Person",
          name: personal.name,
          url: siteUrl,
          email: `mailto:${personal.email}`,
          jobTitle: "Software Engineer",
          description: personal.description,
          worksFor: { "@type": "Organization", name: experiences[0].company },
          alumniOf: { "@type": "CollegeOrUniversity", name: education.university },
          address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
          knowsAbout: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "Microservices", "Docker"],
          sameAs: [personal.github, personal.linkedin, personal.medium],
        })}
      />
      <header className="hero">
        <p className="label">{personal.location}</p>
        <h1 className="display">
          Engineering,<br />written <em>with care.</em>
        </h1>
        <div className="intro">
          <p>
            Backend engineer at <strong>Koshine Tech Labs</strong>, working across the{" "}
            <strong>Java and Spring Boot</strong> ecosystem. I build Replydock, a multi-tenant messaging platform
            running on event-driven Spring Boot services, Kafka and PostgreSQL.
          </p>
          <p>
            Outside work I build in Java too: CareerPilot&apos;s API in Spring Boot, and PocketCloud, a small
            deployment platform written in Java 21. I also write a long-form series on Java internals, and earlier did ML research at{" "}
            <strong>BITS Pilani Goa</strong>.
          </p>
        </div>
        <div className="hero-links">
          <a href="/Resume/rajesh_Resume.pdf">Résumé (PDF)</a>
          <a href={personal.github}>GitHub</a>
          <a href={personal.linkedin}>LinkedIn</a>
          <a href={`mailto:${personal.email}`}>{personal.email}</a>
        </div>
        <div className="stats">
          {counts.map((c) => (
            <Link key={c.label} href={c.href}><b>{c.value}</b><span>{c.label}</span></Link>
          ))}
        </div>
      </header>

      <Section id="experience" num={num()} title="Experience">
        {experiences.map((job) => (
          <article key={job.role + job.duration} className="job">
            <div className="job-head">
              <h3 className="row-title">{job.role}, <i>{job.company}</i></h3>
              <span className="row-meta">{job.duration}</span>
            </div>
            <p className="row-desc" style={{ marginTop: 6 }}>{job.description}</p>
            <ul>{job.highlights.map((h) => <li key={h.text}>{h.text}</li>)}</ul>
            <p className="row-tags" style={{ marginTop: 12 }}>{job.technologies.join(" · ")}</p>
          </article>
        ))}
      </Section>

      <Section id="work" num={num()} title="Selected work">
        {projects.map((p) => (
          <article key={p.title} className="job">
            <div className="job-head">
              <h3 className="row-title">{p.title}</h3>
              <span className="row-meta">{p.status ? `${p.status} · ` : ""}{p.date}</span>
            </div>
            <p className="row-desc" style={{ marginTop: 6 }}>{p.description}</p>
            {p.details && <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>}
            <p className="row-tags" style={{ marginTop: 12 }}>{p.tech.join(" · ")}</p>
            {p.links && (
              <p className="project-links">
                {p.links.map((l) => <a key={l.href} href={l.href}>{l.label} ↗</a>)}
              </p>
            )}
          </article>
        ))}
      </Section>

      <Section id="writing" num={num()} title="Writing" lede="Series that build a topic chapter by chapter, and shorter essays from work.">
        {series.map((s) => (
          <article key={s.slug} className="row">
            <h3 className="row-title"><Link href={`/blog/learn/${s.slug}`}>{s.title}</Link></h3>
            <span className="row-meta">Series · {getSeriesChapterCount(s)} chapters</span>
            <p className="row-desc">{s.description}</p>
          </article>
        ))}
        {posts.map((post) => (
          <article key={post.slug} className="row">
            <h3 className="row-title"><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
            <span className="row-meta">{formatDate(post.publishedAt)}</span>
          </article>
        ))}
        {notes.length > 0 && (
          <article className="row">
            <h3 className="row-title"><Link href="/notes">Notes</Link></h3>
            <span className="row-meta">{notes.length} short notes</span>
            <p className="row-desc">Latest: <Link href={`/notes/${notes[0].slug}`}>{notes[0].title}</Link></p>
          </article>
        )}
        <Link href="/blog" className="sec-more">All writing →</Link>
      </Section>

      {hasResearch() && (
        <Section id="research" num={num()} title="Research">
          {papers.map((paper) => (
            <article key={paper.slug} className="row">
              <h3 className="row-title"><Link href={`/research/${paper.slug}`}>{paper.title}</Link></h3>
              <span className="row-meta">{statusLabel[paper.status]}{paper.venue ? ` · ${paper.venue}` : ""}</span>
              <p className="row-desc">{paper.authors.join(", ")}</p>
            </article>
          ))}
          {shelf.length > 0 && (
            <article className="row">
              <h3 className="row-title"><Link href="/research#papershelf">Papershelf</Link></h3>
              <span className="row-meta">{shelf.length} papers</span>
              <p className="row-desc">What I&apos;m reading, with a short takeaway for each.</p>
            </article>
          )}
          <Link href="/research" className="sec-more">All research →</Link>
        </Section>
      )}

      <Section id="toolkit" num={num()} title="Toolkit">
        <dl className="toolkit">
          {skills.map((group) => (
            <div key={group.title} style={{ display: "contents" }}>
              <dt>{group.title}</dt>
              <dd>{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" num={num()} title="Education">
        <div className="split">
          <div>
            <h3 className="row-title">{education.degree}</h3>
            <p className="muted" style={{ marginTop: 6 }}>{education.university}</p>
            <p className="label" style={{ marginTop: 10 }}>{education.year} · {education.cgpa}</p>
          </div>
          <div>
            <p className="label">Certifications</p>
            <div className="job" style={{ border: 0, padding: 0 }}>
              <ul>{education.certifications.map((c) => <li key={c.title}>{c.title} <span className="muted">({c.year})</span></li>)}</ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" num={num()} title="Get in touch" lede="Hiring, collaborating, or found a mistake in a chapter? I read everything.">
        <div className="split">
          <ContactForm email={personal.email} />
          <div>
            <p className="label">Or directly</p>
            <p style={{ marginTop: 8 }}><a href={`mailto:${personal.email}`}>{personal.email}</a></p>
            <p><a href={personal.linkedin}>LinkedIn</a> · <a href={personal.github}>GitHub</a></p>
          </div>
        </div>
      </Section>
    </div>
  );
}
