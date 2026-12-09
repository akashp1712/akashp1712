import type { projectsData } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";
import InteractiveIcon from "./interactive-icon";
import { BlurFade } from "./vendor/magicui/blur-fade";
import { ProjectMark } from "./studio-marks";

type ProjectProps = (typeof projectsData)[number];

export default function Project(project: ProjectProps) {
  const { title, description, contribution, hyperlink, tags, imageUrl } = project;
  return <article className="studio-project" id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}>
    <a href={hyperlink} className="studio-project-media" aria-label={"Explore " + title}>
      <BlurFade className="studio-project-reveal"><Image src={imageUrl} width={960} height={570} sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1080px) calc((100vw - 88px) / 2), 496px" alt={"imageAlt" in project ? project.imageAlt : title + " product screenshot"} /></BlurFade>
      <span className="studio-project-launch" aria-hidden="true"><InteractiveIcon name="external" size={19} /></span>
    </a>
    <div className="studio-project-copy">
      <h3><a className="studio-project-name" href={hyperlink}><ProjectMark name={title} />{title}</a></h3>
      <p>{description}</p>
      <details className="studio-row-details"><summary>Engineering details</summary><div className="studio-detail-content"><p>{contribution.lead.trim()} <strong>{contribution.focus}</strong> {contribution.detail}</p><p className="studio-row-meta">{tags.join(" · ")}</p></div></details>
      <div className="studio-project-links">{title === "Evercall" && <Link href="/building-evercall">Case study <InteractiveIcon name="writing" size={15} /></Link>}{("source" in project) && <a href={project.source}>Source <InteractiveIcon name="external" size={15} /></a>}<a href={hyperlink}>Visit project <InteractiveIcon name="external" size={15} /></a></div>
    </div>
  </article>;
}
