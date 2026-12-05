import Image from "next/image";
import Link from "next/link";

export default function Intro() {
  return <section id="home" className="signal-home notebook">
    <nav className="folio-nav" aria-label="Portfolio">
      <a href="#home" className="notebook-sign">Akash Panchal</a>
      <div><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#blog">Notes</a><a href="#contact">Contact</a></div>
    </nav>
    <header className="notebook-spread">
      <div className="notebook-copy">
        <p className="notebook-role">AI systems engineer · Salesforce</p>
        <h1>I build the harness<br />behind <mark>AI agents.</mark></h1>
        <p>I’m Akash. At Salesforce, I designed the Mastra runtime for Marketing Cloud Content Studio. It gives agents memory, skills, tools, and a way to bring a human into the loop.</p>
        <p>My work spans model routing, tool execution, and the evals that tell us when a run needs another look.</p>
        <div className="notebook-links"><a href="#projects">Explore my work</a><a href="/CV.pdf">View CV</a><a href="https://github.com/akashp1712">GitHub</a></div>
      </div>
      <Image className="notebook-portrait" src="/akash-graphite.webp" width={840} height={1050} sizes="(max-width: 700px) 125px, 420px" priority alt="Graphite portrait of Akash Panchal" />
    </header>
    <div className="folio-record"><span>Engineering note</span><Link href="/articles/two-agent-harnesses">Two agent harnesses: Mastra and LangChain</Link></div>
  </section>;
}
