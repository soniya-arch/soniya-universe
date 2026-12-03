import { createFileRoute } from "@tanstack/react-router";
import { Plane } from "lucide-react";

import { Strange } from "@/components/site/heroes";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { visionSteps } from "@/content/portfolio";

const description =
  "The next chapter for Soniya Madugula: become an AI-driven software engineer, keep learning, travel the world and make a positive difference through kindness and humanity.";

export const Route = createFileRoute("/vision")({
  head: () => ({
    meta: [
      { title: "The Next Chapter — Soniya Madugula" },
      { name: "description", content: description },
      { property: "og:title", content: "The Next Chapter — Soniya Madugula" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Vision,
});

const STARS = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 53 + 17) % 300,
  y: (i * 89 + 23) % 300,
  d: -i * 0.3,
}));

function Globe() {
  return (
    <div className="relative mx-auto h-[300px] w-[300px]" aria-hidden>
      <svg viewBox="0 0 300 300" className="h-full w-full">
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={1.6}
            fill="var(--paper)"
            className="anim-twinkle"
            style={{ animationDelay: `${s.d}s` }}
          />
        ))}
        <circle cx={150} cy={150} r={86} fill="var(--smoke)" opacity={0.35} />
        <g fill="none" stroke="var(--paper)" strokeWidth={2}>
          <circle cx={150} cy={150} r={86} strokeWidth={3} />
          <ellipse cx={150} cy={150} rx={30} ry={86} />
          <ellipse cx={150} cy={150} rx={62} ry={86} />
          <path d="M64 150 H236 M76 108 H224 M76 192 H224" />
        </g>
        <path
          d="M 20 150 A 130 60 0 1 1 280 150 A 130 60 0 1 1 20 150"
          fill="none"
          stroke="var(--crimson-glow)"
          strokeWidth={2}
          strokeDasharray="6 8"
          className="anim-dash"
        />
        {[
          [112, 120],
          [186, 104],
          [170, 186],
          [126, 204],
        ].map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={5}
            fill="var(--primary)"
            stroke="var(--paper)"
            strokeWidth={2}
            className="anim-twinkle"
          />
        ))}
      </svg>
      <Plane className="anim-orbit absolute top-0 left-0 -mt-3 -ml-3 h-6 w-6 fill-current text-paper" />
    </div>
  );
}

function Vision() {
  return (
    <>
      <PageHeader
        chapter="Chapter 05"
        title="THE NEXT CHAPTER"
        intro="The pages ahead are blank, but I already know where the story is heading."
        bubble="I peeked at the future. It looks bright!"
        hero={<Strange className="anim-float h-40 sm:h-48" />}
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ol className="relative space-y-8 border-l-[3px] border-primary pl-8">
          {visionSteps.map((step, i) => (
            <li key={step.label} className="relative">
              <span className="absolute top-5 -left-[46px] flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-paper bg-primary font-display text-sm text-primary-foreground">
                {i + 1}
              </span>
              <Reveal from="right" delay={0.05}>
                <article className="comic-panel p-6">
                  <p className="comic-label text-xs text-crimson-glow">{step.label}</p>
                  <h2 className="mt-2 font-display text-3xl tracking-wide text-foreground">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-lg text-muted-foreground">{step.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Globe />
          <p className="comic-label mt-4 text-center text-xs text-muted-foreground">
            Destination: everywhere
          </p>
        </aside>
      </div>

      <Reveal className="mx-auto mt-16 max-w-6xl px-5">
        <blockquote className="comic-panel overflow-hidden bg-primary p-8 text-center text-primary-foreground sm:p-12">
          <div className="halftone-light absolute inset-0 opacity-40" aria-hidden />
          <p className="comic-title relative text-3xl sm:text-5xl">
            &ldquo;DREAM BIG. KEEP LEARNING. BUILD FEARLESSLY. THE STORY IS STILL BEING
            WRITTEN.&rdquo;
          </p>
        </blockquote>
      </Reveal>
    </>
  );
}
