import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Every page we want in Google. Add a line here when a new public page (a
// guide, a blog post) goes live. /restock-waitlist is left out on purpose: it
// is noindex.
const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/shop", priority: 0.9 },
  { path: "/meet-the-people", priority: 0.6 },
  { path: "/retreats", priority: 0.5 },
  { path: "/wholesale", priority: 0.5 },
  { path: "/contact", priority: 0.3 },
  { path: "/shipping", priority: 0.2 },
  { path: "/returns", priority: 0.2 },
  { path: "/privacy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
