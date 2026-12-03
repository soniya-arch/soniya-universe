import { createFileRoute } from "@tanstack/react-router";
import { Code2, Database, Globe, Layers, Smartphone, Users, Zap } from "lucide-react";
import type { ComponentType } from "react";

import { Thor } from "@/components/site/heroes";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { skillGroups } from "@/content/portfolio";

const description =
  "Soniya Madugula's superpowers: C, C++, Java, Python, the MERN stack, mobile app development, databases and the soft skills that hold a team together.";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "My Superpowers — Soniya Madugula" },
      { name: "description", content: description },
      { property: "og:title", content: "My Superpowers — Soniya Madugula" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Skills,
});

const icons: Record<(typeof skillGroups)[number]["id"], ComponentType<{ className?: string }>> = {
  languages: Code2,
  web: Globe,
  mobile: Smartphone,
  database: Database,
  stacks: Layers,
  soft: Users,
};

function Skills() {
  return (
    <>
      <PageHeader
        chapter="Chapter 02"
        title="MY SUPERPOWERS"
        intro="No radioactive spiders involved. Just curiosity, practice and plenty of late-night debugging."
        bubble="Worthy powers, these!"
        hero={<Thor className="anim-bob h-44 sm:h-52" />}
      />

      <div className="mx-auto grid max-w-6xl gap-7 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.id];
          return (
            <Reveal key={group.id} delay={(i % 3) * 0.1}>
              <article
                tabIndex={0}
                className="comic-panel group h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--primary),var(--shadow-glow)] focus-visible:-translate-y-1 focus-visible:outline-hidden"
              >
                <div
                  className="halftone absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-25 group-focus-visible:opacity-25"
                  aria-hidden
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-sm border-2 border-paper bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="font-display text-4xl text-primary/60">0{i + 1}</span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl tracking-wide text-foreground">
                    {group.title}
                  </h2>
                  <p className="comic-label mt-2 flex items-center gap-1 text-xs text-crimson-glow transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                    <Zap className="h-3.5 w-3.5" /> {group.power}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-sm border border-border bg-muted px-3 py-1.5 text-sm font-medium text-foreground transition-colors group-hover:border-primary"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
