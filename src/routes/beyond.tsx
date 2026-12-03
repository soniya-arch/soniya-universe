import { createFileRoute } from "@tanstack/react-router";

import { Groot } from "@/components/site/heroes";
import { HobbyArt } from "@/components/site/HobbyArt";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { hobbies } from "@/content/portfolio";

const description =
  "Beyond the superhero suit: dance, singing, ASL, art, mimicry, conspiracy theories, astronomy, designing and UGC — the many tabs open in Soniya's brain.";

export const Route = createFileRoute("/beyond")({
  head: () => ({
    meta: [
      { title: "Beyond the Superhero Suit — Soniya Madugula" },
      { name: "description", content: description },
      { property: "og:title", content: "Beyond the Superhero Suit — Soniya Madugula" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Beyond,
});

function Beyond() {
  return (
    <>
      <PageHeader
        chapter="Chapter 04"
        title="BEYOND THE SUPERHERO SUIT"
        intro="Who I am when the laptop is closed."
        bubble="I am Groot! (She has SO many hobbies.)"
        hero={<Groot className="anim-wiggle h-40 sm:h-48" />}
      />

      <section className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="comic-panel overflow-hidden bg-burgundy p-7 sm:p-10">
            <div className="halftone-light absolute inset-0 opacity-30" aria-hidden />
            <div className="relative">
              <h2 className="comic-title text-4xl text-foreground sm:text-6xl">
                MY BRAIN HAS TOO MANY TABS OPEN.
              </h2>
              <p className="mt-5 max-w-2xl text-lg text-foreground/90">
                From writing code to exploring the mysteries of the universe, my curiosity never
                logs out.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((hobby, i) => (
            <Reveal key={hobby.id} delay={(i % 3) * 0.1}>
              <article className="comic-panel group h-full overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:-rotate-1 hover:shadow-[8px_8px_0_0_var(--primary),var(--shadow-glow)]">
                <div className="relative h-40 border-b-[3px] border-paper bg-ink p-4 transition-transform duration-500 group-hover:scale-105">
                  <HobbyArt id={hobby.id} />
                </div>
                <div className="relative bg-card p-5">
                  <p className="comic-label text-xs text-crimson-glow">
                    Tab {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-2xl tracking-wide text-foreground">
                    {hobby.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{hobby.line}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
