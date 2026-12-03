import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Rocket } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";

import cityImg from "@/assets/comic-city.jpg";
import {
  Cap,
  Groot,
  Hulk,
  IronMan,
  Spidey,
  Strange,
  Thor,
  Wolverine,
} from "@/components/site/heroes";
import { Reveal } from "@/components/site/Reveal";
import { SmEmblem } from "@/components/site/SmEmblem";
import { profile } from "@/content/portfolio";

const description =
  "Hey, I'm Soniya — an aspiring AI-driven software engineer, technology enthusiast and creative mind. Step into my comic-book universe.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Soniya's Universe — Hey, I'm Soniya" },
      { name: "description", content: description },
      { property: "og:title", content: "Soniya's Universe — Hey, I'm Soniya" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HEADLINE = "HEY, I'M SONIYA.";

const chapters: {
  to: "/about" | "/skills" | "/projects" | "/beyond" | "/vision" | "/contact";
  no: string;
  title: string;
  hero: ReactNode;
}[] = [
  { to: "/about", no: "01", title: "The Origin Story", hero: <Cap className="anim-bob h-28" /> },
  { to: "/skills", no: "02", title: "My Superpowers", hero: <Thor className="anim-bob h-28" /> },
  {
    to: "/projects",
    no: "03",
    title: "Missions Completed",
    hero: <Hulk className="anim-stomp h-28" />,
  },
  {
    to: "/beyond",
    no: "04",
    title: "Beyond the Superhero Suit",
    hero: <Groot className="anim-wiggle h-28" />,
  },
  {
    to: "/vision",
    no: "05",
    title: "The Next Chapter",
    hero: <Strange className="anim-float h-28" />,
  },
  {
    to: "/contact",
    no: "06",
    title: "Let's Team Up!",
    hero: <Wolverine className="anim-bob h-28" />,
  },
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b-[3px] border-paper">
        <img
          src={cityImg}
          alt=""
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/60 via-background/40 to-background" />
        <div
          className="anim-light absolute top-10 left-1/2 -z-10 h-80 w-[640px] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl"
          aria-hidden
        />

        {/* Spider-Man hangs from the top-left, Iron Man hovers top-right. Both stay clear of the text. */}
        <div className="anim-sway absolute top-0 left-3 w-20 sm:left-8 sm:w-28 lg:left-16 lg:w-36">
          <Spidey className="w-full" />
        </div>
        <div className="anim-float absolute top-6 right-3 w-20 sm:right-8 sm:w-28 lg:top-14 lg:right-16 lg:w-36">
          <IronMan className="w-full" />
        </div>

        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col items-center justify-center px-5 pt-48 pb-20 text-center sm:pt-60 lg:pt-28">
          <p className="comic-label anim-fade-up border-y-2 border-paper px-4 py-1 text-xs text-foreground sm:text-sm">
            Soniya&apos;s Universe · Issue #001 · Class of {profile.graduation}
          </p>
          <SmEmblem className="anim-emblem mt-8 h-24 w-24 sm:h-28 sm:w-28" />
          <h1
            className="comic-title mt-6 text-6xl text-foreground sm:text-8xl lg:text-9xl"
            aria-label={HEADLINE}
          >
            {HEADLINE.split(" ").map((word, w, words) => {
              const offset = words.slice(0, w).join(" ").length;
              return (
                <span key={w} aria-hidden className="inline-block whitespace-nowrap">
                  {word.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="anim-letter"
                      style={{ animationDelay: `${0.25 + (offset + i) * 0.06}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                  {w < words.length - 1 ? "\u00A0" : null}
                </span>
              );
            })}
          </h1>
          <p className="anim-fade-up mt-5 font-display text-2xl tracking-widest text-crimson-glow [animation-delay:1.3s] sm:text-4xl">
            THE STORY IS STILL BEING WRITTEN.
          </p>
          <p className="anim-fade-up mt-6 max-w-2xl text-lg text-foreground/90 [animation-delay:1.5s]">
            An aspiring AI-driven software engineer, technology enthusiast and creative mind.
            Exploring possibilities, building ideas and creating my own universe.
          </p>

          <div className="comic-panel anim-fade-up mt-8 bg-ink/80 px-6 py-4 [animation-delay:1.7s]">
            <p className="font-display text-3xl tracking-widest text-foreground">SONIYA MADUGULA</p>
            <p className="comic-label mt-1 text-sm text-crimson-glow">B.TECH CSE | CLASS OF 2028</p>
            <p className="comic-label mt-1 text-xs text-muted-foreground">
              GAYATRI VIDYA PARISHAD COLLEGE OF ENGINEERING FOR WOMEN
            </p>
          </div>

          <div className="anim-fade-up mt-10 flex flex-wrap justify-center gap-4 [animation-delay:1.9s]">
            <Link to="/about" className="btn-comic">
              <Rocket className="h-5 w-5" /> Explore My Universe
            </Link>
            <Link to="/projects" className="btn-comic-ghost">
              View My Projects <ArrowRight className="h-5 w-5" />
            </Link>
            <button
              type="button"
              className="btn-comic-ghost"
              onClick={() =>
                toast("Resume coming soon!", {
                  description: "This issue is still at the printers. Check back shortly.",
                })
              }
            >
              <Download className="h-5 w-5" /> Download Resume
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="comic-label text-sm text-crimson-glow">In this issue</p>
        <h2 className="comic-title mt-2 text-4xl text-foreground sm:text-6xl">PICK A CHAPTER</h2>
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c, i) => (
            <Reveal key={c.to} delay={(i % 3) * 0.1}>
              <Link
                to={c.to}
                className="comic-panel tilt-card group flex h-full items-end justify-between gap-4 overflow-hidden p-5"
              >
                <div className="halftone absolute inset-0 opacity-20" aria-hidden />
                <div className="relative min-w-0">
                  <p className="font-display text-5xl text-primary">#{c.no}</p>
                  <p className="mt-1 font-display text-2xl tracking-wide text-foreground">
                    {c.title}
                  </p>
                  <p className="comic-label mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground group-hover:text-foreground">
                    Open chapter <ArrowRight className="h-4 w-4" />
                  </p>
                </div>
                <div className="relative shrink-0">{c.hero}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
