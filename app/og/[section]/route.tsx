import { ImageResponse } from "next/server";

export const runtime = "edge";

const cards: Record<string, { label: string; title: string; subtitle: string; color: string }> = {
  work: { label: "INDEPENDENT AI ENGINEERING", title: "Make your agents work better.", subtitle: "Voice AI · Agent harnesses · Context · Tools & routing", color: "#262626" },
  home: { label: "ENGINEER & FOUNDER", title: "Building useful AI systems.", subtitle: "Agent runtimes · Voice AI · Open source", color: "#0a0a0a" },
  bots: { label: "BOT LAB", title: "Teammates for real work.", subtitle: "Agent experiments by Akash Panchal", color: "#7954c7" },
  skills: { label: "OPEN-SOURCE LIBRARY", title: "Skills for better agents.", subtitle: "Reusable workflows · Source · Installation", color: "#d97757" },
  projects: { label: "INDEPENDENT WORK", title: "Things I build.", subtitle: "Products, open source and engineering", color: "#23865e" },
  writing: { label: "ENGINEERING NOTES", title: "Notes from the build log.", subtitle: "Agent systems · Voice · Software engineering", color: "#346ac6" },
  tutorials: { label: "TECHNICAL GUIDES", title: "Building things, explained slowly.", subtitle: "Practical agent engineering tutorials", color: "#147b80" },
  harness: { label: "ENGINEERING HARNESS", title: "One engineer. A system of capabilities.", subtitle: "Tools, context and execution", color: "#7954c7" },
  evercall: { label: "CASE STUDY", title: "Building Evercall.", subtitle: "Real-time voice agents and reliable tools", color: "#23865e" },
};

export function GET(_request: Request, { params }: { params: { section: string } }) {
  const card = cards[params.section];
  if (!card || !Object.prototype.hasOwnProperty.call(cards, params.section)) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", color: "#0a0a0a", padding: "60px 72px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28, paddingBottom: 24, borderBottom: "2px solid #e5e5e5" }}>
        <span style={{ fontWeight: 700 }}>Akash Panchal.</span><span style={{ color: "#737373", fontSize: 23 }}>akashpanchal.com</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, letterSpacing: 2, color: "#555555" }}><span style={{ width: 18, height: 18, borderRadius: 9, background: card.color }} /><span>{card.label}</span></div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.06, letterSpacing: -4, fontWeight: 700, maxWidth: 980 }}>{card.title}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px solid #e5e5e5", paddingTop: 24, fontSize: 26, color: "#525252" }}>
        <span>{card.subtitle}</span><span style={{ display: "flex", gap: 8 }}><span style={{ width: 20, height: 20, borderRadius: 5, background: params.section === "work" ? "#262626" : "#db477d" }} /><span style={{ width: 20, height: 20, borderRadius: 5, background: params.section === "work" ? "#737373" : "#7954c7" }} /><span style={{ width: 20, height: 20, borderRadius: 5, background: params.section === "work" ? "#d4d4d4" : "#23865e" }} /></span>
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } }
  );
}
