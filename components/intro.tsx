import Image from "next/image";
import HarnessLab from "./harness-lab";
import BotNote from "./bot-note";

export default function Intro() {
  return <section id="home" className="signal-home">
    <header className="signal-mast">
      <a href="#home" className="signal-signature"><Image src="/akash-headshot-tshirt.jpg" width={32} height={32} alt="" />Akash Panchal</a>
      <nav aria-label="Portfolio"><a href="#projects">Work</a><a href="#blog">Writing</a><a href="#contact">Contact</a></nav>
    </header>
    <div className="signal-bio">
      <div><p className="bio-role">AI systems engineer · Salesforce</p><h1>I build the harness<br />behind AI agents.</h1></div>
      <div className="bio-copy"><p>I lead the agent runtime for Salesforce Marketing Cloud Content Studio. I work on how agents choose models, load skills, use tools, and verify what they did.</p>
      <div className="signal-links"><a href="#projects">Explore my work</a><a href="/CV.pdf">View CV</a></div></div>
    </div>
    <HarnessLab />
    <BotNote />
  </section>;
}
