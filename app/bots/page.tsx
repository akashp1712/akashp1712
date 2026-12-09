import type { Metadata } from "next";
import DirectoryCatalog from "@/components/directory-catalog";
import { BotMark } from "@/components/studio-marks";
import { siteConfig } from "@/lib/site";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Bots",
  description: "Specialized agent teammates being built by Akash Panchal, with transparent release status and links when published.",
  alternates: { canonical: siteConfig.url + "/bots" },
  openGraph: { title: "Bots | Akash Panchal", description: "Agent teammates for creators, founders, small businesses and developers.", url: siteConfig.url + "/bots" },
};

export default function BotsPage() {
  return <main className="publication-page studio-catalog-page">
    <header className="studio-catalog-hero">
      <p className="studio-eyebrow studio-eyebrow-mark"><BotMark compact /> The bot lab</p>
      <h1 className="studio-headline"><span className="studio-line"><span>Teammates for real work.</span></span></h1>
      <p className="studio-lede">Specialized AI agents for creators, developers and small businesses. Planned experiments are labeled until they're ready to install.</p>
      <div className="studio-actions"><a href={profile.representations.x} className="studio-pill studio-pill-primary">Follow releases on X ↗</a><a href={profile.representations.linkedin} className="studio-pill">LinkedIn ↗</a></div>
    </header>
    <DirectoryCatalog mode="bots" />
    <aside className="publication-endnote"><h2>Have a workflow worth automating?</h2><p>I'm interested in repeatable tasks with useful, verifiable outcomes.</p><a href="/#contact">Get in touch ↗</a></aside>
  </main>;
}
