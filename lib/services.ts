import { siteConfig } from "./site";

export const engagement = {
  path: "/work-with-me",
  title: "Work with me — AI engineering",
  description: "Independent AI engineering by Akash Panchal: voice agents, production agent harnesses, context and token optimization, skills, MCP tools, and model routing. Fixed-scope paid engagements for product teams and agencies.",
  email: "akashp1712@gmail.com",
  budget: "US$3,000–5,000",
  terms: "Indicative implementation sprint budget; focused audits and other scopes are quoted separately. Engagements depend on agreed scope, availability and conflict review.",
  audience: "AI-native startups, product engineering teams, and agencies looking for a specialist engineering partner.",
} as const;

export const engineeringServices = [
  {
    id: "voice",
    title: "Voice AI agents",
    problem: "Build a responsive agent for real conversations, not just a demo.",
    deliverable: "A scoped call flow with streaming speech, interruption handling, tool calls, call-state tests and a handoff plan.",
    tools: ["LiveKit", "WebRTC", "Python", "Telephony"],
    evidence: { label: "Evercall", href: "/building-evercall" },
  },
  {
    id: "harness",
    title: "Agent harness engineering",
    problem: "Give multi-turn agents a reliable way to use tools, retain context and finish work.",
    deliverable: "A runtime slice with state, typed tools, retries, approvals, observability and task-completion checks.",
    tools: ["Mastra", "AI SDK", "TypeScript", "Python"],
    evidence: { label: "VibeFrames", href: "/projects#vibeframes" },
  },
  {
    id: "context",
    title: "Context & token optimization",
    problem: "Reduce avoidable inference spend without silently degrading the agent's output.",
    deliverable: "A baseline trace analysis, context-loading and compaction improvements, plus a before/after cost and quality evaluation.",
    tools: ["Context engineering", "Caching", "Memory", "Evals"],
    evidence: { label: "OneCue", href: "/projects#onecue" },
  },
  {
    id: "tools",
    title: "Skills, tools & MCP",
    problem: "Connect an agent to the workflows and systems it actually needs.",
    deliverable: "Reusable skills, typed tool contracts or an MCP integration with permissions, error handling and tests.",
    tools: ["MCP", "Agent skills", "Tool calling", "APIs"],
    evidence: { label: "Open-source skills", href: "/skills" },
  },
  {
    id: "routing",
    title: "Model routing & reliability",
    problem: "Choose the right model for the task and make failures easier to recover from.",
    deliverable: "An evaluation-backed routing or fallback policy with cost, latency and quality measurements on agreed cases.",
    tools: ["Routing", "Evals", "Observability", "Fallbacks"],
    evidence: { label: "AI SDK Patterns", href: "/projects#ai-sdk-patterns" },
  },
] as const;

export const engagementSteps = [
  { title: "Scope", detail: "Define the problem, success criteria and what is explicitly out of scope." },
  { title: "Build", detail: "Deliver a small, reviewable implementation with regular async updates." },
  { title: "Verify", detail: "Run the agreed tests or evals, document results and hand over the code." },
] as const;

export function projectInquiry(service?: string) {
  const subject = service ? "Project inquiry — " + service : "AI engineering project inquiry";
  const body = ["Hi Akash,", "", "I'm interested in discussing a paid AI engineering project.", "", "Project / company:", "Problem or workflow:", "Current stack:", "Desired outcome:", "Budget and timeline:", "", "Thanks!"].join("\n");
  return "mailto:" + engagement.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export function buildServicesMarkdown() {
  return [
    "# Work with Akash Panchal", "", engagement.description, "", "Who it is for: " + engagement.audience,
    "", "## Services", "",
    ...engineeringServices.map(service => [
      "### " + service.title, "", service.problem, "", "Proposed deliverable: " + service.deliverable,
      "Focus: " + service.tools.join(", "),
      "Related independent work: [" + service.evidence.label + "](" + siteConfig.url + service.evidence.href + ")", "",
    ].join("\n")),
    "## Engagement model", "", engagement.terms + " (" + engagement.budget + " indicative.)",
    ...engagementSteps.map(step => "- " + step.title + ": " + step.detail),
    "", "These are offered services, not claims of completed client engagements. Scope, acceptance criteria and any measurable improvement must be agreed and verified per project.",
    "", "## Contact", "", "Email: " + engagement.email, "Canonical page: " + siteConfig.url + engagement.path, "",
  ].join("\n");
}

export function servicesStructuredData() {
  const url = siteConfig.url + engagement.path;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#page",
    name: "Work with me",
    description: engagement.description,
    url,
    isPartOf: { "@id": siteConfig.url + "/#website" },
    about: { "@id": siteConfig.url + "/#person" },
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Independent AI engineering engagements",
      itemListElement: engineeringServices.map(service => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": url + "#" + service.id,
          name: service.title,
          description: service.problem + " " + service.deliverable,
          provider: { "@id": siteConfig.url + "/#person" },
          url: url + "#" + service.id,
        },
      })),
    },
  };
}
