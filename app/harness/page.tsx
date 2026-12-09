import HarnessLayers from "@/components/harness-layers";
import { pageMetadata } from "@/lib/seo";
import "../portfolio.css";
import "./harness.css";

export const metadata = pageMetadata("harness", "/harness", "My engineering harness", "An interactive map of Akash Panchal’s engineering skills, tools, experience and supporting work.");
export default function HarnessPage() {
  return <main className="portfolio harness-page"><div className="home-col"><a className="harness-back" href="/">Back to portfolio</a><header className="harness-heading"><p>Akash Panchal / Engineering harness</p><h1>One engineer.<br />A system of capabilities.</h1><p>Think of me as the harness: I connect the context, skills, and tools needed to turn a problem into working software.</p><span>An interactive map of my experience. Select a layer to explore its capabilities and supporting work.</span></header><HarnessLayers /></div></main>;
}
