import Link from "next/link";

export default function Header() {
  return <header className="notebook-header"><nav aria-label="Portfolio">
    <Link className="notebook-brand" href="/">Akash Panchal</Link>
    <div><Link href="/projects">Work</Link><Link href="/bots">Bots</Link><Link href="/skills">Skills</Link><Link href="/articles">Notes</Link><Link href="/#experience">Experience</Link><Link href="/#contact">Contact</Link></div>
  </nav></header>;
}
