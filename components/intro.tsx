import { FiActivity, FiFileText } from "react-icons/fi";
import HarnessLab from "./harness-lab";
import BotNote from "./bot-note";
import Image from "next/image";

export default function Intro() {
  return (
    <section id="home" className="signal-home">
      <header className="signal-mast">
        <a href="#home" className="signal-signature"><FiActivity aria-hidden /> Akash Panchal</a>
        <nav aria-label="Quick links"><a href="#projects">Work</a><a href="#blog">Writing</a><a href="#contact">Contact</a></nav>
      </header>
      <div className="signal-spread">
        <div className="signal-bio">
          <div className="signal-byline"><Image src="/akash-headshot-tshirt.jpg" width="38" height="38" alt="" />AI systems engineer at Salesforce</div>
          <h1>I build the<br /><em>harness</em> behind<br />AI agents.</h1>
          <p>At Salesforce, I lead the agent runtime for Marketing Cloud Content Studio. My work spans intelligent model routing, skills, tools, memory, and the evals that tell me when a run went wrong.</p>
          <div className="signal-links"><a href="#projects">Explore my work</a><a href="/CV.pdf"><FiFileText aria-hidden /> View CV</a></div>
          <small>Open to agent engineering and AI platform roles.</small>
        </div>
        <HarnessLab />
      </div>
      <BotNote />
    </section>
  );
}
