const groups = [
  { name: "Agent engineering", tools: "Model routing, context optimization, tool calling, skills, and evals." },
  { name: "Languages", tools: "TypeScript, Python, Java" },
  { name: "Frameworks", tools: "React, Next.js, FastAPI, Mastra" },
  { name: "Real-time voice", tools: "LiveKit, WebRTC" },
  { name: "Infrastructure", tools: "AWS, Kafka, Redis, Terraform" },
];

export default function Skills() {
  return <section id="skills" className="home-col notebook-cards" aria-labelledby="skills-heading">
    <h2 id="skills-heading">Skills</h2>
    <div className="capabilities">
      {groups.map(({ name, tools }, index) => <article className="capability-card" key={name}>
        <h3>{name}</h3>
        <p>{tools}</p>
        {index === 0 && <a href="/harness">Explore my engineering harness</a>}
      </article>)}
    </div>
  </section>;
}
