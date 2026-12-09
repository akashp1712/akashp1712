/** @type {import('next').NextConfig} */

// Run Velite once during the Next.js build/dev startup.
// (Guarded so it only initializes a single watcher in dev.)
const isDev = process.argv.indexOf("dev") !== -1;
const isBuild = process.argv.indexOf("build") !== -1;
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = "1";
  const { build } = require("velite");
  build({ watch: isDev, clean: !isDev });
}

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    serverActions: true,
  },
  async rewrites() {
    return [
      {
        source: "/articles/:slug.md",
        destination: "/md/articles/:slug",
      },
      {
        source: "/tutorials/:slug.md",
        destination: "/md/tutorials/:slug",
      },
      { source: "/.well-known/ai-catalog.json", destination: "/catalog.json" },
      { source: "/.well-known/agent-skills/index.json", destination: "/skills.json" },
      {
        source: "/.well-known/llms.txt",
        destination: "/llms.txt",
      },
      {
        source: "/index.md",
        destination: "/about.md",
      },
    ];
  },
};

module.exports = nextConfig;
