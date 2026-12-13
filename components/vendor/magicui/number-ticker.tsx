"use client";

// Adapted from Magic UI Number Ticker, MIT.
// https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/number-ticker.tsx
// The final value is visible without JavaScript. Only the visual copy counts
// up once on viewport entry; assistive technology always receives the result.
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export function NumberTicker({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const formatted = new Intl.NumberFormat("en-US").format(value);

  useEffect(() => {
    if (!inView || played.current || reduced !== false ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    played.current = true;
    const formatter = new Intl.NumberFormat("en-US");
    const control = animate(Math.floor(value * .6), value, {
      duration: .48,
      ease: "easeOut",
      onUpdate(latest) {
        el.textContent = formatter.format(Math.min(value, Math.max(0, Math.round(latest))));
      },
      onComplete() { el.textContent = formatted; },
    });
    return () => { control.stop(); el.textContent = formatted; };
  }, [inView, reduced, value, formatted]);

  return <><span className="sr-only">{formatted}</span><span ref={ref} aria-hidden="true" className="career-ticker">{formatted}</span></>;
}
