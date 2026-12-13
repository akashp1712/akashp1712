import Link from "next/link";
import SocialLinks from "./social-links";
import InteractiveIcon from "./interactive-icon";
import { FiRss, FiCode } from "react-icons/fi";

export default function Footer() {
  return <footer className="studio-footer studio-footer-compact">
    <div className="studio-footer-main">
      <small>© {new Date().getFullYear()} Akash Panchal</small>
      <SocialLinks labels />
      <nav aria-label="More from Akash" className="studio-footer-nav">
        <Link href="/work-with-me"><InteractiveIcon name="contact" size={15} />Work with me</Link><Link href="/articles"><InteractiveIcon name="writing" size={15} />Articles</Link><Link href="/tutorials"><InteractiveIcon name="tutorials" size={15} />Tutorials</Link><a href="/rss.xml"><FiRss aria-hidden />RSS</a>
      </nav>
    </div>
    <details className="studio-agent-disclosure">
      <summary><FiCode aria-hidden />For agents &amp; developers</summary>
      <nav aria-label="Machine-readable resources">
        <a href="/about.md">About Markdown</a><a href="/profile.json">Profile JSON</a>
        <a href="/llms.txt">llms.txt</a><a href="/catalog.json">Catalog JSON</a>
        <a href="/work-with-me.md">Services Markdown</a><a href="/skills.md">Skills Markdown</a><a href="/bots.md">Bots Markdown</a>
      </nav>
    </details>
  </footer>;
}
