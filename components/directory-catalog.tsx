"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiBookOpen, FiBriefcase, FiCode, FiCpu, FiEdit3, FiFilm, FiGlobe, FiLayers, FiSearch, FiShield, FiTool, FiX } from "react-icons/fi";
import { botPublications, publishedSkills, skillInstallCommand, skillsRepository } from "@/lib/publications";
import CopyInstallCommand from "./copy-install-command";

type Mode = "bots" | "skills";
type Item = {
  id: string;
  name: string;
  category: string;
  description: string;
  detail?: string;
  command?: string;
  source?: string;
  foundation?: string;
  input?: string;
  output?: string;
  status?: string;
  installUrl?: string;
  directoryUrl?: string;
};

const skills: Item[] = publishedSkills.map(skill => ({
  id: skill.name, name: skill.name, category: skill.category, description: skill.description,
  detail: skill.detail, command: skillInstallCommand(skill.name), source: skillsRepository + "/tree/HEAD/" + skill.name,
}));
const bots: Item[] = botPublications.map(bot => ({
  id: bot.slug, name: bot.name, category: bot.category, description: bot.description,
  foundation: bot.foundation.label, source: bot.foundation.href, input: bot.input, output: bot.output,
  status: bot.status === "published" && bot.installUrl ? "Published" : bot.status === "testing" ? "Testing" : "Planned",
  installUrl: bot.status === "published" ? bot.installUrl : undefined,
  directoryUrl: bot.status === "published" ? bot.directoryUrl : undefined,
}));

const glyphs = [FiFilm, FiLayers, FiTool, FiBriefcase, FiBookOpen, FiGlobe, FiCode, FiCpu, FiEdit3, FiShield];
const categoryGlyph = (item: Item, mode: Mode) => {
  if (mode === "bots") return glyphs[bots.findIndex(bot => bot.id === item.id) % glyphs.length] || FiCpu;
  if (item.category === "Writing") return FiEdit3;
  if (item.category === "Agent safety") return FiShield;
  if (item.category === "Learning") return FiBookOpen;
  if (item.category === "Creative tools") return FiFilm;
  if (item.category === "Agent context") return FiLayers;
  return FiCode;
};

export default function DirectoryCatalog({ mode }: { mode: Mode }) {
  const items = mode === "bots" ? bots : skills;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const reduce = useReducedMotion();
  const categories = ["All", ...Array.from(new Set(items.map(item => item.category)))];
  const visible = useMemo(() => items.filter(item => {
    const text = [item.name, item.description, item.category, item.detail, item.foundation, item.status].filter(Boolean).join(" ").toLowerCase();
    return (category === "All" || item.category === category) && text.includes(query.trim().toLowerCase());
  }), [items, query, category]);
  return (
    <section className="studio-directory" aria-label={mode === "bots" ? "Bot directory" : "Skill directory"}>
      <div className="studio-search">
        <FiSearch aria-hidden />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder={mode === "bots" ? "Search bots by name or purpose" : "Search skills by name or purpose"} aria-label={"Search " + mode} />
        {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><FiX aria-hidden /></button>}
      </div>
      <LayoutGroup id={"directory-" + mode}>
        <div className="studio-chips" role="group" aria-label="Filter by category">
          {categories.map(value => <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)} className={category === value ? "active" : ""}>
            {category === value && !reduce && <motion.span layoutId={"filter-" + mode} className="studio-chip-indicator" transition={{ type: "spring", stiffness: 440, damping: 40 }} />}
            <span>{value}</span>
          </button>)}
        </div>
      </LayoutGroup>
      <div className="studio-directory-heading"><h2>{mode === "bots" ? "Bot experiments" : "Open-source skills"} <span aria-live="polite">{visible.length}</span></h2><span>{mode === "bots" ? "Release status shown" : "Install from GitHub"}</span></div>
      <div className="studio-directory-list">
        <AnimatePresence initial={false}>
          {visible.map(item => {
            const Glyph = categoryGlyph(item, mode);
            return <motion.article key={item.id} id={item.id} className="studio-directory-row" layout={reduce ? false : "position"} initial={reduce ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }}>
              <div className="studio-directory-icon" aria-hidden="true"><Glyph /></div>
              <div className="studio-directory-content">
                <h3>{item.name}</h3>
                <p className="studio-row-meta">{item.category}{item.foundation ? " · Built on " + item.foundation : ""}</p>
                <p className="studio-row-description">{item.description}</p>
                <details className="studio-row-details">
                  <summary>{mode === "skills" ? "Install & details" : "Workflow details"}</summary>
                  <div className="studio-detail-content">
                    {item.detail && <p>{item.detail}</p>}
                    {item.input && <p><strong>Input:</strong> {item.input}</p>}
                    {item.output && <p><strong>Intended output:</strong> {item.output}</p>}
                    {item.command && <CopyInstallCommand command={item.command} />}
                    {item.source && <a href={item.source}>{mode === "skills" ? "View source" : "Explore foundation"} <FiArrowUpRight aria-hidden /></a>}
                    {item.directoryUrl && <a href={item.directoryUrl}>Directory <FiArrowUpRight aria-hidden /></a>}
                    <a href={"/" + mode + "#" + item.id}>Permalink</a>
                  </div>
                </details>
              </div>
              <div className="studio-row-side">
                {item.installUrl ? <a className="studio-pill" href={item.installUrl}>Add <FiArrowUpRight aria-hidden /></a> : mode === "skills" ? <a className="studio-pill" href={item.source}>Source <FiArrowUpRight aria-hidden /></a> : <span className="studio-status">{item.status}</span>}
              </div>
            </motion.article>;
          })}
        </AnimatePresence>
        {visible.length === 0 && <p className="studio-empty">No matching {mode}. <button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></p>}
      </div>
    </section>
  );
}
