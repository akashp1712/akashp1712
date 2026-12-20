import { pageMetadata, breadcrumb } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { collectionSchema } from "@/lib/publication-discovery";
import DirectoryCatalog from "@/components/directory-catalog";
import { BotMark } from "@/components/studio-marks";
import { profile } from "@/lib/profile";

export const metadata = pageMetadata("bots", "/bots", "Motion Studio · Bot lab", "Motion Studio is a planned bot for turning YouTube scripts into animated explainers with editable source files. Explore the workflow and VibeFrames.", "/bots.md");

export default function BotsPage() {
  return <main className="publication-page studio-catalog-page">
      <JsonLd data={collectionSchema("bots")} />
      <JsonLd data={breadcrumb("Bots", "/bots")} />
    <header className="studio-catalog-hero">
      <p className="studio-eyebrow studio-eyebrow-mark"><BotMark compact /> The bot lab</p>
      <h1 className="studio-headline"><span className="studio-line"><span>Animation you can edit.</span></span></h1>
      <p className="studio-lede">I’m planning Motion Studio for creators who want to change a line of narration, retime a scene or swap a visual without starting over.</p>
      <div className="studio-actions"><a href={profile.representations.x} className="studio-pill studio-pill-primary">Follow releases on X ↗</a><a href={profile.representations.linkedin} className="studio-pill">LinkedIn ↗</a></div>
    </header>
    <DirectoryCatalog mode="bots" />
    <aside className="publication-endnote"><h2>Have a workflow worth automating?</h2><p>I'm interested in repeatable tasks with useful, verifiable outcomes.</p><a href="/#contact">Get in touch ↗</a></aside>
  </main>;
}
