import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { profile } from "@/lib/profile";

export default function SocialLinks({ labels = false }: { labels?: boolean }) {
  const links = [
    { name: "GitHub", href: profile.representations.github, brand: "github", Icon: FaGithub },
    { name: "LinkedIn", href: profile.representations.linkedin, brand: "linkedin", Icon: FaLinkedin },
    { name: "Twitter", href: profile.representations.x, brand: "twitter", Icon: FaTwitter },
  ] as const;
  return <nav className={"studio-socials" + (labels ? " studio-socials-labeled" : "")} aria-label="Social profiles">
    {links.map(({ name, href, brand, Icon }) => <a key={brand} href={href} data-brand={brand} aria-label={name} title={name}><Icon aria-hidden="true" />{labels && <span>{name}</span>}</a>)}
  </nav>;
}
