import "./globals.css";
import "./_reading/reading.css";
import { fraunces, jetbrainsMono, hankenGrotesk } from "./_reading/fonts";
import Footer from "@/components/footer";
import Header from "@/components/header";
import "./notebook.css";
import "./publications.css";
import "./studio.css";
import { siteConfig } from "@/lib/site";
import { profile } from "@/lib/profile";
import JsonLd from "@/components/json-ld";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: "%s | Akash Panchal",
  },
  description: siteConfig.description,
  keywords: [
    "AI Systems Engineer",
    "Salesforce",
    "Agent runtimes",
    "Voice AI",
    "LiveKit",
    "OneCue",
    "Evercall",
    "VibeFrames",
    "AI SDK Patterns",
    "TypeScript",
    "Python",
    "Next.js",
  ],
  authors: [{ name: "Akash Panchal", url: siteConfig.url }],
  creator: "Akash Panchal",
  other: {
    "llms-txt": `${siteConfig.url}/llms.txt`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: profile.name,
      alternateName: "akashp1712",
      image: siteConfig.url + "/akash-graphite.webp",
      jobTitle: profile.jobTitle,
      worksFor: {
        "@type": "Organization",
        name: "Salesforce",
        sameAs: "https://www.salesforce.com",
      },
      alumniOf: [
        { "@type": "Organization", name: "Amazon" },
        { "@type": "Organization", name: "McAfee" },
      ],
      knowsAbout: [
        "Agent runtimes",
        "Voice AI",
        "LiveKit",
        "TypeScript",
        "Python",
        "Next.js",
        "Mastra",
        ...profile.projects.map((p) => p.name),
      ],
      sameAs: [
        profile.representations.github,
        profile.representations.linkedin,
        profile.representations.x,
      ],
      url: siteConfig.url,
      description: siteConfig.description,
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: {
        "@id": `${siteConfig.url}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-hidden" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${jetbrainsMono.variable} ${hankenGrotesk.variable} reading-root site-notebook relative overflow-x-hidden`}
      >
        <JsonLd data={jsonLd} />
        {/* Warm paper backdrop pinned to the viewport */}
        <div aria-hidden className="reading-backdrop" />

        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
