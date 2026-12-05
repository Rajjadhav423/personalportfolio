import { siteUrl } from "@/lib/site";
import { getBlogPosts } from "@/lib/blog";
import { getPapers } from "@/lib/research";
import { getNotes } from "@/lib/notes";
import { portfolioData } from "@/data/portfolio";

export const dynamic = "force-static";

const site = siteUrl;
const escape = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = [
    ...getBlogPosts().map((p) => ({ title: p.title, url: `${site}/blog/${p.slug}`, date: p.publishedAt, summary: p.summary })),
    ...getNotes().map((n) => ({ title: n.title, url: `${site}/notes/${n.slug}`, date: n.publishedAt, summary: "" })),
    ...getPapers().map((p) => ({ title: p.title, url: `${site}/research/${p.slug}`, date: p.publishedAt, summary: p.abstract })),
  ].sort((a, b) => (a.date < b.date ? 1 : -1));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${escape(portfolioData.personal.name)}</title>
  <link>${site}</link>
  <description>${escape(portfolioData.personal.description)} Writing on Java, Spring Boot, DevOps and research.</description>
${items
  .map(
    (i) => `  <item>
    <title>${escape(i.title)}</title>
    <link>${i.url}</link>
    <guid>${i.url}</guid>
    <pubDate>${new Date(i.date).toUTCString()}</pubDate>
    <description>${escape(i.summary)}</description>
  </item>`,
  )
  .join("\n")}
</channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
