import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { BotMark, ClaudeMark } from "./studio-marks";
import { botPublications, publishedSkills } from "@/lib/publications";

export default function PublicationPreview() {
  return <section className="home-col studio-section" id="bots" aria-labelledby="publication-heading">
    <div className="studio-section-head"><h2 id="publication-heading">Built to share</h2><span>Tools for other builders</span></div>
    <div className="studio-library">
      <Link href="/bots" className="studio-library-card"><BotMark /><div><h3>Bots</h3><p>{botPublications.length} experiments in the lab, with release status and workflows.</p></div><FiArrowUpRight className="studio-library-arrow" aria-hidden /></Link>
      <Link href="/skills" className="studio-library-card"><ClaudeMark /><div><h3>Agent skills</h3><p>{publishedSkills.length} open-source skills, ready to explore and install.</p></div><FiArrowUpRight className="studio-library-arrow" aria-hidden /></Link>
    </div>
  </section>;
}
