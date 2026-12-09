import PublicationPreview from "@/components/publication-preview";
import "./portfolio.css";
import Writing from "@/components/writing";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

const headline = "Akash Panchal — AI Agent & Harness Engineer";
const summary = "Akash Panchal’s engineering portfolio: agent runtimes, model routing, tools, evals, and the systems behind his shipped projects.";
export const metadata = {
  title: { absolute: headline },
  description: summary,
  openGraph: { title: headline, description: summary, type: "website", images: [{ url: "/harness-social.png", width: 1200, height: 630, alt: "Inside an agent run, by Akash Panchal" }] },
  twitter: { card: "summary_large_image", title: headline, description: summary, images: ["/harness-social.png"] },
};

export default function Home() {
  return (
    <main className="portfolio flex flex-col items-center">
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
