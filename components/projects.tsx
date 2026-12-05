import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
  const ordered = [...projectsData].sort((a, b) => Number(b.title === "VibeFrames") - Number(a.title === "VibeFrames"));
  return <section id="projects" className="home-col profile-projects">
    <h2>Independent projects</h2>
    <div className="folio-projects">{ordered.slice(0, 2).map(project => <Project key={project.title} {...project} />)}</div>
    <details className="project-index">
      <summary>More projects <span>{ordered.slice(2).map(project => project.title).join(" · ")}</span></summary>
      <div className="folio-projects">{ordered.slice(2).map(project => <Project key={project.title} {...project} />)}</div>
    </details>
  </section>;
}
