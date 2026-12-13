import { buildServicesMarkdown } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildServicesMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      Link: "<" + siteConfig.url + '/work-with-me>; rel="canonical"',
    },
  });
}
