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
    description: "A motion-design teammate for YouTube creators.",
    input: "A script, topic, or creative brief.",
    output: "An animated explainer and editable video source.",
    foundation: { label: "VibeFrames", href: "https://github.com/akashp1712/vibeframes" },
    status: "planned",
  },
  {
    slug: "demo-studio", name: "Demo Studio", category: "Founders",
    description: "Turn a product website into a launch-ready product demo.",
    input: "A public product URL and a short brief.",
    output: "A storyboard and motion demo using real product visuals.",
    foundation: { label: "VibeFrames", href: "https://github.com/akashp1712/vibeframes" },
    status: "planned",
  },
  {
    slug: "evercall-teammate", name: "Evercall Teammate", category: "Small businesses",
    description: "Help tradespeople stay on top of jobs, quotes and customer follow-ups.",
    input: "Job notes, call summaries or approved price information.",
    output: "A follow-up checklist and customer message drafts.",
    foundation: { label: "Evercall", href: "https://evercall.app" },
    status: "planned",
  },
  {
    slug: "indie-teammate", name: "Indie Teammate", category: "Solo founders",
    description: "A business teammate for a one-person company.",
    input: "Business context, goals and current priorities.",
    output: "A focused action plan, research and drafts for approved tasks.",
    foundation: { label: "Agent workflow experiments" },
    status: "planned",
  },
  {
    slug: "visual-teacher", name: "Visual Teacher", category: "Learning",
    description: "Turn difficult technical ideas into clear, visual explanations.",
    input: "A concept, source article or technical question.",
    output: "An illustrated explanation or interactive diagram.",
    foundation: { label: "Zero to hero", href: skillsRepository + "/tree/HEAD/zero-to-hero" },
    status: "planned",
  },
  {
    slug: "visa-job-scout", name: "Visa Job Scout", category: "Career",
    description: "Discover relevant jobs with evidence of visa sponsorship.",
    input: "Target roles, skills and countries.",
    output: "A shortlist with employer application links and sponsorship evidence.",
    foundation: { label: "Opend", href: "https://opend.in" },
    status: "planned",
  },
];
