import type { Metadata } from "next";
import { botPublications } from "@/lib/publications";
import { siteConfig } from "@/lib/site";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Bots",
  description: "Specialized agent teammates being built by Akash Panchal, with transparent release status and links when published.",
  alternates: { canonical: siteConfig.url + "/bots" },
  openGraph: {
    title: "Bots | Akash Panchal",
    description: "Agent teammates for creators, founders, small businesses and developers.",
    url: siteConfig.url + "/bots",
  },
};

export default function BotsPage() {
  const published = botPublications.filter(bot => bot.status === "published" && bot.installUrl);
  const lab = botPublications.filter(bot => bot.status !== "published" || !bot.installUrl);
  const renderCard = (bot: (typeof botPublications)[number]) => (
    <article className="publication-card" key={bot.slug} id={bot.slug}>
      <div className="publication-card-top">
        <p className="publication-eyebrow">{bot.category}</p>
        <span className="publication-status">{bot.status === "published" && bot.installUrl ? "Published" : bot.status === "testing" ? "Testing" : "Planned"}</span>
      </div>
      <h2>{bot.name}</h2>
      <p className="publication-summary">{bot.description}</p>
      <dl className="publication-io">
        <div><dt>Input</dt><dd>{bot.input}</dd></div>
        <div><dt>{bot.status === "published" && bot.installUrl ? "Output" : "Intended output"}</dt><dd>{bot.output}</dd></div>
      </dl>
      <p>Built on: {bot.foundation.href ? <a className="publication-inline-link" href={bot.foundation.href}>{bot.foundation.label}</a> : bot.foundation.label}</p>
      <div className="publication-actions">
        {bot.status === "published" && bot.installUrl && <a href={bot.installUrl}>Install bot ↗</a>}
        {bot.status === "published" && bot.directoryUrl && <a href={bot.directoryUrl}>Directory ↗</a>}
        <a href={"/bots#" + bot.slug}>Permalink</a>
      </div>
    </article>
  );
  return (
    <main className="publication-page">
      <header className="publication-heading">
        <p className="publication-eyebrow">Agent experiments / Bots</p>
        <h1>Teammates for real work.</h1>
        <p>Specialized bots that turn repeatable workflows into useful outcomes. I’m starting with creative production and the everyday work of small businesses.</p>
        <div className="publication-actions">
          <a href={profile.representations.x}>Follow on X ↗</a>
          <a href={profile.representations.linkedin}>Follow on LinkedIn ↗</a>
        </div>
      </header>
      {published.length > 0 && <section aria-label="Published bots"><h2 className="publication-section-title">Available now</h2><div className="publication-grid">{published.map(renderCard)}</div></section>}
      <section aria-label="Bot previews">
        <h2 className="publication-section-title">In the lab</h2>
        <p className="publication-section-copy">These are planned experiments, not installable bots yet. Release links will appear here after testing and publication.</p>
        <div className="publication-grid">{lab.map(renderCard)}</div>
      </section>
      <aside className="publication-endnote">
        <h2>Have a workflow worth automating?</h2>
        <p>I’m interested in repeatable tasks where a specialized teammate can deliver a useful, verifiable result.</p>
        <a href="/#contact">Get in touch</a>
      </aside>
    </main>
  );
}
