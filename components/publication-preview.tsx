import Link from "next/link";
import InteractiveIcon from "./interactive-icon";
import { BotMark, ClaudeMark } from "./studio-marks";
import { botPublications, publishedSkills } from "@/lib/publications";

export default function PublicationPreview() {
  const featuredBot = botPublications.length === 1 ? botPublications[0] : undefined;
  return <section className="home-col studio-section" id="bots" aria-labelledby="publication-heading">
    <div className="studio-section-head"><h2 id="publication-heading">Built to share</h2><span>Tools for other builders</span></div>
    <div className="studio-library">
      <Link href="/bots" className="studio-library-card"><BotMark /><div><h3>{featuredBot?.name ?? "Bots"}</h3><p>{featuredBot ? `${featuredBot.description} (${featuredBot.status})` : `${botPublications.length} experiments in the lab, with release status and workflows.`}</p></div><InteractiveIcon name="external" className="studio-library-arrow" size={19} /></Link>
      <Link href="/skills" className="studio-library-card"><ClaudeMark /><div><h3>Agent skills</h3><p>{publishedSkills.length} open-source skills, ready to explore and install.</p></div><InteractiveIcon name="external" className="studio-library-arrow" size={19} /></Link>
    </div>
  </section>;
}
