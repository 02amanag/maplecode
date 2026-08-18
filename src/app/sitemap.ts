import type { MetadataRoute } from "next";
import { getAllPageSlugs, getAllBlogSlugs } from "@/lib/content";

const BASE = "https://www.maplecode.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "/",
    "/services",
    "/technologies",
    "/industries",
    "/resources",
    "/blog",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));

  for (const slug of getAllPageSlugs()) {
    entries.push({ url: `${BASE}/${slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 });
  }
  for (const slug of getAllBlogSlugs()) {
    entries.push({ url: `${BASE}/blog/${slug}`, lastModified: now, changeFrequency: "yearly", priority: 0.5 });
  }
  return entries;
}
