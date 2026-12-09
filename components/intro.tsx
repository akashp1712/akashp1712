import Image from "next/image";
import Link from "next/link";
import { FiFileText, FiGithub } from "react-icons/fi";

export default function Intro() {
  return <section id="home" className="signal-home notebook">
    <header className="notebook-spread">
      <div className="notebook-copy">
        <p className="notebook-role">AI systems engineer · Independent builder</p>
        <h1>I build the harness<br />behind <mark>AI agents.</mark></h1>
        <p>I’m Akash. At Salesforce, I designed the Mastra runtime for Marketing Cloud Content Studio. It gives agents memory, skills, tools, and a way to bring a human into the loop.</p>
        <p>Outside work, I build AI-native products and share the bots, open-source skills, and engineering lessons behind them.</p>
        <div className="notebook-links"><a href="#projects">Explore my work</a><a href="/CV.pdf"><FiFileText aria-hidden />View CV</a><a href="https://github.com/akashp1712"><FiGithub aria-hidden />GitHub</a></div>
      </div>
      <Image className="notebook-portrait" src="/akash-graphite.webp" width={840} height={1050} sizes="(max-width: 700px) 125px, (max-width: 1400px) 42vw, 560px" priority alt="Graphite portrait of Akash Panchal" />
    </header>
    <div className="folio-record"><span>Engineering note</span><Link href="/articles/two-agent-harnesses">Two agent harnesses: Mastra and LangChain</Link></div>
  </section>;
}
