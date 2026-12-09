import JsonLd from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import PublicationPreview from "@/components/publication-preview";
import "./portfolio.css";
import Writing from "@/components/writing";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export const metadata = pageMetadata("home", "/", siteConfig.name, siteConfig.description, "/about.md");

export default function Home() {
  return (
    <main className="portfolio studio-home flex flex-col items-center">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", "@id": siteConfig.url + "/#profile", url: siteConfig.url + "/", name: siteConfig.name, mainEntity: { "@id": siteConfig.url + "/#person" }, isPartOf: { "@id": siteConfig.url + "/#website" } }} />
      <Intro />
      <Projects />
      <PublicationPreview />
      <Experience />
      <Writing />

      <Skills />
      <section className="home-col notebook-cards" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <div className="degree-grid">
          {[
            ["Master’s degree in Computer Science", "Nirma University", "Ahmedabad", "2014–2016"],
            ["Bachelor of Engineering in Computer Science", "NSIT", "Jetalpur, Ahmedabad", "2009–2013"],
          ].map(([degree, school, location, dates]) => (
            <article className="degree-card" key={school}>
              <p className="degree-dates">{dates}</p>
              <h3>{degree}</h3>
              <p>{school} · {location}</p>
            </article>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  );
}
