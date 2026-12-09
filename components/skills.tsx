import ToolBrand from "./tool-brand";

const groups = [
  { name: "Agent engineering", tools: "Model routing, context optimization, tool calling, skills, and evals.", brands: ["Mastra", "Claude"] },
  { name: "Languages", tools: "TypeScript, Python, Java", brands: ["TypeScript", "Python"] },
  { name: "Frameworks", tools: "React, Next.js, FastAPI, Mastra", brands: ["React", "Next.js", "FastAPI"] },
  { name: "Real-time voice", tools: "LiveKit, WebRTC", brands: ["LiveKit"] },
  { name: "Infrastructure", tools: "AWS, Kafka, Redis, Terraform", brands: ["AWS"] },
];

export default function Skills() {
  return <section id="skills" className="home-col notebook-cards" aria-labelledby="skills-heading">
    <h2 id="skills-heading">Technical expertise</h2>
    <div className="capabilities">
      {groups.map(({ name, tools, brands }, index) => <article className="capability-card" key={name}>
        <div className="studio-tech-marks" aria-hidden="true">{brands.map(brand => <ToolBrand key={brand} name={brand} />)}</div>
        <h3>{name}</h3>
        <p>{tools}</p>
        {index === 0 && <a href="/harness">Explore my engineering harness</a>}
      </article>)}
    </div>
  </section>;
}
