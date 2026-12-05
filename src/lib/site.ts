// Public base URL used for absolute links (RSS feed, sitemap, link previews).
// Set NEXT_PUBLIC_SITE_URL to your domain, e.g. https://rajeshjadhav.dev.
// On Vercel, the production domain is picked up automatically if it's not set.
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  if (process.env.NODE_ENV === 'production') {
    console.warn('[site] NEXT_PUBLIC_SITE_URL is not set; feed and sitemap links will point to localhost.');
  }
  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl();
