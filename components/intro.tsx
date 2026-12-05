import Image from "next/image";
import Link from "next/link";

export default function Intro() {
  return <section id="home" className="signal-home author-home">
    <nav className="folio-nav" aria-label="Portfolio">
      <a href="#home" className="folio-mark" aria-label="Akash Panchal, introduction">ap.</a>
      <div><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#blog">Writing</a><a href="#contact">Contact</a></div>
    </nav>
    <header className="author-spread">
      <div className="author-main">
        <div className="author-id"><Image src="/akash-headshot-tshirt.jpg" width={60} height={60} priority alt="Akash Panchal" /><p>AI agent engineer<br /><strong>Salesforce</strong></p></div>
        <h1><span>Akash</span> Panchal</h1>
        <p className="author-lead">I build the systems that let AI agents carry work from one turn to the next.</p>
        <p className="author-detail">At Salesforce, I designed the Mastra runtime for Marketing Cloud Content Studio. It gives agents memory, skills, tools, and a way to ask for human review. My work also spans model routing and evals.</p>
        <div className="folio-links"><a href="/CV.pdf">View CV</a><a href="#contact">Get in touch</a><a href="https://github.com/akashp1712">GitHub</a></div>
      </div>
      <Link className="author-note" href="/articles/two-agent-harnesses" aria-label="Read Two Agent Harnesses, a comparison of Mastra and LangChain">
        <div className="note-book" aria-hidden="true"><small>Engineering notes</small><b>Two Agent<br />Harnesses</b><div className="book-tracks"><i/><i/><i/><i/></div><span>Akash Panchal</span></div>
        <span className="note-caption">Mastra and LangChain, in code</span><span className="note-action">Read the note ↗</span>
      </Link>
    </header>
    <div className="folio-record"><span>Previously</span><b>Amazon</b><b>McAfee</b><b>Broadcom</b><a href="#experience">Career history</a></div>
  </section>;
}
