/**
 * Canonical site URL used for metadata, sitemap, and robots.
 * Order of precedence:
 *   1. NEXT_PUBLIC_SITE_URL — set this if you connect a custom domain later.
 *   2. the live Vercel production URL (default below).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://karimzaheer.vercel.app"
).replace(/\/$/, "");
