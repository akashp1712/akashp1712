import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // Search and user-requested retrieval are separate from model training.
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"], allow: "/" },
      // Preserve the existing site's training-crawler policy.
      { userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"], allow: "/" },
    ],
    sitemap: siteConfig.url + "/sitemap.xml",
  };
}
