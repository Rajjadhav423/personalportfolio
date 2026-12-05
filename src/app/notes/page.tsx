import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getNotes } from "@/lib/notes";
import { alternates } from "@/lib/site";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short notes: one idea, gotcha or explanation at a time.",
  alternates: alternates("/notes"),
};

const short = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default function NotesIndex() {
  const notes = getNotes();
  // Hidden until the first note is published.
  if (notes.length === 0) notFound();

  // Notes are already newest-first, so years come out in descending order.
  const byYear = new Map<number, typeof notes>();
  for (const note of notes) {
    const year = new Date(note.publishedAt).getFullYear();
    byYear.set(year, [...(byYear.get(year) ?? []), note]);
  }

  return (
    <div className="page">
      <header className="index-head">
        <p className="label">Notes</p>
        <h1>Small things, <em style={{ color: "var(--accent)" }}>written down.</em></h1>
        <p>One idea per note: a gotcha from work, a JVM detail, a command I keep forgetting. Shorter and rougher than the essays.</p>
      </header>

      {[...byYear].map(([year, list]) => (
        <section key={year} className="sec" aria-labelledby={`y-${year}`}>
          <div className="sec-num" aria-hidden />
          <div>
            <h2 id={`y-${year}`} className="sec-title">{year}</h2>
            <div className="sec-body">
              {list.map((note) => (
                <article key={note.slug} className="row">
                  <h3 className="row-title"><Link href={`/notes/${note.slug}`}>{note.title}</Link></h3>
                  <span className="row-meta">{short(note.publishedAt)}{note.draft ? " · draft" : ""}</span>
                  {note.tags.length > 0 && <p className="row-tags">{note.tags.join(" · ")}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
