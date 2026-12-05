import type { projectsData } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";

type ProjectProps = (typeof projectsData)[number];

export default function Project(project: ProjectProps) {
  const { title, description, contribution, hyperlink, tags, imageUrl } = project;
  return <article className="folio-project">
    <div className="folio-project-copy">
      <h3><a href={hyperlink}>{title}</a></h3>
      <p>{description} {contribution.lead}{contribution.focus} {contribution.detail}</p>
      <p className="folio-stack">{tags.join(" · ")}</p>
      <div className="folio-links">
        {title === "Evercall" && <Link href="/building-evercall">Case study</Link>}
        {"source" in project && <a href={project.source}>View source</a>}
        <a href={hyperlink}>Visit {title}</a>
      </div>
    </div>
    <a href={hyperlink} className="folio-project-image" aria-label={`Explore ${title}`}>
      <Image src={imageUrl} width={960} height={570} sizes="(max-width: 650px) 90vw, 480px" alt={"imageAlt" in project ? project.imageAlt : `${title} product screenshot`} />
    </a>
  </article>;
}
