// Adapted from Magic UI Interactive Hover Button (credit: AayushBharti), MIT.
// https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/interactive-hover-button.tsx
// Preserve navigation semantics, text and focus; no nested interactive element.
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export function InteractiveHoverLink({ href, label }: { href: string; label: string }) {
  return <Link href={href} className="studio-pill studio-magic-hover" aria-label={label}>
    <span aria-hidden="true" className="studio-magic-dot" />
    <span className="studio-magic-label">{label}</span>
    <span aria-hidden="true" className="studio-magic-hover-label">{label}<FiArrowRight /></span>
  </Link>;
}
