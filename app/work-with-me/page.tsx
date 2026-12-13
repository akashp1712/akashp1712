import Link from "next/link";
import Image from "next/image";
import WorkShowcase from "@/components/work-showcase";
import EngineeringMicroDemo from "@/components/engineering-micro-demos";
import { publishedSkills } from "@/lib/publications";
import { profile } from "@/lib/profile";
import { FiActivity, FiArrowRight, FiLayers, FiMail, FiMic, FiShuffle, FiTool } from "react-icons/fi";
import InteractiveIcon from "@/components/interactive-icon";
import JsonLd from "@/components/json-ld";
import { engagement, engineeringServices, engagementSteps, projectInquiry, servicesStructuredData } from "@/lib/services";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import styles from "@/components/work-with-me.module.css";

export const metadata = pageMetadata("work", engagement.path, engagement.title, engagement.description, "/work-with-me.md");

const serviceMarks = {
  voice: { Icon: FiMic },
  harness: { Icon: FiLayers },
  context: { Icon: FiActivity },
  tools: { Icon: FiTool },
  routing: { Icon: FiShuffle },
} as const;

export default function WorkWithMePage() {
  return (
    <main className={"publication-page studio-catalog-page " + styles.page}>
      <JsonLd data={servicesStructuredData()} />
      <JsonLd data={breadcrumb("Work with me", engagement.path)} />
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Independent AI engineering</p>
          <h1>Make your agents work better.</h1>
          <p className={styles.lede}>I help product teams and agencies build dependable AI agents, improve existing runtimes and turn expensive workflows into measurable engineering outcomes.</p>
          <div className={styles.actions}>
            <a href="#project-inquiry" className="studio-pill studio-pill-primary">
              Discuss a project <InteractiveIcon name="contact" size={17} />
            </a>
            <Link href="/projects" className="studio-pill">
              See my work <InteractiveIcon name="projects" size={17} />
            </Link>
          </div>
          <p className={styles.heroFoot}>Project-based engagements · Independent of my employer</p>
        </div>
        <WorkShowcase />
      </header>

      <section className={styles.facts} aria-label="Engineering background">
        <div><strong>{profile.yearsExperience}+</strong><span>Years in software engineering</span></div>
        <div><strong>{String(engineeringServices.length).padStart(2, "0")}</strong><span>Specialist service areas</span></div>
        <div><strong>{publishedSkills.length}</strong><span>Open-source agent skills</span></div>
        <div className={styles.factStack}><span>Working with</span><div>{[
          ["/tool-icons/livekit.svg","LiveKit"], ["/tool-icons/mastra.svg","Mastra"], ["/tool-icons/typescript.svg","TypeScript"], ["/tool-icons/python.svg","Python"],
        ].map(([src,alt]) => <span key={src} title={alt}><Image src={src} alt={alt} width={23} height={23} /></span>)}</div></div>
      </section>
      <section className={styles.section} aria-labelledby="services-heading">
        <div className={styles.sectionHead}>
          <div><p className={styles.eyebrow}>What we can work on</p><h2 id="services-heading">Five ways I can help.</h2></div>
          <p>Explore each capability through a small interactive example. All samples are illustrative, not client benchmarks.</p>
        </div>
        <div className={styles.services}>
          {engineeringServices.map((service, index) => {
            const { Icon } = serviceMarks[service.id];
            return (
              <article className={styles.serviceRow} id={service.id} key={service.id}>
                <div className={styles.serviceCopy}>
                  <div className={styles.serviceIndex}><div className={styles.serviceIcon} aria-hidden="true"><Icon /></div><span>0{index + 1} / 0{engineeringServices.length}</span></div>
                  <h3>{service.title}</h3>
                  <p>{service.problem}</p>
                  <div className={styles.toolTags}>{service.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                  <Link href={service.evidence.href} className={styles.evidenceLink}>
                    Related work: {service.evidence.label} <InteractiveIcon name="external" size={14} />
                  </Link>
                  <div className={styles.deliverable}>
                    <p className={styles.eyebrow}>Example deliverable</p>
                    <p>{service.deliverable}</p>
                    <a className={styles.textAction} href={projectInquiry(service.title)}>Discuss this <FiArrowRight aria-hidden="true" /></a>
                  </div>
                </div>
                <div className={styles.demoStage}><EngineeringMicroDemo kind={service.id} /></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.engagementSection} aria-labelledby="engagement-heading">
        <div>
          <p className={styles.eyebrow}>How I work</p>
          <h2 id="engagement-heading">Small scope. Serious engineering.</h2>
          <p>{engagement.audience}</p>
          <p>We agree on scope, deliverables and acceptance criteria before the work starts. Communication is async-first, with scheduled calls when needed. Every engagement is subject to availability and conflict review.</p>
        </div>
        <ol className={styles.engagementTimeline}>
          {engagementSteps.map((step, index) => <li key={step.title}><span className={styles.stepNumber}>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div></li>)}
        </ol>
      </section>

      <section className={styles.proof} aria-labelledby="proof-heading">
        <div className={styles.sectionHead}><div><p className={styles.eyebrow}>Evidence, not promises</p><h2 id="proof-heading">See the systems I’ve built.</h2></div><Link href="/projects" className={styles.textAction}>All projects <InteractiveIcon name="external" size={17} /></Link></div>
        <p>These independent products and open-source resources demonstrate my engineering approach, not past consulting engagements or guaranteed client results.</p>
        <div className={styles.proofGrid}>
          {[
            { name: "Evercall", category: "Real-time voice", href: "/building-evercall", copy: "Call handling and reliable owner handoff.", image: "/evercall.png" },
            { name: "VibeFrames", category: "Agent harness", href: "/projects#vibeframes", copy: "Typed tools and editable agent-generated artifacts.", image: "/vibeframes.png" },
            { name: "OneCue", category: "Context engineering", href: "/projects#onecue", copy: "Decision memory for coding agents.", image: "/oncecue.png" },
            { name: "AI SDK Patterns", category: "Open source", href: "/projects#ai-sdk-patterns", copy: "Reusable patterns for building AI applications.", image: "/api-sdk-patterns.png" },
          ].map(item => (
            <Link className={styles.proofLink} href={item.href} key={item.name}>
              <div className={styles.proofImage}><Image src={item.image} alt={item.name + " product screenshot"} fill sizes="(max-width: 440px) 90vw, (max-width: 800px) 45vw, 490px" /></div><div className={styles.proofCopy}><p>{item.category}</p><h3>{item.name}<InteractiveIcon name="external" size={16} /></h3><span>{item.copy}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.inquiry} id="project-inquiry" aria-labelledby="inquiry-heading">
        <div>
          <p className={styles.eyebrow}>Start a conversation</p>
          <h2 id="inquiry-heading">Tell me what you’re building.</h2>
          <p>Share the workflow, current stack, target outcome and preferred timeline. I’ll assess the fit and propose a scope if it makes sense.</p>
        </div>
        <div className={styles.inquiryActions}>
          <a className="studio-pill studio-pill-primary" href={projectInquiry()}><FiMail aria-hidden="true" /> Email me about a project</a>
          <a href="https://www.linkedin.com/in/akashp1712" className={styles.textAction}>Connect on LinkedIn <InteractiveIcon name="external" size={16} /></a>
          <a className={styles.email} href={"mailto:" + engagement.email}>{engagement.email}</a>
        </div>
      </section>
    </main>
  );
}
