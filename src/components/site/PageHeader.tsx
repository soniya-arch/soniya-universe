import type { ReactNode } from "react";

import { SpeechBubble } from "./SpeechBubble";

type Props = {
  chapter: string;
  title: string;
  intro?: string;
  /** The cute hero for this page. */
  hero: ReactNode;
  bubble: string;
};

/** Top of every inner page: chapter number, big comic title and that page's hero. */
export function PageHeader({ chapter, title, intro, hero, bubble }: Props) {
  return (
    <header className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-14 pb-10 md:grid-cols-[minmax(0,1fr)_auto] md:pt-20">
      <div className="min-w-0">
        <p className="comic-label anim-fade-up text-sm text-crimson-glow">{chapter}</p>
        <h1 className="comic-title anim-fade-up mt-3 text-5xl text-foreground [animation-delay:0.1s] sm:text-7xl">
          {title}
        </h1>
        {intro ? (
          <p className="anim-fade-up mt-6 max-w-2xl text-lg text-muted-foreground [animation-delay:0.25s]">
            {intro}
          </p>
        ) : null}
        <div className="anim-fade-up mt-6 h-1.5 w-28 bg-primary [animation-delay:0.3s]" />
      </div>
      <div className="flex flex-col items-center gap-4 justify-self-center md:justify-self-end">
        <SpeechBubble className="max-w-52 [animation-delay:0.5s]">{bubble}</SpeechBubble>
        {hero}
      </div>
    </header>
  );
}
