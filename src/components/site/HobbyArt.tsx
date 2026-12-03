import { Brush, Drama, Hand, PenTool } from "lucide-react";

import type { HobbyId } from "@/content/portfolio";

const paper = "var(--paper)";
const red = "var(--crimson-glow)";

/** A tiny animated illustration for each of Soniya's interests. */
export function HobbyArt({ id }: { id: HobbyId }) {
  switch (id) {
    case "dance":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden>
          <path
            d="M22 60 Q40 44 30 26 M98 58 Q84 40 96 22"
            fill="none"
            stroke={red}
            strokeWidth={2}
            strokeDasharray="4 5"
            className="anim-dash"
          />
          <g
            className="anim-wiggle"
            fill="none"
            stroke={paper}
            strokeWidth={5}
            strokeLinecap="round"
          >
            <circle cx={60} cy={14} r={6} fill={paper} stroke="none" />
            <path d="M60 22 Q54 38 60 50 M60 28 Q76 22 88 10 M58 30 Q44 36 34 26 M60 50 Q74 54 80 72 M60 50 Q48 60 36 58" />
          </g>
        </svg>
      );
    case "singing":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden>
          {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110].map((x, i) => (
            <rect
              key={x}
              x={x - 3}
              y={40 - (14 + ((i * 7) % 22))}
              width={6}
              height={(14 + ((i * 7) % 22)) * 2}
              rx={3}
              fill={i % 3 === 0 ? red : paper}
              className="anim-bars"
              style={{ animationDelay: `${-i * 0.13}s`, transformOrigin: "center" }}
            />
          ))}
        </svg>
      );
    case "asl":
      return (
        <div className="flex h-full w-full items-center justify-center gap-3" aria-hidden>
          <Hand className="anim-wiggle h-14 w-14 text-paper" strokeWidth={1.6} />
          <span className="font-display text-3xl tracking-widest text-crimson-glow">ASL</span>
          <Hand
            className="anim-wiggle h-14 w-14 -scale-x-100 text-paper [animation-delay:-1.2s]"
            strokeWidth={1.6}
          />
        </div>
      );
    case "art":
      return (
        <div className="relative h-full w-full" aria-hidden>
          <svg viewBox="0 0 120 80" className="absolute inset-0 h-full w-full">
            <path
              d="M8 60 Q24 10 44 44 T80 34 T112 20"
              fill="none"
              stroke={red}
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray="8 6"
              className="anim-dash"
            />
            <path
              d="M12 70 H108 M12 16 H50"
              stroke={paper}
              strokeWidth={1}
              strokeDasharray="2 4"
              opacity={0.6}
            />
          </svg>
          <Brush
            className="anim-bob absolute right-5 bottom-3 h-10 w-10 text-paper"
            strokeWidth={1.6}
          />
        </div>
      );
    case "mimicry":
      return (
        <div className="relative flex h-full w-full items-center justify-center" aria-hidden>
          <Drama className="anim-wiggle h-16 w-16 text-paper" strokeWidth={1.4} />
          <span className="anim-twinkle absolute top-2 left-4 rounded-xl border-2 border-ink bg-paper px-2 font-display text-lg text-ink">
            HA!
          </span>
          <span className="anim-twinkle absolute right-4 bottom-2 rounded-xl border-2 border-ink bg-primary px-2 font-display text-lg text-primary-foreground [animation-delay:-1.2s]">
            ?!
          </span>
        </div>
      );
    case "conspiracy":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden>
          <rect x={6} y={10} width={26} height={20} fill={paper} transform="rotate(-6 19 20)" />
          <rect x={86} y={8} width={26} height={20} fill={paper} transform="rotate(5 99 18)" />
          <rect x={14} y={50} width={26} height={20} fill={paper} transform="rotate(4 27 60)" />
          <rect x={80} y={50} width={28} height={20} fill={paper} transform="rotate(-5 94 60)" />
          <polyline
            points="19,12 60,40 99,10 60,40 27,52 60,40 94,52"
            fill="none"
            stroke={red}
            strokeWidth={2}
            strokeDasharray="5 3"
            className="anim-dash"
          />
          {[
            [19, 12],
            [99, 10],
            [27, 52],
            [94, 52],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={3} fill={red} />
          ))}
          <circle cx={60} cy={40} r={11} fill="var(--ink)" stroke={paper} strokeWidth={2} />
          <text
            x={60}
            y={46}
            textAnchor="middle"
            fontSize={16}
            fontFamily="Bangers, Impact, sans-serif"
            fill={red}
            className="anim-twinkle"
          >
            ?
          </text>
        </svg>
      );
    case "space":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden>
          {[
            [12, 14],
            [30, 60],
            [48, 10],
            [100, 16],
            [108, 58],
            [84, 70],
            [20, 36],
            [70, 8],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={1.6}
              fill={paper}
              className="anim-twinkle"
              style={{ animationDelay: `${-i * 0.4}s` }}
            />
          ))}
          <g className="anim-bob">
            <circle cx={60} cy={40} r={18} fill="var(--smoke)" stroke={paper} strokeWidth={2} />
            <path
              d="M46 34 Q60 28 74 36 M48 46 Q60 52 72 46"
              stroke="var(--burgundy)"
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
            />
            <ellipse
              cx={60}
              cy={40}
              rx={32}
              ry={8}
              fill="none"
              stroke={red}
              strokeWidth={3}
              transform="rotate(-18 60 40)"
            />
          </g>
        </svg>
      );
    case "designing":
      return (
        <div className="relative h-full w-full" aria-hidden>
          <svg viewBox="0 0 120 80" className="absolute inset-0 h-full w-full">
            <path d="M14 62 C 30 6, 80 80, 104 18" fill="none" stroke={paper} strokeWidth={2.5} />
            <path
              d="M14 62 L34 22 M104 18 L84 58"
              stroke={red}
              strokeWidth={1.5}
              strokeDasharray="3 3"
              className="anim-dash"
            />
            <rect x={10} y={58} width={8} height={8} fill={red} />
            <rect x={100} y={14} width={8} height={8} fill={red} />
            <circle cx={34} cy={22} r={4} fill={paper} />
            <circle cx={84} cy={58} r={4} fill={paper} />
          </svg>
          <PenTool
            className="anim-bob absolute top-3 right-12 h-9 w-9 text-crimson-glow"
            strokeWidth={1.6}
          />
        </div>
      );
    case "ugc":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden>
          <rect
            x={42}
            y={6}
            width={36}
            height={68}
            rx={6}
            fill="var(--ink)"
            stroke={paper}
            strokeWidth={2.5}
          />
          <polygon points="54,30 54,50 70,40" fill={red} />
          <circle cx={49} cy={14} r={2.5} fill={red} className="anim-blink" />
          <text x={54} y={17} fontSize={7} fontFamily="Barlow Condensed, sans-serif" fill={paper}>
            REC
          </text>
          <g className="anim-bob" fill={red}>
            <path
              d="M20 30 q-6 -8 -12 0 q0 8 12 14 q12 -6 12 -14 q-6 -8 -12 0 Z"
              transform="scale(0.8) translate(6 10)"
            />
          </g>
          <g className="anim-bob [animation-delay:-1.4s]" fill={paper}>
            <path
              d="M100 44 q-6 -8 -12 0 q0 8 12 14 q12 -6 12 -14 q-6 -8 -12 0 Z"
              transform="scale(0.7) translate(42 14)"
            />
          </g>
        </svg>
      );
    case "photography":
      return (
        <div className="flex h-full w-full items-center justify-center">
          <span className="anim-bob text-6xl">📷</span>
          <span className="ml-4 font-display text-2xl text-paper">CLICK!</span>
        </div>
      );

    case "editing":
      return (
        <div className="flex h-full w-full items-center justify-center">
          <span className="anim-wiggle text-6xl">🎬</span>
          <span className="ml-4 font-display text-2xl text-paper">ACTION!</span>
        </div>
      );

    case "journaling":
      return (
        <div className="flex h-full w-full items-center justify-center">
          <span className="anim-bob text-6xl">📓</span>
          <span className="ml-4 font-display text-2xl text-paper">DEAR DIARY...</span>
        </div>
      );
  }
}
