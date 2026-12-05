import Image from "next/image";

export default function Intro() {
  return <section id="home" className="signal-home">
    <nav className="folio-nav" aria-label="Portfolio">
      <a href="#home" className="folio-mark" aria-label="Akash Panchal, introduction">ap.</a>
      <div><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#blog">Writing</a><a href="#contact">Contact</a></div>
    </nav>
    <header className="folio-intro">
      <div className="folio-portrait"><Image src="/akash-headshot-tshirt.jpg" width={200} height={200} sizes="(max-width: 650px) 84px, 180px" priority alt="Akash Panchal" /></div>
      <div className="folio-author"><h1>Akash Panchal</h1><p className="folio-role">AI agent engineer at Salesforce</p>
      <p className="folio-summary">I lead development of the agent runtime for Marketing Cloud Content Studio. My focus is how agents choose models, load skills, call tools, and check their work with evals.</p>
      <div className="folio-links"><a href="/CV.pdf">View CV</a><a href="#contact">Get in touch</a><a href="https://github.com/akashp1712">GitHub</a></div></div>
    </header>
    <div className="folio-outcome"><strong>Inside the agent harness</strong><p>I designed the Mastra runtime behind Content Studio. It tracks each conversation, carries memory across turns, and gives the agent access to skills, tools, and human review.</p></div>
    <div className="folio-record"><span>Previously</span><b>Amazon</b><b>McAfee</b><b>Broadcom</b><a href="#experience">Career history</a></div>
  </section>;
}
