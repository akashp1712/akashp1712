export const skillsRepository = "https://github.com/akashp1712/skills";
export const skillsDirectory = "https://skills.sh/akashp1712/skills";

export const publishedSkills = [
  { name: "onecue", category: "Agent context", description: "Remember project decisions and surface them when they matter.", detail: "Durable project memory for Claude Code, stored in local Markdown." },
  { name: "agent-ready-nextjs", category: "Web engineering", description: "Make Next.js sites easier for agents and answer engines to read.", detail: "Scaffold Markdown twins, llms.txt, robots policy and discovery catalogs." },
  { name: "carousel-press", category: "Creative tools", description: "Turn a text file into editorial PDF and image carousels.", detail: "Export LinkedIn document posts and mobile-ready slides using headless Chrome." },
  { name: "prompt-guard", category: "Agent safety", description: "Review agent instructions for prompt injection risks.", detail: "An instruction-level review aid, not a guarantee against attacks." },
  { name: "next-loading-skeleton", category: "Web engineering", description: "Create loading placeholders for Next.js routes.", detail: "Requires the shadcn/ui skeleton component." },
  { name: "next-error-tsx", category: "Web engineering", description: "Add retryable error boundaries to Next.js routes.", detail: "Creates route and root error boundaries without exposing error details." },
  { name: "amazon-writing", category: "Writing", description: "Draft and review one-pagers, six-pagers and PR/FAQs.", detail: "Structured business writing formats and review checks." },
  { name: "four-answers", category: "Writing", description: "Answer factual questions directly and flag follow-ups.", detail: "Encourages concise answers and clear treatment of uncertainty." },
  { name: "workspace-disk-cleanup", category: "Developer tools", description: "Identify regenerable disk artifacts in stale development workspaces.", detail: "Review candidates before approving any deletions." },
  { name: "zero-to-hero", category: "Learning", description: "Build a learning guide with diagrams and worked examples.", detail: "Progressive chapters, analogies and scenario checks." },
] as const;

export function skillInstallCommand(name: string) {
  return "npx skills add akashp1712/skills --skill " + name;
}

export type BotPublication = {
  slug: string;
  name: string;
  category: string;
  description: string;
  input: string;
  output: string;
  foundation: { label: string; href?: string };
  status: "planned" | "testing" | "published";
  installUrl?: string;
  directoryUrl?: string;
};

export const botPublications: readonly BotPublication[] = [
  {
    slug: "motion-studio", name: "Motion Studio", category: "Creators",
    description: "Turn a YouTube script into an animated explainer with editable scenes.",
    input: "A script, topic, or creative brief.",
    output: "An animated explainer and editable video source.",
    foundation: { label: "VibeFrames", href: "https://github.com/akashp1712/vibeframes" },
    status: "planned",
  },
];
