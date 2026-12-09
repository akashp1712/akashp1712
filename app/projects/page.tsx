import { pageMetadata, breadcrumb } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { collectionSchema } from "@/lib/publication-discovery";
import Project from "@/components/project";
import { projectsData } from "@/lib/data";
import "../portfolio.css";

export const metadata = pageMetadata("projects", "/projects", "Projects & open-source work", "Independent AI-native products, real-time voice systems and open-source engineering projects by Akash Panchal.", "/projects.md");

export default function ProjectsPage() {
  const ordered = [...projectsData].sort((a, b) => Number(b.title === "VibeFrames") - Number(a.title === "VibeFrames"));
  return (
    <main className="publication-page studio-catalog-page">
      <JsonLd data={collectionSchema("projects")} />
      <JsonLd data={breadcrumb("Projects", "/projects")} />
      <header className="studio-catalog-hero">
        <p className="studio-eyebrow">Independent work</p>
        <h1 className="studio-headline"><span className="studio-line"><span>Things I build.</span></span></h1>
        <p className="studio-lede">What I build outside my day job, from agentic video workspaces to voice AI and open-source developer tools.</p>
        <div className="studio-actions"><a className="studio-pill studio-pill-primary" href="https://github.com/akashp1712">GitHub ↗</a><a className="studio-pill" href="/#experience">Professional experience</a></div>
      </header>
      <div className="studio-project-grid">{ordered.map(project => <Project key={project.title} {...project} />)}</div>
    </main>
  );
}
