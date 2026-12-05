import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Notes are short, single-idea posts: a gotcha, a flag, a one-paragraph explanation.
export type Note = {
  title: string;
  publishedAt: string;
  tags: string[];
  draft: boolean;
  slug: string;
};

const NOTES_DIR = path.join(process.cwd(), 'src', 'content', 'notes');
const showDrafts = process.env.NODE_ENV === 'development';

function read(file: string) {
  const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf-8').replace(/^﻿/, '');
  const { data, content } = matter(raw);
  const slug = path.basename(file, '.mdx');
  const note: Note = {
    title: data.title ?? slug,
    publishedAt: data.publishedAt ?? '1970-01-01',
    tags: data.tags ?? [],
    draft: data.draft === true,
    slug,
  };
  return { note, content };
}

// Files starting with "_" (like _template.mdx) are never listed.
export function getNotes(): Note[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => read(file).note)
    .filter((note) => showDrafts || !note.draft)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getNote(slug: string) {
  const file = `${slug}.mdx`;
  if (slug.startsWith('_') || !fs.existsSync(path.join(NOTES_DIR, file))) return null;
  const result = read(file);
  if (result.note.draft && !showDrafts) return null;
  return result;
}
