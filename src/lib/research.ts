import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { readingMinutes } from './blog';
import { papershelf, type ShelfPaper } from '@/content/papershelf';

export type PaperStatus = 'published' | 'accepted' | 'under-review' | 'preprint' | 'in-progress';

export type Paper = {
  title: string;
  authors: string[];
  status: PaperStatus;
  venue?: string;
  publishedAt: string;
  abstract: string;
  doi?: string;
  pdf?: string;
  arxiv?: string;
  code?: string;
  tags?: string[];
  draft?: boolean;
  slug: string;
  readingMinutes: number;
};

export const statusLabel: Record<PaperStatus, string> = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under review',
  preprint: 'Preprint',
  'in-progress': 'In progress',
};

const RESEARCH_DIR = path.join(process.cwd(), 'src', 'content', 'research');
const showDrafts = process.env.NODE_ENV === 'development';

function read(file: string) {
  const raw = fs.readFileSync(path.join(RESEARCH_DIR, file), 'utf-8').replace(/^﻿/, '');
  const { data, content } = matter(raw);
  const paper: Paper = {
    title: data.title,
    authors: data.authors ?? [],
    status: data.status ?? 'in-progress',
    venue: data.venue,
    publishedAt: data.publishedAt,
    abstract: data.abstract,
    doi: data.doi,
    pdf: data.pdf,
    arxiv: data.arxiv,
    code: data.code,
    tags: data.tags,
    draft: data.draft === true,
    slug: path.basename(file, '.mdx'),
    readingMinutes: readingMinutes(content),
  };
  return { paper, content };
}

// Files starting with "_" (like _template.mdx) are never listed.
export function getPapers(): Paper[] {
  if (!fs.existsSync(RESEARCH_DIR)) return [];
  return fs
    .readdirSync(RESEARCH_DIR)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => read(file).paper)
    .filter((paper) => showDrafts || !paper.draft)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getShelf(): ShelfPaper[] {
  return papershelf.filter((p) => showDrafts || !p.draft);
}

// The Research section is shown once there is a paper or a papershelf entry to show.
export function hasResearch() {
  return getPapers().length > 0 || getShelf().length > 0;
}

export function getPaper(slug: string) {
  const file = `${slug}.mdx`;
  if (slug.startsWith('_') || !fs.existsSync(path.join(RESEARCH_DIR, file))) return null;
  const result = read(file);
  if (result.paper.draft && !showDrafts) return null;
  return result;
}
