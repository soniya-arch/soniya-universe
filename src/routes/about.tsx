import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Heart, Lightbulb, Plane, Sparkles, Target } from "lucide-react";

import { Cap } from "@/components/site/heroes";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { profile } from "@/content/portfolio";

const description =
  "The origin story of Soniya Madugula: a curious B.Tech CSE student at GVPCEW, class of 2028, aspiring to become an AI-driven software engineer.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The Origin Story — Soniya Madugula" },
      { name: "description", content: description },
      { property: "og:title", content: "The Origin Story — Soniya Madugula" },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function Caption({ children }: { children: string }) {
  return (
    <span className="comic-label inline-block -rotate-1 border-2 border-ink bg-paper px-3 py-1 text-xs text-ink">
      {children}
    </span>
  );
}

function About() {
  return (
    <>
      <PageHeader
        chapter="Chapter 01"
        title="THE ORIGIN STORY"
        intro="Every hero starts somewhere. This is where my story begins."
        bubble="Every hero has an origin!"
        hero={<Cap className="anim-bob h-40 sm:h-48" />}
      />

      <div className="mx-auto grid max-w-6xl gap-7 px-5 md:grid-cols-6">
        <Reveal className="md:col-span-4" from="left">
          <article className="comic-panel h-full overflow-hidden p-7">
            <div className="halftone absolute inset-0 opacity-15" aria-hidden />
            <div className="relative">
              <Caption>Panel 1 — Meet the main character</Caption>
              <h2 className="mt-5 font-display text-4xl tracking-wide text-foreground sm:text-5xl">
                I&apos;m {profile.name}.
              </h2>
              <p className="mt-4 text-lg text-foreground/90">
                I am an enthusiastic Computer Science Engineering student who loves exploring
                technology, learning new things and experimenting with ideas.
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal className="md:col-span-2" from="right">
          <article className="comic-panel h-full bg-burgundy p-7">
            <GraduationCap className="h-10 w-10 text-paper" />
            <Caption>Panel 2 — The academy</Caption>
            <dl className="mt-5 space-y-3">
              <div>
                <dt className="comic-label text-xs text-paper/70">Degree</dt>
                <dd className="font-display text-2xl tracking-wide">{profile.degree}</dd>
              </div>
              <div>
                <dt className="comic-label text-xs text-paper/70">Branch</dt>
                <dd className="text-lg">{profile.branch}</dd>
              </div>
              <div>
                <dt className="comic-label text-xs text-paper/70">College</dt>
                <dd className="text-lg">{profile.college}</dd>
              </div>
              <div>
                <dt className="comic-label text-xs text-paper/70">Expected graduation</dt>
                <dd className="font-display text-2xl tracking-wide">{profile.graduation}</dd>
              </div>
            </dl>
          </article>
        </Reveal>

        <Reveal className="md:col-span-3" from="left">
          <article className="comic-panel h-full p-7">
            <Lightbulb className="h-9 w-9 text-crimson-glow" />
            <Caption>Panel 3 — The spark</Caption>
            <p className="mt-5 text-lg text-foreground/90">
              I am interested in artificial intelligence, software development, web development and
              mobile application development. I enjoy exploring different areas of technology and
              continuously improving my technical and creative abilities.
            </p>
          </article>
        </Reveal>

        <Reveal className="md:col-span-3" from="right" delay={0.1}>
          <article className="comic-panel h-full p-7">
            <Target className="h-9 w-9 text-crimson-glow" />
            <Caption>Panel 4 — The mission</Caption>
            <p className="mt-5 text-lg text-foreground/90">
              I aspire to become an AI-driven Software Engineer, secure a good career opportunity
              with a well-established organization, and work in a healthy, supportive environment
              surrounded by kind, encouraging and inspiring people.
            </p>
          </article>
        </Reveal>

        <Reveal className="md:col-span-6">
          <article className="comic-panel overflow-hidden bg-primary p-8 text-primary-foreground sm:p-12">
            <div className="halftone-light absolute inset-0 opacity-40" aria-hidden />
            <div className="relative mx-auto max-w-3xl text-center">
              <Heart className="anim-bob mx-auto h-12 w-12 fill-current" />
              <h2 className="comic-title mt-4 text-4xl sm:text-6xl">MY BIGGEST SUPPORT SYSTEM</h2>
              <p className="mt-6 text-xl leading-relaxed sm:text-2xl">
                &ldquo;Behind every dream is a beautiful support system. My parents, whose
                unconditional love, sacrifices and faith keep me going, and my friends, who make the
                journey brighter with their laughter, encouragement and presence, are an
                irreplaceable part of my story. I am grateful to have people who believe in me,
                stand beside me and remind me that I am never alone in this journey.&rdquo;
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal className="md:col-span-4" from="left">
          <article className="comic-panel h-full overflow-hidden bg-accent p-8">
            <div className="relative">
              <Sparkles className="anim-twinkle h-9 w-9 text-paper" />
              <h2 className="comic-title mt-3 text-4xl sm:text-5xl">THE DREAM</h2>
              <p className="mt-5 text-xl text-foreground">
                &ldquo;Build a fulfilling career, work with kind people, keep learning and
                eventually travel around the world.&rdquo;
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal className="md:col-span-2" from="right" delay={0.1}>
          <article className="comic-panel flex h-full flex-col justify-between p-7">
            <Plane className="anim-float h-10 w-10 text-crimson-glow" />
            <p className="mt-5 text-lg text-foreground/90">
              Beyond my professional aspirations, I dream of exploring new places, experiencing
              different cultures and making beautiful memories.
            </p>
            <p className="comic-label mt-5 text-xs text-muted-foreground">
              Enthusiastic · Curious · Ambitious · Creative
            </p>
          </article>
        </Reveal>
      </div>
    </>
  );
}
