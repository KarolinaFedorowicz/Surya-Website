/**
 * The site's public address, used for canonical URLs, the sitemap, robots.txt
 * and structured data. Google treats www and non-www as two different sites,
 * so every absolute URL the site prints about itself goes through here.
 *
 * Override with NEXT_PUBLIC_SITE_URL (no trailing slash) if the primary
 * domain on Vercel ever changes.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.suryacacao.com"
).replace(/\/$/, "");

export const SITE_NAME = "Surya Cacao";

/** Serialises JSON-LD for a <script> tag without letting "<" close it early. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
