import Link from "next/link";
import { botPublications, publishedSkills } from "@/lib/publications";

export default function PublicationPreview() {
  return (
    <section className="home-col notebook-cards" id="bots" aria-labelledby="publication-heading">
      <h2 id="publication-heading">Bots & open-source skills</h2>
      <p className="publication-section-copy">I turn the workflows behind my products into reusable tools for other builders.</p>
      <div className="publication-grid publication-grid-preview">
        <article className="publication-card">
          <p className="publication-eyebrow">Agent teammates / In development</p>
          <h3>Bots</h3>
          <p>{botPublications.slice(0, 3).map(bot => bot.name).join(" · ")}</p>
          <div className="publication-actions"><Link href="/bots">Explore the bot lab</Link></div>
        </article>
        <article className="publication-card">
          <p className="publication-eyebrow">Open source / Available</p>
          <h3>Agent skills</h3>
          <p>{publishedSkills.length} skills for agents, developers and creators. Source code and installation commands.</p>
          <div className="publication-actions"><Link href="/skills">Browse and install skills</Link></div>
        </article>
      </div>
    </section>
  );
}
