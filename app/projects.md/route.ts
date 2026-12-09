import { catalogMarkdownResponse } from "@/lib/publication-discovery";

export const dynamic = "force-static";
export function GET() { return catalogMarkdownResponse("projects"); }
