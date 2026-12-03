import { createFileRoute } from "@tanstack/react-router";
import { Github, Hourglass, Languages, Network, Smartphone } from "lucide-react";
import type { ComponentType } from "react";

import { Hulk } from "@/components/site/heroes";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { profile, projects } from "@/content/portfolio";

const description =
  "Missions completed by Soniya Madugula: CampusBridge (MERN stack), TutorLink (mobile app) and an AI-powered real-time translation tool for Smart India Hackathon.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Missions Completed — Soniya Madugula" },
      { name: "description", content: description },
      { property: "og:title", content: "Missions Completed — Soniya Madugula" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

const covers: Record<
  string,
  { Icon: ComponentType<{ className?: string }>; bg: string; sfx: string }
> = {
  campusbridge: { Icon: Network, bg: "from-burgundy via-ink to-ink", sfx: "ZAP!" },
  tutorlink: { Icon: Smartphone, bg: "from-smoke via-ink to-ink", sfx: "PING!" },
  "sih-translation": { Icon: Languages, bg: "from-primary via-burgundy to-ink", sfx: "HELLO!" },
};

function Projects() {
  return (
    <>
      <PageHeader
        chapter="Chapter 03"
        title="MISSIONS COMPLETED"
        intro="Three issues so far. Tap a cover to open the mission file."
        bubble="Hulk LIKE missions!"
        hero={<Hulk className="anim-stomp h-40 sm:h-48" />}
      />

      <div className="mx-auto grid max-w-6xl gap-9 px-5 md:grid-cols-3">
        {projects.map((project, i) => {
          const cover = covers[project.id];
          if (!cover) return null;
          const { Icon } = cover;
          return (
            <Reveal
              key={project.id}
              from={i === 0 ? "left" : i === 2 ? "right" : "up"}
              delay={i * 0.12}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="comic-panel tilt-card group block w-full overflow-hidden text-left"
                  >
                    <div
                      className={`relative flex aspect-[3/4] flex-col justify-between bg-linear-to-b ${cover.bg} p-5`}
                    >
                      <div className="halftone-light absolute inset-0 opacity-30" aria-hidden />
                      <div className="relative flex items-start justify-between gap-3">
                        <span className="comic-label border-2 border-ink bg-paper px-2 py-1 text-xs text-ink">
                          {project.issue}
                        </span>
                        <span className="comic-label text-right text-[10px] text-paper/80">
                          Soniya&apos;s
                          <br />
                          Universe
                        </span>
                      </div>
                      <div className="relative flex flex-1 items-center justify-center">
                        <Icon className="anim-pulse-glow h-28 w-28 text-paper transition-transform duration-500 group-hover:scale-110" />
                        <span className="absolute top-4 right-0 rotate-12 font-display text-3xl text-crimson-glow [text-shadow:2px_2px_0_var(--ink)]">
                          {cover.sfx}
                        </span>
                      </div>
                      <div className="relative">
                        <h2 className="comic-title text-3xl text-foreground sm:text-4xl">
                          {project.coverTitle.toUpperCase()}
                        </h2>
                        <p className="comic-label mt-3 text-xs text-paper/80">{project.category}</p>
                      </div>
                    </div>
                    <div className="border-t-[3px] border-paper bg-card p-4">
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                      <p className="comic-label mt-3 text-xs text-crimson-glow">
                        Open mission file →
                      </p>
                    </div>
                  </button>
                </DialogTrigger>

                <DialogContent className="max-h-[85vh] overflow-y-auto border-[3px] border-paper bg-popover sm:max-w-xl">
                  <DialogHeader>
                    <p className="comic-label text-xs text-crimson-glow">
                      {project.issue} · {project.category}
                    </p>
                    <DialogTitle className="font-display text-3xl leading-tight tracking-wide">
                      {project.title}
                    </DialogTitle>
                    <DialogDescription className="text-base text-foreground/85">
                      {project.description}
                    </DialogDescription>
                  </DialogHeader>

                  <section>
                    <h3 className="comic-label text-xs text-muted-foreground">Purpose</h3>
                    <p className="mt-1">{project.purpose}</p>
                  </section>

                  {project.highlights.length > 0 ? (
                    <section>
                      <h3 className="comic-label text-xs text-muted-foreground">
                        {project.highlightsLabel}
                      </h3>
                      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="border-l-4 border-primary bg-muted px-3 py-2 text-sm"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}

                  <section>
                    <h3 className="comic-label text-xs text-muted-foreground">
                      {project.stackLabel}
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <li
                          key={t}
                          className="rounded-sm border border-primary bg-primary/15 px-3 py-1 text-sm"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </section>

                  {project.pending.length > 0 ? (
                    <section className="border-2 border-dashed border-border p-4">
                      <h3 className="comic-label flex items-center gap-2 text-xs text-muted-foreground">
                        <Hourglass className="h-4 w-4" /> Coming in the next printing
                      </h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {project.pending.map((p) => (
                          <li
                            key={p}
                            className="rounded-sm bg-muted px-3 py-1 text-sm text-muted-foreground"
                          >
                            {p}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-comic-ghost justify-self-start text-base"
                  >
                    <Github className="h-4 w-4" /> Soniya on GitHub
                  </a>
                </DialogContent>
              </Dialog>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
