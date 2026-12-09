import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

export default function Intro() {
  return (
    <section id="home" className="studio-hero">
      <div className="studio-identity studio-enter" style={{ animationDelay: "0ms" }}>
        <Image src="/akash-graphite.webp" width={44} height={44} className="studio-avatar" priority alt="" />
        <span>Akash Panchal</span><span className="studio-identity-divider" aria-hidden="true" /><span className="studio-muted">Engineer &amp; founder</span>
      </div>
      <h1 className="studio-headline">
        <span className="studio-line"><span>Building useful</span></span>
        <span className="studio-line"><span>AI systems.</span></span>
      </h1>
      <p className="studio-lede studio-enter" style={{ animationDelay: "120ms" }}>I build agent runtimes, AI-native products and open-source tools. At Salesforce, I work on the harness behind Agentic Content Studio.</p>
      <div className="studio-actions studio-enter" style={{ animationDelay: "180ms" }}>
        <Link href="/projects" className="studio-pill studio-pill-primary">Explore my work <FiArrowUpRight aria-hidden /></Link>
        <a href="/CV.pdf" className="studio-pill">View résumé</a>
      </div>
      <div className="studio-credentials studio-enter" style={{ animationDelay: "230ms" }}>
        <span>Salesforce · Previously Amazon &amp; McAfee</span>
        <span className="studio-socials"><a href="https://github.com/akashp1712" aria-label="GitHub"><FiGithub aria-hidden /></a><a href="https://www.linkedin.com/in/akashp1712" aria-label="LinkedIn"><FiLinkedin aria-hidden /></a><a href="https://twitter.com/akashp1712" aria-label="X"><span aria-hidden>𝕏</span></a></span>
      </div>
    </section>
  );
}
