"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { HomeIcon } from "./vendor/lucide-animated/home";
import { FolderOpenIcon } from "./vendor/lucide-animated/folder-open";
import { FileTextIcon } from "./vendor/lucide-animated/file-text";
import { SendIcon } from "./vendor/lucide-animated/send";
import { ArrowUpRightIcon } from "./vendor/lucide-animated/arrow-up-right";
import { CopyIcon } from "./vendor/lucide-animated/copy";
import { CheckIcon } from "./vendor/lucide-animated/check";
import { BookTextIcon } from "./vendor/lucide-animated/book-text";

const icons = {
  home: HomeIcon, projects: FolderOpenIcon, writing: FileTextIcon,
  contact: SendIcon, external: ArrowUpRightIcon, copy: CopyIcon,
  check: CheckIcon, tutorials: BookTextIcon,
};
type IconHandle = { startAnimation: () => void; stopAnimation: () => void };

// Trigger the upstream animation from the entire interactive hit target,
// not only the 16px glyph. This also supports keyboard navigation.
export default function InteractiveIcon({ name, size = 18, play = false, className = "" }: {
  name: keyof typeof icons;
  size?: number;
  play?: boolean;
  className?: string;
}) {
  const wrap = useRef<HTMLSpanElement>(null);
  const animation = useRef<IconHandle>(null);
  const reduced = useReducedMotion();
  const Glyph = icons[name];
  useEffect(() => {
    const handle = animation.current;
    if (!handle) return;
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      handle.stopAnimation();
      return;
    }
    const parent = wrap.current?.closest("a, button, summary");
    const start = () => { handle.startAnimation(); };
    const stop = () => { handle.stopAnimation(); };
    const pointerStart = (event: Event) => {
      if ((event as PointerEvent).pointerType !== "touch") start();
    };
    parent?.addEventListener("pointerenter", pointerStart);
    parent?.addEventListener("pointerleave", stop);
    parent?.addEventListener("focus", start);
    parent?.addEventListener("blur", stop);
    if (play) start();
    return () => {
      parent?.removeEventListener("pointerenter", pointerStart);
      parent?.removeEventListener("pointerleave", stop);
      parent?.removeEventListener("focus", start);
      parent?.removeEventListener("blur", stop);
    };
  }, [name, reduced, play]);
  return <span ref={wrap} aria-hidden="true" className={"studio-interactive-icon " + className}><Glyph ref={animation} size={size} /></span>;
}
