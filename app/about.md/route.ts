import { NextResponse } from "next/server";
import { buildAboutMarkdown } from "@/lib/profile";
import { siteConfig } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  return new NextResponse(buildAboutMarkdown(), { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    Link: "<" + siteConfig.url + '/>; rel="canonical"',
  } });
}
