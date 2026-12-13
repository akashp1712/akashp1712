import { botPublications, publishedSkills, skillInstallCommand, skillsRepository } from "@/lib/publications";
import { projectsData } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export type CatalogKind = "bots" | "skills" | "projects";
type Entry = { id: string; name: string; description: string; url: string; category?: string; status?: string; detail?: string; source?: string; installCommand?: string; installUrl?: string; directoryUrl?: string; input?: string; output?: string; website?: string; technologies?: readonly string[] };

const url = siteConfig.url;
const projectSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const catalogNames: Record<CatalogKind, string> = { bots: "Bot experiments", skills: "Open-source agent skills", projects: "Independent projects" };
export const catalogEntries: Record<CatalogKind, readonly Entry[]> = {
  bots: botPublications.map(b => ({
    id: b.slug, name: b.name, description: b.description, url: url + "/bots#" + b.slug,
    category: b.category, status: b.status === "published" && !b.installUrl ? "planned" : b.status,
    source: b.foundation.href, detail: "Built on: " + b.foundation.label,
    input: b.input, output: b.output,
    installUrl: b.status === "published" ? b.installUrl : undefined,
    directoryUrl: b.status === "published" ? b.directoryUrl : undefined,
  })),
  skills: publishedSkills.map(s => ({
    id: s.name, name: s.name, description: s.description, url: url + "/skills#" + s.name,
    category: s.category, status: "published", detail: s.detail,
    source: skillsRepository + "/tree/HEAD/" + s.name, installCommand: skillInstallCommand(s.name),
  })),
  projects: [...projectsData].sort((a, b) => Number(b.title === "VibeFrames") - Number(a.title === "VibeFrames")).map(p => ({
    id: projectSlug(p.title), name: p.title, description: p.description, url: url + "/projects#" + projectSlug(p.title),
    category: p.kind, detail: [p.contribution.lead.trim(), p.contribution.focus, p.contribution.detail].join(" "),
    website: p.hyperlink, source: "source" in p ? p.source : undefined, technologies: p.tags,
  })),
};

export function buildCatalogMarkdown(kind: CatalogKind) {
  const lines = catalogEntries[kind].map(e => [
    "## " + e.name, "", e.description,
    e.status ? "Release status: " + e.status : "",
    e.category ? "Category: " + e.category : "",
    e.detail || "", e.input ? "Input: " + e.input : "",
    e.output ? "Intended output: " + e.output : "",
    e.technologies ? "Stack: " + e.technologies.join(", ") : "",
    "[Portfolio entry](" + e.url + ")",
    e.source ? "[Source or foundation](" + e.source + ")" : "",
    e.website ? "[Website](" + e.website + ")" : "",
    e.installUrl ? "[Install bot](" + e.installUrl + ")" : "",
    e.directoryUrl ? "[Directory](" + e.directoryUrl + ")" : "",
    e.installCommand ? "Install: `" + e.installCommand + "`" : "",
  ].filter(Boolean).join("\n")).join("\n\n");
  return "# " + catalogNames[kind] + " — Akash Panchal\n\nCanonical page: " + url + "/" + kind + "\n\n" +
    (kind === "bots" ? "Planned and testing entries are not published or installable yet.\n\n" : "") + lines + "\n";
}

export function catalogMarkdownResponse(kind: CatalogKind) {
  return new Response(buildCatalogMarkdown(kind), { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
    Link: "<" + url + "/" + kind + '>; rel="canonical"',
  } });
}

export function buildPublicCatalog() {
  return {
    version: 1, author: "Akash Panchal", homepage: url + "/", profile: url + "/profile.json",
    llms_txt: url + "/llms.txt",
    work_with_me: { url: url + "/work-with-me", markdown: url + "/work-with-me.md" },
    catalogs: (["bots", "skills", "projects"] as const).map(kind => ({ kind, name: catalogNames[kind], url: url + "/" + kind, markdown: url + "/" + kind + ".md", entries: catalogEntries[kind] })),
  };
}

export function collectionSchema(kind: CatalogKind) {
  return {
    "@context": "https://schema.org", "@type": "CollectionPage", "@id": url + "/" + kind + "#collection", url: url + "/" + kind,
    name: catalogNames[kind], isPartOf: { "@id": url + "/#website" }, author: { "@id": url + "/#person" },
    mainEntity: { "@type": "ItemList", itemListElement: catalogEntries[kind].map((e, index) => ({
      "@type": "ListItem", position: index + 1, item: {
        "@type": kind === "skills" ? "SoftwareSourceCode" : "CreativeWork", name: e.name, url: e.url,
        description: e.description + (e.status && kind === "bots" ? " Release status: " + e.status + "." : ""),
        ...(kind === "skills" && e.source ? { codeRepository: e.source } : {}),
        author: { "@id": url + "/#person" },
      },
    })) },
  };
}
