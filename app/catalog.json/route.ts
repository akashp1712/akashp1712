import { NextResponse } from "next/server";
import { buildPublicCatalog } from "@/lib/publication-discovery";
export const dynamic = "force-static";
export function GET() {
  return NextResponse.json(buildPublicCatalog(), { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
