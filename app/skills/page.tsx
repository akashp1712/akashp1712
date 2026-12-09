import { pageMetadata, breadcrumb } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { collectionSchema } from "@/lib/publication-discovery";
import DirectoryCatalog from "@/components/directory-catalog";
import { ClaudeMark } from "@/components/studio-marks";
import { skillsRepository, skillsDirectory } from "@/lib/publications";

export const metadata = pageMetadata("skills", "/skills", "Open-source agent skills", "Install reusable agent skills by Akash Panchal for engineering, creative workflows, writing and learning, with source code and commands.", "/skills.md");

export default function SkillsPage() {
  return <main className="publication-page studio-catalog-page">
      <JsonLd data={collectionSchema("skills")} />
      <JsonLd data={breadcrumb("Skills", "/skills")} />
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
