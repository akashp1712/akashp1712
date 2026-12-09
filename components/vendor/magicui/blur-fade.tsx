"use client";

// Adapted from Magic UI Blur Fade, MIT.
// https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/blur-fade.tsx
// Keep server-rendered content visible, replay once only on viewport entry,
// and use the site's existing Framer Motion dependency.
import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function BlurFade({ children, className, delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={inView && !reduced ? { opacity: [0.86, 1], y: [5, 0], filter: ["blur(3px)", "blur(0px)"] } : { opacity: 1, y: 0, filter: "none" }}
      transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
