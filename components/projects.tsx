import Link from "next/link";
import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
  const ordered = [...projectsData].sort((a, b) => Number(b.title === "VibeFrames") - Number(a.title === "VibeFrames"));
  return <section id="projects" className="home-col studio-section studio-projects">
    <div className="studio-section-head"><h2>Selected work</h2><Link href="/projects">All projects ↗</Link></div>
    <div className="studio-project-grid">{ordered.slice(0, 2).map(project => <Project key={project.title} {...project} />)}</div>
  </section>;
}
