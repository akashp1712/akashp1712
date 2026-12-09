"use client";

// Adapted from Magic UI Scroll Progress (credit: dipesh_the_dev), MIT.
// https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/scroll-progress.tsx
import { motion, useScroll, useReducedMotion } from "framer-motion";

export function ScrollProgress({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  if (reduced) return null;
  return <motion.div aria-hidden="true" className={"studio-reading-progress " + className} style={{ scaleX: scrollYProgress }} />;
}
