"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import InteractiveIcon from "./interactive-icon";
import { BotMark, ClaudeMark } from "./studio-marks";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";

const items = [
  ["Home", "/"], ["Projects", "/projects"], ["Bots", "/bots"], ["Skills", "/skills"], ["Writing", "/articles"],
] as const;

export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  return (
    <header className="studio-header">
      <nav aria-label="Portfolio" className="studio-header-inner">
        <Link href="/" className="studio-wordmark" onClick={() => setOpen(false)}>Akash Panchal<span aria-hidden>.</span></Link>
        <LayoutGroup id="portfolio-nav">
          <div id="studio-navigation" className={"studio-nav-links" + (open ? " studio-nav-open" : "")}>
            {items.map(([name, href]) => {
              const active = href === "/" ? pathname === href : pathname.startsWith(href) || (href === "/articles" && pathname.startsWith("/tutorials"));
              return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={active ? "studio-nav-active" : ""} onClick={() => setOpen(false)}>
                {active && !reduce && <motion.span layoutId="nav-pill" className="studio-nav-indicator" transition={{ type: "spring", stiffness: 400, damping: 38 }} />}
                <span className="studio-nav-label">{name === "Home" && <InteractiveIcon name="home" size={17} />}{name === "Projects" && <InteractiveIcon name="projects" size={17} />}{name === "Bots" && <BotMark compact />}{name === "Skills" && <ClaudeMark compact />}{name === "Writing" && <InteractiveIcon name="writing" size={17} />}{name}</span>
              </Link>;
            })}
          </div>
        </LayoutGroup>
        <Link className="studio-pill studio-nav-contact" href="/work-with-me" aria-current={pathname === "/work-with-me" ? "page" : undefined} onClick={() => setOpen(false)}><InteractiveIcon name="contact" size={17} />Work with me</Link>
        <button className="studio-menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="studio-navigation" aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <FiX /> : <FiMenu />}</button>
      </nav>
    </header>
  );
}
