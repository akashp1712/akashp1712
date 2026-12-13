import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export type SocialSection = "home" | "bots" | "skills" | "projects" | "writing" | "tutorials" | "harness" | "evercall" | "work";

export function pageMetadata(section: SocialSection, path: string, title: string, description: string, markdown?: string): Metadata {
  const url = siteConfig.url + path;
  const fullTitle = section === "home" ? title : title + " | Akash Panchal";
  const image = siteConfig.url + "/og/" + section;
  return {
    title: section === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": siteConfig.url + "/rss.xml",
        ...(markdown ? { "text/markdown": siteConfig.url + markdown } : {}),
        ...(section === "home" ? { "application/json": siteConfig.url + "/profile.json", "text/plain": siteConfig.url + "/llms.txt" } : {}),
      },
    },
    openGraph: { title: fullTitle, description, url, type: "website", siteName: siteConfig.name, locale: "en_US", images: [{ url: image, width: 1200, height: 630, alt: fullTitle }] },
    twitter: { card: "summary_large_image", title: fullTitle, description, creator: "@akashp1712", images: [image] },
  };
}

export function breadcrumb(name: string, path: string) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url + "/" },
    { "@type": "ListItem", position: 2, name, item: siteConfig.url + path },
  ] };
}
