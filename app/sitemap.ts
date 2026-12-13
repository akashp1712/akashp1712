import type { MetadataRoute } from "next";
import { tutorials, articles } from "#site/content";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  // Canonical HTML pages only. Avoid fabricated lastModified dates.
  const staticRoutes = ["/", "/bots", "/skills", "/projects", "/work-with-me", "/tutorials", "/articles", "/building-evercall", "/harness"].map(path => ({ url: base + path }));
  const contentRoutes = [...tutorials, ...articles].filter(t => !t.draft).map(t => ({ url: base + t.url, lastModified: new Date(t.updatedAt ?? t.publishedAt) }));
  return [...staticRoutes, ...contentRoutes];
}
