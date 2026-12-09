import { NextResponse } from "next/server";
import { catalogEntries } from "@/lib/publication-discovery";
import { siteConfig } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  return NextResponse.json({ version: 1, author: "Akash Panchal", url: siteConfig.url + "/skills", skills: catalogEntries.skills }, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
