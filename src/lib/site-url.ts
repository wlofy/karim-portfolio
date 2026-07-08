/**
 * Canonical site URL used for metadata, sitemap, and robots.
 * Order of precedence:
 *   1. NEXT_PUBLIC_SITE_URL — set this in Vercel to your real domain.
 *   2. VERCEL_URL — auto-provided by Vercel for preview/prod deployments.
 *   3. the karimzaheer.com placeholder (until a real domain is connected).
 */
export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://karimzaheer.com";
})();
