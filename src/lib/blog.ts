import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  tags?: string[];
  draft?: boolean;
  tldr?: string[];
  slug: string;
  readingMinutes: number;
};

const BLOG_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx' && !file.startsWith('_'));
}

function readMDXFile(filePath: string) {
  // Strip UTF-8 BOM so gray-matter always reads frontmatter correctly.
  const rawContent = fs.readFileSync(filePath, 'utf-8').replace(/^﻿/, '');
  return matter(rawContent);
}

export function readingMinutes(content: string) {
  return Math.max(1, Math.round(content.split(/\s+/).length / 220));
}

type FrontMatter = Partial<Omit<Metadata, 'slug' | 'readingMinutes'>>;

function toMetadata(data: FrontMatter, content: string, slug: string): Metadata {
  return {
    title: data.title ?? slug,
    publishedAt: data.publishedAt ?? '1970-01-01',
    summary: data.summary ?? '',
    image: data.image,
    tags: data.tags,
    draft: data.draft === true,
    tldr: data.tldr,
    slug,
    readingMinutes: readingMinutes(content),
  };
}

// Drafts (frontmatter `draft: true`) are visible in `next dev` only.
const showDrafts = process.env.NODE_ENV === 'development';

export function getBlogPosts(): Metadata[] {
  return getMDXFiles(BLOG_DIR)
    .map((file) => {
      const { data, content } = readMDXFile(path.join(BLOG_DIR, file));
      return toMetadata(data, content, path.basename(file, '.mdx'));
    })
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getBlogPost(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const { data, content } = readMDXFile(filePath);
  const metadata = toMetadata(data, content, slug);
  if (metadata.draft && !showDrafts) return null;
  return { metadata, content };
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
