import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getNote, getNotes } from "@/lib/notes";
import { formatDate } from "@/lib/blog";
import { alternates } from "@/lib/site";
import { Mdx } from "@/components/Mdx";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = getNote((await params).slug);
  return result ? { title: result.note.title, alternates: alternates(`/notes/${result.note.slug}`) } : {};
}

export default async function NotePage({ params }: Props) {
  const result = getNote((await params).slug);
  if (!result) notFound();
  const { note, content } = result;

  return (
    <article className="page narrow">
      <header className="article-head">
        <p className="crumbs"><Link href="/notes">Notes</Link></p>
        <h1>{note.title}</h1>
        <p className="byline label">
          <time dateTime={note.publishedAt}>{formatDate(note.publishedAt)}</time>
          {note.tags.length > 0 && <span>{note.tags.join(" · ")}</span>}
        </p>
      </header>
      <Mdx source={content} />
      <p className="sec-more" style={{ marginTop: 48 }}><Link href="/notes">← All notes</Link></p>
    </article>
  );
}
