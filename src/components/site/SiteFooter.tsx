import { Github, Linkedin, Mail } from "lucide-react";

import { profile } from "@/content/portfolio";

const links = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t-[3px] border-paper bg-ink">
      <div className="halftone absolute inset-0 opacity-20" aria-hidden />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-14 text-center">
        <p className="comic-title text-5xl text-foreground sm:text-6xl">TO BE CONTINUED...</p>
        <p className="text-muted-foreground">
          Created with curiosity, creativity and a little bit of code.
        </p>
        <ul className="flex gap-4">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-sm border-2 border-paper text-foreground transition hover:-translate-y-1 hover:border-primary hover:bg-primary hover:shadow-[var(--shadow-glow)]"
              >
                <Icon className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
        <p className="comic-label text-xs text-muted-foreground">
          {profile.name} · Fan-made portfolio · Hero drawings are original tributes
        </p>
      </div>
    </footer>
  );
}
