// Public base URL used for absolute links (RSS feed, sitemap, link previews).
// Set NEXT_PUBLIC_SITE_URL to your domain, e.g. https://rajeshjadhav.me.
// Falls back to Vercel's production domain, then to the live site.
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  if (process.env.NODE_ENV === 'production') return 'https://rajeshjadhav.me';
  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl();

// Canonical URL plus the RSS link; a page's `alternates` replaces the layout's, so both go together.
export function alternates(path: string) {
  return { canonical: path, types: { 'application/rss+xml': '/feed.xml' } };
}

// JSON-LD for a <script type="application/ld+json">, with `<` escaped as the Next.js docs advise.
export function jsonLd(data: object) {
  return { __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') };
}
