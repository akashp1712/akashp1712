"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiLayers, FiMic, FiCode } from "react-icons/fi";
import styles from "./work-with-me.module.css";

const systems = [
  { name: "VibeFrames", icon: FiLayers, image: "/vibeframes.png", alt: "VibeFrames product interface", caption: "An agent that edits video through typed tools.", href: "/projects#vibeframes", label: "Agent harness" },
  { name: "Evercall", icon: FiMic, image: "/evercall.png", alt: "Evercall product screenshot", caption: "A voice agent that captures missed calls.", href: "/building-evercall", label: "Real-time voice" },
  { name: "OneCue", icon: FiCode, image: "/oncecue.png", alt: "OneCue product screenshot", caption: "Relevant engineering decisions, retrieved when needed.", href: "/projects#onecue", label: "Context engineering" },
] as const;

export default function WorkShowcase() {
  const [active,setActive] = useState(0);
  const item = systems[active];
  return <div className={styles.showcase}>
    <div className={styles.showcaseTop}><span><span className={styles.windowDots} aria-hidden="true"><i/><i/><i/></span>Selected systems</span><span>0{active + 1} / 0{systems.length}</span></div>
    <div className={styles.showcaseScreen}>
      <Image key={item.image} src={item.image} alt={item.alt} fill priority={active === 0} sizes="(max-width: 800px) 90vw, 500px" />
    </div>
    <div className={styles.showcaseCaption}><div><span>{item.label}</span><b>{item.caption}</b></div><Link aria-label={"Explore " + item.name} href={item.href}><FiArrowUpRight aria-hidden /></Link></div>
    <div className={styles.showcaseTabs} aria-label="Explore selected project screenshots">{systems.map(({name,icon:Icon},i) => <button type="button" key={name} aria-pressed={active === i} onClick={() => setActive(i)}><Icon aria-hidden />{name}</button>)}</div>
  </div>;
}
