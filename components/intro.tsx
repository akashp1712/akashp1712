import Image from "next/image";
import Link from "next/link";
import { InteractiveHoverLink } from "./vendor/magicui/interactive-hover-link";
import InteractiveIcon from "./interactive-icon";
import SocialLinks from "./social-links";

export default function Intro() {
  return (
    <section id="home" className="studio-hero">
      <div className="studio-identity studio-enter" style={{ animationDelay: "0ms" }}>
        <Image src="/akash-graphite.webp" width={44} height={44} className="studio-avatar" priority alt="" />
        <span>Akash Panchal</span><span className="studio-identity-divider" aria-hidden="true" /><span className="studio-muted">Engineer &amp; founder</span>
      </div>
      <h1 className="studio-headline">
        <span className="studio-line"><span>Building useful</span></span>{" "}
        <span className="studio-line"><span>AI systems.</span></span>
      </h1>
      <p className="studio-lede studio-enter" style={{ animationDelay: "120ms" }}>At Salesforce, I work on the agent runtime for Marketing Cloud Content Studio. Independently, I build voice AI products, personal agents and open-source tools.</p>
      <div className="studio-actions studio-enter" style={{ animationDelay: "180ms" }}>
        <InteractiveHoverLink href="/work-with-me" label="Work with me" />
        <Link href="/projects" className="studio-pill"><InteractiveIcon name="projects" size={17} />Explore my work</Link>
      </div>
      <div className="studio-credentials studio-enter" style={{ animationDelay: "230ms" }}>
        <span>Salesforce · Previously Amazon &amp; McAfee</span>
        <SocialLinks labels />
      </div>
    </section>
  );
}
