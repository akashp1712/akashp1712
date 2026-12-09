import Link from "next/link";
import SocialLinks from "./social-links";

export default function Footer() {
  return <footer className="studio-footer">
    <div className="studio-footer-main">
      <div>
        <Link href="/" className="studio-footer-name">Akash Panchal.</Link>
        <p>AI systems engineer &amp; independent founder.</p>
        <SocialLinks labels />
      </div>
      <nav aria-label="Explore portfolio" className="studio-footer-nav">
        <Link href="/projects">Projects</Link><Link href="/bots">Bots</Link><Link href="/skills">Agent skills</Link>
        <Link href="/articles">Articles</Link><Link href="/tutorials">Tutorials</Link><Link href="/#contact">Contact</Link>
      </nav>
    </div>
    <div className="studio-footer-bottom">
      <small>© {new Date().getFullYear()} Akash Panchal</small>
      <details className="studio-agent-disclosure"><summary>For agents &amp; developers</summary>
        <nav aria-label="Machine-readable resources">
          <a href="/about.md">About Markdown</a><a href="/profile.json">Profile JSON</a>
          <a href="/llms.txt">llms.txt</a><a href="/catalog.json">Catalog JSON</a><a href="/rss.xml">RSS</a>
        </nav>
      </details>
    </div>
  </footer>;
}
