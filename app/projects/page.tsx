import type { Metadata } from "next";
import Project from "@/components/project";
import { projectsData } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import "../portfolio.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Independent products and open-source engineering by Akash Panchal.",
  alternates: { canonical: siteConfig.url + "/projects" },
  openGraph: { title: "Projects | Akash Panchal", description: "Agentic products, voice AI and open-source engineering.", url: siteConfig.url + "/projects" },
};

export default function ProjectsPage() {
  const ordered = [...projectsData].sort((a, b) => Number(b.title === "VibeFrames") - Number(a.title === "VibeFrames"));
  return (
    <main className="publication-page studio-catalog-page">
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
