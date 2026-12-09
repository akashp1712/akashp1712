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
    <main className="publication-page">
      <header className="publication-heading">
        <p className="publication-eyebrow">Independent work</p>
        <h1>Products, systems, and experiments.</h1>
        <p>What I build outside my day job, from agentic video workspaces to voice AI and open-source developer tools.</p>
        <div className="publication-actions"><a href="https://github.com/akashp1712">GitHub ↗</a><a href="/#experience">Professional experience</a></div>
      </header>
      <div className="folio-projects publication-projects">{ordered.map(project => <Project key={project.title} {...project} />)}</div>
    </main>
  );
}
