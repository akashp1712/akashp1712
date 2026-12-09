import Link from "next/link";
import SocialLinks from "./social-links";

export default function Footer() {
  return <footer className="studio-footer studio-footer-compact">
    <div className="studio-footer-main">
      <small>© {new Date().getFullYear()} Akash Panchal</small>
      <SocialLinks labels />
      <nav aria-label="More from Akash" className="studio-footer-nav">
        <Link href="/articles">Articles</Link><Link href="/tutorials">Tutorials</Link><a href="/rss.xml">RSS</a>
      </nav>
    </div>
    <details className="studio-agent-disclosure">
      <summary>For agents &amp; developers</summary>
      <nav aria-label="Machine-readable resources">
        <a href="/about.md">About Markdown</a><a href="/profile.json">Profile JSON</a>
        <a href="/llms.txt">llms.txt</a><a href="/catalog.json">Catalog JSON</a>
        <a href="/skills.md">Skills Markdown</a><a href="/bots.md">Bots Markdown</a>
      </nav>
    </details>
  </footer>;
}
