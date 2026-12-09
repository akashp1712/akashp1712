import Image from "next/image";
import { FiBookOpen, FiCode, FiEdit3, FiFilm, FiGlobe, FiLayers, FiMic, FiMonitor, FiShield, FiTool, FiZap } from "react-icons/fi";

// Original, expressive little bot silhouettes. No Grok brand artwork is copied.
const botLooks: Record<string, { shape: string; tone: string; eyes?: "wide" | "calm" }> = {
  "lab": { shape: "M12 5C18 1 26 4 28 11C35 11 40 16 39 23C40 32 32 38 23 38C13 40 5 35 4 27C0 19 5 10 12 5Z", tone: "ink" },
  "motion-studio": { shape: "M21 3C27 1 29 7 30 11C36 8 42 12 40 19C44 24 40 30 34 31C32 39 25 43 19 38C12 42 5 37 7 30C0 27 1 19 7 15C4 8 13 3 19 8Z", tone: "rose", eyes: "wide" },
  "demo-studio": { shape: "M11 5L30 3Q37 3 38 11L40 30Q40 38 32 39L12 40Q4 40 4 32L3 13Q3 6 11 5Z", tone: "violet" },
  "evercall-teammate": { shape: "M21 3C29 3 38 8 38 17L38 29C38 36 31 40 21 40C10 40 4 36 4 29L4 17C4 8 12 3 21 3Z", tone: "green", eyes: "calm" },
  "indie-teammate": { shape: "M21 3Q27 3 30 9L39 23Q43 33 33 37L22 40Q15 41 8 35Q1 31 4 23L13 9Q16 3 21 3Z", tone: "amber" },
  "visual-teacher": { shape: "M21 4C31 4 39 12 39 22C39 33 31 40 21 40C11 40 3 33 3 22C3 12 11 4 21 4Z", tone: "blue", eyes: "wide" },
  "visa-job-scout": { shape: "M12 8Q21 0 30 8L37 15Q44 23 37 31L30 38Q21 45 12 38L5 31Q-2 23 5 15Z", tone: "teal", eyes: "calm" },
};

export function BotMark({ slug = "lab", compact = false }: { slug?: string; compact?: boolean }) {
  const look = botLooks[slug] || botLooks.lab;
  return <span aria-hidden="true" className={"studio-mark studio-bot-mark" + (compact ? " studio-mark-compact" : "")} data-tone={look.tone}>
    <svg viewBox="0 0 42 44" fill="none" className="studio-bot-svg" focusable="false">
      <g className="studio-bot-body">
        <path d={look.shape} fill="currentColor" />
        <g className="studio-bot-eyes" fill="white">
          <ellipse cx="15" cy="21" rx={look.eyes === "wide" ? 2.9 : 2.4} ry={look.eyes === "calm" ? 3.1 : 4.1}/>
          <ellipse cx="27" cy="21" rx={look.eyes === "wide" ? 2.9 : 2.4} ry={look.eyes === "calm" ? 3.1 : 4.1}/>
        </g>
        <g className="studio-bot-smile" stroke="white" strokeWidth="1.9" strokeLinecap="round"><path d="M12 22q3-3.5 6 0M24 22q3-3.5 6 0"/><path d="M18.5 28q2.5 2 5 0"/></g>
      </g>
    </svg>
  </span>;
}

export function ClaudeMark({ compact = false }: { compact?: boolean }) {
  return <span aria-hidden="true" className={"studio-mark studio-claude-mark" + (compact ? " studio-mark-compact" : "")} data-tone="clay"><Image src="/tool-icons/claude.svg" alt="" width={32} height={32} /></span>;
}

const skillLooks: Record<string, { glyph: typeof FiCode; tone: string }> = {
  "Agent context": { glyph: FiLayers, tone: "violet" },
  "Agent safety": { glyph: FiShield, tone: "green" },
  "Web engineering": { glyph: FiCode, tone: "blue" },
  "Creative tools": { glyph: FiFilm, tone: "rose" },
  "Writing": { glyph: FiEdit3, tone: "clay" },
  "Developer tools": { glyph: FiTool, tone: "teal" },
  "Learning": { glyph: FiBookOpen, tone: "amber" },
};
export function SkillMark({ name, category }: { name: string; category: string }) {
  if (name === "onecue") return <ClaudeMark />;
  const { glyph: Glyph, tone } = skillLooks[category] || skillLooks["Web engineering"];
  return <span aria-hidden="true" className="studio-mark studio-glyph-mark" data-tone={tone}><Glyph /></span>;
}

const projectLooks: Record<string, { glyph: typeof FiCode; tone: string }> = {
  VibeFrames: { glyph: FiFilm, tone: "violet" },
  Evercall: { glyph: FiMic, tone: "green" },
  "AI SDK Patterns": { glyph: FiCode, tone: "blue" },
  OneCue: { glyph: FiLayers, tone: "clay" },
  MicAway: { glyph: FiMonitor, tone: "teal" },
};
export function ProjectMark({ name }: { name: string }) {
  const { glyph: Glyph, tone } = projectLooks[name] || { glyph: FiZap, tone: "ink" };
  return <span className="studio-mark studio-glyph-mark studio-mark-compact" data-tone={tone} aria-hidden="true"><Glyph /></span>;
}
