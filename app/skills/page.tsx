import type { Metadata } from "next";
import DirectoryCatalog from "@/components/directory-catalog";
import { ClaudeMark } from "@/components/studio-marks";
import { skillsRepository, skillsDirectory } from "@/lib/publications";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agent skills",
  description: "Open-source agent skills by Akash Panchal, with source code and installation commands.",
  alternates: { canonical: siteConfig.url + "/skills" },
  openGraph: { title: "Agent skills | Akash Panchal", description: "Reusable workflows for agent context, software engineering, writing and learning.", url: siteConfig.url + "/skills" },
};

export default function SkillsPage() {
  return <main className="publication-page studio-catalog-page">
    <header className="studio-catalog-hero">
      <p className="studio-eyebrow studio-eyebrow-mark"><ClaudeMark compact /> Open-source library</p>
      <h1 className="studio-headline"><span className="studio-line"><span>Skills for better agents.</span></span></h1>
      <p className="studio-lede">Reusable workflows for engineering, writing and creating. Read the source or install a skill in your own agent.</p>
      <div className="studio-actions"><a href={skillsRepository} className="studio-pill studio-pill-primary">Browse GitHub ↗</a><a href={skillsDirectory} className="studio-pill">skills.sh ↗</a></div>
    </header>
    <DirectoryCatalog mode="skills" />
    <aside className="publication-endnote"><h2>Improve the collection.</h2><p>Contributions are welcome. Review each skill and its permissions before installing.</p><a href={skillsRepository + "/issues"}>Discuss on GitHub ↗</a></aside>
  </main>;
}
