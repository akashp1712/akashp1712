// The public apex redirects to www. Canonical URLs must use the final host,
// including when the site is built on a Vercel preview.
export const siteConfig = {
  name: "Akash Panchal — AI Systems Engineer & Founder",
  url: "https://www.akashpanchal.com",
  author: "Akash Panchal",
  description: "AI systems engineer at Salesforce, previously Amazon and McAfee. Building agent runtimes, voice AI, independent products and open-source developer tools.",
} as const;
