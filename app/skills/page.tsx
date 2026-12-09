import type { Metadata } from "next";
import CopyInstallCommand from "@/components/copy-install-command";
import { publishedSkills, skillInstallCommand, skillsRepository, skillsDirectory } from "@/lib/publications";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agent skills",
  description: "Open-source agent skills by Akash Panchal, with source code and installation commands.",
  alternates: { canonical: siteConfig.url + "/skills" },
  openGraph: {
    title: "Agent skills | Akash Panchal",
    description: "Reusable workflows for agent context, software engineering, writing and learning.",
    url: siteConfig.url + "/skills",
  },
};

export default function SkillsPage() {
  return (
    <main className="publication-page">
      <header className="publication-heading">
        <p className="publication-eyebrow">Open source / Agent skills</p>
        <h1>Useful skills for working with agents.</h1>
        <p>Reusable workflows extracted from real engineering and creative work. Read the source, install a skill, or adapt it to your own workflow.</p>
        <div className="publication-actions">
          <a href={skillsRepository}>Browse GitHub <span aria-hidden="true">↗</span></a>
          <a href={skillsDirectory}>View on skills.sh <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <section aria-label="Skill catalog" className="publication-grid">
        {publishedSkills.map(skill => (
          <article className="publication-card" key={skill.name} id={skill.name}>
            <p className="publication-eyebrow">{skill.category}</p>
            <h2>{skill.name}</h2>
            <p className="publication-summary">{skill.description}</p>
            <p>{skill.detail}</p>
            <CopyInstallCommand command={skillInstallCommand(skill.name)} />
            <div className="publication-actions">
              <a href={skillsRepository + "/tree/HEAD/" + skill.name}>Source <span aria-hidden="true">↗</span></a>
              <a href={"/skills#" + skill.name}>Permalink</a>
            </div>
          </article>
        ))}
      </section>
      <aside className="publication-endnote">
        <h2>Help improve the collection.</h2>
        <p>Open an issue or pull request with a reproducible example or an improvement. Review any skill and its permissions before installing it.</p>
        <a href={skillsRepository + "/issues"}>Discuss on GitHub ↗</a>
      </aside>
    </main>
  );
}
