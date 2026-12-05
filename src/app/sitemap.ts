import { siteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog";
import { getAllSeries } from "@/lib/docs";
import { getPapers, hasResearch } from "@/lib/research";
import { getNotes } from "@/lib/notes";

const site = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts().map((p) => ({ url: `${site}/blog/${p.slug}`, lastModified: p.publishedAt }));
  const papers = getPapers().map((p) => ({ url: `${site}/research/${p.slug}`, lastModified: p.publishedAt }));
  const notes = getNotes().map((n) => ({ url: `${site}/notes/${n.slug}`, lastModified: n.publishedAt }));
  const pages = ["", "/blog", ...(notes.length ? ["/notes"] : []), ...(hasResearch() ? ["/research"] : [])].map((p) => ({ url: `${site}${p}` }));
  const chapters = getAllSeries().flatMap((s) => [
    { url: `${site}/blog/learn/${s.slug}` },
    ...s.modules.flatMap((m) => m.chapters.map((c) => ({ url: `${site}/blog/learn/${s.slug}/${m.slug}/${c.slug}` }))),
  ]);
  return [...pages, ...posts, ...notes, ...papers, ...chapters];
}
