import JsonLd from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import PublicationPreview from "@/components/publication-preview";
import "./portfolio.css";
import WorkInvite from "@/components/work-invite";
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
      <WorkInvite />
      <PublicationPreview />
      <Experience />
      <Writing />

      <Skills />
      <section className="home-col studio-education" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <ul className="studio-education-list">
          {[
            ["Nirma University", "Master’s degree in Computer Science", "Ahmedabad", "2014–2016"],
            ["NSIT", "Bachelor of Engineering in Computer Science", "Jetalpur, Ahmedabad", "2009–2013"],
          ].map(([school, degree, location, dates]) => (
            <li className="studio-education-row" key={school}>
              <div>
                <h3>{school}</h3>
                <p>{degree}</p>
                <p className="studio-education-location">{location}</p>
              </div>
              <span className="studio-education-years">{dates}</span>
            </li>
          ))}
        </ul>
      </section>
      <Contact />
    </main>
  );
}
