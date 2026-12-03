import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Comic speech bubble with a little tail pointing down to the hero below it. */
export function SpeechBubble({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "anim-pop relative rounded-2xl border-[3px] border-ink bg-paper px-4 py-2 text-center font-display text-lg leading-tight tracking-wide text-ink",
        className,
      )}
    >
      {children}
      <span className="absolute -bottom-[11px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-r-[3px] border-b-[3px] border-ink bg-paper" />
    </div>
  );
}
