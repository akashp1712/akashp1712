import Image from "next/image";
import Link from "next/link";
import {
  FiActivity, FiArrowUpRight, FiChevronDown, FiFileText, FiLayers,
  FiMail, FiMic, FiShuffle, FiTool,
} from "react-icons/fi";
import EngineeringMicroDemo from "@/components/engineering-micro-demos";
import InteractiveIcon from "@/components/interactive-icon";
import JsonLd from "@/components/json-ld";
import { BlurFade } from "@/components/vendor/magicui/blur-fade";
import { profile } from "@/lib/profile";
import { publishedSkills } from "@/lib/publications";
import { engagement, engineeringServices, engagementSteps, projectInquiry, servicesStructuredData } from "@/lib/services";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import styles from "@/components/work-with-me.module.css";

export const metadata = pageMetadata("work", engagement.path, engagement.title, engagement.description, "/work-with-me.md");

const serviceMarks = {
  voice: FiMic, harness: FiLayers, context: FiActivity, tools: FiTool, routing: FiShuffle,
} as const;

const examples = [
  { name: "Evercall", category: "Voice AI", href: "/building-evercall", copy: "Real-time call handling and owner handoff.", image: "/evercall.png" },
  { name: "VibeFrames", category: "Agent harness", href: "/projects#vibeframes", copy: "Typed tools that edit a video composition.", image: "/vibeframes.png" },
  { name: "OneCue", category: "Context engineering", href: "/projects#onecue", copy: "Relevant engineering decisions for coding agents.", image: "/oncecue.png" },
  { name: "AI SDK Patterns", category: "Open source", href: "/projects#ai-sdk-patterns", copy: "Composable patterns for building AI applications.", image: "/api-sdk-patterns.png" },
] as const;

export default function WorkWithMePage() {
  return (
    <main className={"publication-page studio-catalog-page " + styles.page}>
      <JsonLd data={servicesStructuredData()} />
      <JsonLd data={breadcrumb("Work with me", engagement.path)} />

      <header className={styles.intro}>
        <div className={styles.identity}>
          <Image src="/akash-graphite.webp" alt="" width={48} height={48} className={styles.avatar} priority />
          <div><strong>Akash Panchal</strong><span>Engineer &amp; founder</span></div>
        </div>
        <h1>Work with me.</h1>
        <p className={styles.lede}>I take on selected paid AI engineering projects with startups, product teams and agencies. I can help you build an agent, improve the system behind it, or solve a specific reliability or cost problem.</p>
        <p className={styles.credentials}>At Salesforce · Previously Amazon and McAfee</p>
        <div className={styles.actions}>
          <a className="studio-pill studio-pill-primary" href={projectInquiry()}>
            Discuss a project <InteractiveIcon name="contact" size={16} />
          </a>
          <Link className={styles.quietLink} href="/projects">View my projects <FiArrowUpRight aria-hidden /></Link>
        </div>
      </header>

      <div className={styles.credentialsStrip} aria-label="Engineering background">
        <span><strong>{profile.yearsExperience}+</strong> years in engineering</span>
        <span><strong>{publishedSkills.length}</strong> open-source skills</span>
        <div className={styles.stack} aria-label="Technologies I work with">
          {[
            ["/tool-icons/livekit.svg", "LiveKit"],
            ["/tool-icons/mastra.svg", "Mastra"],
            ["/tool-icons/typescript.svg", "TypeScript"],
            ["/tool-icons/python.svg", "Python"],
          ].map(([src, name]) => (
            <span key={src} title={name}><Image src={src} alt={name} width={21} height={21} /></span>
          ))}
        </div>
      </div>

      <section className={styles.section} aria-labelledby="services-heading">
        <div className={styles.sectionHead}>
          <h2 id="services-heading">What I can help with</h2>
          <span>{engineeringServices.length} specialisms</span>
        </div>
        <div className={styles.services}>
          {engineeringServices.map((service) => {
            const Icon = serviceMarks[service.id];
            return (
              <article className={styles.serviceRow} id={service.id} key={service.id}>
                <details className={styles.serviceDetails}>
                  <summary className={styles.serviceSummary}>
                    <span className={styles.serviceIcon}><Icon aria-hidden /></span>
                    <span className={styles.serviceHeading}>
                      <strong>{service.title}</strong>
                      <span>{service.problem}</span>
                    </span>
                    <FiChevronDown className={styles.chevron} aria-hidden />
                  </summary>
                  <div className={styles.serviceContent}>
                    <div className={styles.serviceExplanation}>
                      <h3>What I can deliver</h3>
                      <p>{service.deliverable}</p>
                      <div className={styles.toolTags}>{service.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                      <Link href={service.evidence.href} className={styles.quietLink}>Related work: {service.evidence.label} <FiArrowUpRight aria-hidden /></Link>
                    </div>
                    <div className={styles.micro}>
                      <EngineeringMicroDemo kind={service.id} />
                      <p className={styles.demoCaption}>Illustrative example, not a client result.</p>
                    </div>
                  </div>
                </details>
              </article>
            );
          })}
        </div>
        <p className={styles.sectionNote}>Open a service to see a possible deliverable and a small interactive example.</p>
      </section>

      <section className={styles.section} aria-labelledby="proof-heading">
        <div className={styles.sectionHead}>
          <h2 id="proof-heading">Related work</h2>
          <Link href="/projects" className={styles.quietLink}>All projects <FiArrowUpRight aria-hidden /></Link>
        </div>
        <p className={styles.sectionIntro}>A few independent products and open-source projects that show how I approach these problems.</p>
        <div className={styles.proofList}>
          {examples.map((item, index) => (
            <Link className={styles.proofRow} href={item.href} key={item.name}>
              <BlurFade className={styles.proofImage} delay={Math.min(index * .035, .1)}>
                <Image src={item.image} alt="" fill sizes="(max-width: 520px) 84px, 116px" />
              </BlurFade>
              <div className={styles.proofCopy}>
                <span className={styles.proofCategory}>{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.copy}</p>
              </div>
              <InteractiveIcon className={styles.proofArrow} name="external" size={17} />
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="engagement-heading">
        <div className={styles.sectionHead}><h2 id="engagement-heading">How I work</h2></div>
        <p className={styles.sectionIntro}>Fixed-scope projects, async-first communication and agreed acceptance criteria. I work independently of my employer, subject to availability and conflict review.</p>
        <ol className={styles.engagementTimeline}>
          {engagementSteps.map((step, index) => (
            <li key={step.title}>
              <span className={styles.stepNumber}>0{index + 1}</span>
              <div><h3>{step.title}</h3><p>{step.detail}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.contact} id="project-inquiry" aria-labelledby="inquiry-heading">
        <h2 id="inquiry-heading">Have a project in mind?</h2>
        <p>Send me a brief description of the problem, your stack and the outcome you need. If it’s a good fit, we can discuss the scope.</p>
        <div className={styles.contactLinks}>
          <a href={projectInquiry()} className={styles.contactEmail}><FiMail aria-hidden />{engagement.email}<InteractiveIcon name="external" size={15} /></a>
          <a href="https://www.linkedin.com/in/akashp1712" className={styles.quietLink}>LinkedIn <FiArrowUpRight aria-hidden /></a>
        </div>
      </section>
      <div className={styles.machineLinks}>
        <a href="/work-with-me.md"><FiFileText aria-hidden /> Markdown for agents</a>
        <a href="/profile.json">Profile JSON</a>
      </div>
    </main>
  );
}
