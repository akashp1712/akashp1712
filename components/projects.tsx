import { projectsData } from "@/lib/data";
import Project from "./project";

export default function Projects() {
  const ordered = [...projectsData].sort((a, b) => Number(b.title === "VibeFrames") - Number(a.title === "VibeFrames"));
  return <section id="projects" className="home-col profile-projects">
    <h2>Independent projects</h2>
    <div className="folio-projects">{ordered.map(project => <Project key={project.title} {...project} />)}</div>
  </section>;
}
