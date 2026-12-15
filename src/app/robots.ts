import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Everything public is crawlable. /styleguide already 404s in production and
// /restock-waitlist carries its own noindex, so neither needs a Disallow here
// (a Disallow would stop Google from ever seeing that noindex).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
