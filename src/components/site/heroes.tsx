import type { ReactNode } from "react";

/**
 * Small, cute, hand-drawn hero mascots. Every page shows a different one.
 * All share one chibi skeleton (big head, tiny body) so they feel like a set.
 */

const INK = {
  stroke: "var(--ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;

type HeroProps = { className?: string };

function star(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.42;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + radius * Math.cos(a)).toFixed(2)},${(cy + radius * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

function Mirror({ children }: { children: ReactNode }) {
  return <g transform="translate(120 0) scale(-1 1)">{children}</g>;
}

function Arm({
  side,
  rot = 0,
  sleeve,
  hand,
  children,
}: {
  side: "left" | "right";
  rot?: number;
  sleeve: string;
  hand: string;
  children?: ReactNode;
}) {
  const x = side === "left" ? 33 : 76;
  const sx = side === "left" ? 41 : 79;
  return (
    <g transform={`rotate(${rot} ${sx} 81)`}>
      <rect x={x} y={77} width={11} height={26} rx={5.5} fill={sleeve} {...INK} />
      {children}
      <circle cx={x + 5.5} cy={104} r={6.5} fill={hand} {...INK} />
    </g>
  );
}

function Legs({ leg, boot }: { leg: string; boot: string }) {
  return (
    <>
      <rect x={46} y={100} width={12} height={24} rx={5} fill={leg} {...INK} />
      <rect x={62} y={100} width={12} height={24} rx={5} fill={leg} {...INK} />
      <rect x={43} y={118} width={16} height={12} rx={6} fill={boot} {...INK} />
      <rect x={61} y={118} width={16} height={12} rx={6} fill={boot} {...INK} />
    </>
  );
}

function Torso({ fill, x = 43, w = 34 }: { fill: string; x?: number; w?: number }) {
  return <rect x={x} y={74} width={w} height={34} rx={11} fill={fill} {...INK} />;
}

function Eyes({ y = 50, dx = 12 }: { y?: number; dx?: number }) {
  return (
    <>
      <ellipse cx={60 - dx} cy={y} rx={4.6} ry={6.2} fill="var(--ink)" />
      <ellipse cx={60 + dx} cy={y} rx={4.6} ry={6.2} fill="var(--ink)" />
      <circle cx={60 - dx - 1.4} cy={y - 2.4} r={1.8} fill="var(--hero-white)" />
      <circle cx={60 + dx - 1.4} cy={y - 2.4} r={1.8} fill="var(--hero-white)" />
    </>
  );
}

function Blush({ y = 60 }: { y?: number }) {
  return (
    <>
      <ellipse cx={39} cy={y} rx={5} ry={3} fill="var(--hero-blush)" opacity={0.7} />
      <ellipse cx={81} cy={y} rx={5} ry={3} fill="var(--hero-blush)" opacity={0.7} />
    </>
  );
}

function Smile({ y = 62 }: { y?: number }) {
  return <path d={`M54 ${y} Q60 ${y + 6} 66 ${y}`} fill="none" {...INK} strokeWidth={2.4} />;
}

function Svg({
  label,
  className,
  viewBox = "0 0 120 136",
  children,
}: {
  label: string;
  className?: string | undefined;
  viewBox?: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={className} overflow="visible">
      {children}
    </svg>
  );
}

/* ---------- Spider hero ---------- */

function SpideyBody() {
  const eye = (
    <path
      d="M33 45 Q43 36 54 50 Q47 63 37 57 Q31 52 33 45 Z"
      fill="var(--hero-white)"
      {...INK}
      strokeWidth={3.4}
    />
  );
  return (
    <>
      <Legs leg="var(--hero-blue)" boot="var(--hero-red)" />
      <Torso fill="var(--hero-red)" />
      <path
        d="M43 92 H77 V100 Q77 108 66 108 H54 Q43 108 43 100 Z"
        fill="var(--hero-blue)"
        {...INK}
      />
      <path
        d="M60 80 v9 M56 82 l-4 -3 M64 82 l4 -3 M56 87 l-4 3 M64 87 l4 3"
        fill="none"
        {...INK}
        strokeWidth={1.8}
      />
      <Arm side="left" rot={150} sleeve="var(--hero-blue)" hand="var(--hero-red)" />
      <Arm side="right" rot={-20} sleeve="var(--hero-blue)" hand="var(--hero-red)" />
      <circle cx={60} cy={46} r={32} fill="var(--hero-red)" {...INK} />
      <g fill="none" stroke="var(--ink)" strokeWidth={0.9} opacity={0.55}>
        <path d="M60 14 V78 M30 34 L90 62 M90 34 L30 62 M28 48 H92" />
        <path d="M48 30 Q60 36 72 30 M40 40 Q60 52 80 40 M40 62 Q60 54 80 62 M48 70 Q60 64 72 70" />
      </g>
      {eye}
      <Mirror>{eye}</Mirror>
    </>
  );
}

/** Upside-down, hanging from a web thread. Sway the wrapper from the top. */
export function Spidey({ className }: HeroProps) {
  return (
    <Svg
      label="Cute Spider-Man hanging upside down from a web"
      className={className}
      viewBox="0 0 120 236"
    >
      <line
        x1={60}
        y1={0}
        x2={60}
        y2={104}
        stroke="var(--hero-white)"
        strokeWidth={2.2}
        strokeDasharray="1 0"
      />
      <g transform="translate(0 98) rotate(180 60 68)">
        <SpideyBody />
      </g>
    </Svg>
  );
}

/** Upright version, used on small cards. */
export function SpideyStanding({ className }: HeroProps) {
  return (
    <Svg label="Cute Spider-Man waving" className={className}>
      <SpideyBody />
    </Svg>
  );
}

/* ---------- Armoured hero ---------- */

export function IronMan({ className }: HeroProps) {
  return (
    <Svg label="Cute Iron Man hovering" className={className} viewBox="0 0 120 152">
      <g className="anim-flicker">
        <path d="M45 130 Q51 152 51 152 Q57 140 57 130 Z" fill="var(--hero-orange)" />
        <path d="M63 130 Q69 152 69 152 Q75 140 75 130 Z" fill="var(--hero-orange)" />
        <path d="M48 130 Q51 142 54 130 Z M66 130 Q69 142 72 130 Z" fill="var(--hero-yellow)" />
      </g>
      <Legs leg="var(--hero-gold)" boot="var(--hero-red)" />
      <Torso fill="var(--hero-red)" />
      <circle
        cx={60}
        cy={88}
        r={6.5}
        fill="var(--hero-cyan)"
        {...INK}
        strokeWidth={2.4}
        className="anim-twinkle"
      />
      <Arm side="left" rot={25} sleeve="var(--hero-gold)" hand="var(--hero-red)" />
      <Arm side="right" rot={-150} sleeve="var(--hero-gold)" hand="var(--hero-red)">
        <circle
          cx={81.5}
          cy={104}
          r={10}
          fill="var(--hero-cyan)"
          opacity={0.45}
          className="anim-twinkle"
        />
      </Arm>
      <circle cx={60} cy={46} r={32} fill="var(--hero-red)" {...INK} />
      <path d="M36 40 Q60 26 84 40 L81 62 Q60 80 39 62 Z" fill="var(--hero-gold)" {...INK} />
      <rect
        x={42}
        y={46}
        width={14}
        height={8}
        rx={4}
        fill="var(--hero-cyan)"
        {...INK}
        strokeWidth={2}
      />
      <rect
        x={64}
        y={46}
        width={14}
        height={8}
        rx={4}
        fill="var(--hero-cyan)"
        {...INK}
        strokeWidth={2}
      />
      <path d="M54 66 H66" {...INK} strokeWidth={2.4} />
    </Svg>
  );
}

/* ---------- Shield hero ---------- */

export function Cap({ className }: HeroProps) {
  return (
    <Svg label="Cute Captain America holding his shield" className={className}>
      <Legs leg="var(--hero-blue)" boot="var(--hero-red)" />
      <Torso fill="var(--hero-blue)" />
      <rect x={45} y={95} width={30} height={9} fill="var(--hero-white)" />
      <path d="M50 95 v9 M58 95 v9 M66 95 v9" stroke="var(--hero-red)" strokeWidth={4} />
      <polygon points={star(60, 85, 7)} fill="var(--hero-white)" />
      <Arm side="right" rot={-155} sleeve="var(--hero-blue)" hand="var(--hero-red)" />
      <Arm side="left" rot={20} sleeve="var(--hero-blue)" hand="var(--hero-red)" />
      <g transform="translate(30 100)">
        <circle r={19} fill="var(--hero-red)" {...INK} />
        <circle r={14} fill="var(--hero-white)" />
        <circle r={10} fill="var(--hero-red)" />
        <circle r={6.5} fill="var(--hero-blue)" />
        <polygon points={star(0, 0, 5.5)} fill="var(--hero-white)" />
      </g>
      <path
        d="M31 34 Q16 28 14 16 Q26 20 36 26 Z"
        fill="var(--hero-white)"
        {...INK}
        strokeWidth={2.4}
      />
      <Mirror>
        <path
          d="M31 34 Q16 28 14 16 Q26 20 36 26 Z"
          fill="var(--hero-white)"
          {...INK}
          strokeWidth={2.4}
        />
      </Mirror>
      <circle cx={60} cy={46} r={32} fill="var(--hero-blue)" {...INK} />
      <path d="M29.6 56 A32 32 0 0 0 90.4 56 Z" fill="var(--hero-skin)" {...INK} />
      <ellipse cx={48} cy={47} rx={6.4} ry={7.4} fill="var(--hero-white)" />
      <ellipse cx={72} cy={47} rx={6.4} ry={7.4} fill="var(--hero-white)" />
      <Eyes y={48} />
      <text
        x={60}
        y={33}
        textAnchor="middle"
        fontSize={17}
        fontWeight={900}
        fontFamily="Arial, sans-serif"
        fill="var(--hero-white)"
      >
        A
      </text>
      <Blush y={64} />
      <Smile y={65} />
    </Svg>
  );
}

/* ---------- Thunder hero ---------- */

export function Thor({ className }: HeroProps) {
  return (
    <Svg label="Cute Thor raising his hammer" className={className} viewBox="-6 -22 132 158">
      <path d="M40 78 Q26 108 30 130 L90 130 Q94 108 80 78 Z" fill="var(--hero-red)" {...INK} />
      <path d="M26 44 Q22 84 36 90 L84 90 Q98 84 94 44 Z" fill="var(--hero-yellow)" {...INK} />
      <Legs leg="var(--hero-navy)" boot="var(--hero-steel)" />
      <Torso fill="var(--hero-navy)" />
      <circle cx={52} cy={86} r={4} fill="var(--hero-steel)" {...INK} strokeWidth={2} />
      <circle cx={68} cy={86} r={4} fill="var(--hero-steel)" {...INK} strokeWidth={2} />
      <circle cx={52} cy={98} r={4} fill="var(--hero-steel)" {...INK} strokeWidth={2} />
      <circle cx={68} cy={98} r={4} fill="var(--hero-steel)" {...INK} strokeWidth={2} />
      <Arm side="left" rot={20} sleeve="var(--hero-skin)" hand="var(--hero-skin)" />
      <Arm side="right" rot={-150} sleeve="var(--hero-skin)" hand="var(--hero-skin)">
        <rect
          x={79}
          y={100}
          width={5}
          height={30}
          rx={2}
          fill="var(--hero-wood)"
          {...INK}
          strokeWidth={2.4}
        />
        <rect x={68} y={124} width={27} height={18} rx={3} fill="var(--hero-steel)" {...INK} />
      </Arm>
      <polygon
        points="112,-18 100,2 108,2 98,22 120,-4 110,-4"
        fill="var(--hero-yellow)"
        {...INK}
        strokeWidth={2}
        className="anim-blink"
      />
      <circle cx={60} cy={46} r={32} fill="var(--hero-skin)" {...INK} />
      <path
        d="M30 36 Q14 26 16 6 Q28 14 38 24 Z"
        fill="var(--hero-white)"
        {...INK}
        strokeWidth={2.4}
      />
      <Mirror>
        <path
          d="M30 36 Q14 26 16 6 Q28 14 38 24 Z"
          fill="var(--hero-white)"
          {...INK}
          strokeWidth={2.4}
        />
      </Mirror>
      <path d="M29 38 A32 32 0 0 1 91 38 Z" fill="var(--hero-steel)" {...INK} />
      <Eyes y={52} />
      <Blush y={62} />
      <Smile y={63} />
    </Svg>
  );
}

/* ---------- Big green hero ---------- */

export function Hulk({ className }: HeroProps) {
  return (
    <Svg label="Cute Hulk flexing" className={className}>
      <rect x={44} y={100} width={14} height={26} rx={6} fill="var(--hero-green)" {...INK} />
      <rect x={62} y={100} width={14} height={26} rx={6} fill="var(--hero-green)" {...INK} />
      <rect x={41} y={120} width={18} height={11} rx={5.5} fill="var(--hero-green)" {...INK} />
      <rect x={61} y={120} width={18} height={11} rx={5.5} fill="var(--hero-green)" {...INK} />
      <Torso fill="var(--hero-green)" x={38} w={44} />
      <path
        d="M38 96 H82 V102 Q82 112 72 112 L66 106 H54 L48 112 Q38 112 38 102 Z"
        fill="var(--hero-purple)"
        {...INK}
      />
      <g transform="translate(-5 0)">
        <Arm side="left" rot={140} sleeve="var(--hero-green)" hand="var(--hero-green)" />
      </g>
      <g transform="translate(5 0)">
        <Arm side="right" rot={-140} sleeve="var(--hero-green)" hand="var(--hero-green)" />
      </g>
      <circle cx={60} cy={46} r={32} fill="var(--hero-green)" {...INK} />
      <path
        d="M29 38 Q30 10 60 11 Q90 10 91 38 Q82 28 74 34 Q66 24 58 33 Q48 25 40 33 Q34 30 29 38 Z"
        fill="var(--ink)"
      />
      <path d="M40 41 L54 45 M80 41 L66 45" {...INK} strokeWidth={3.6} />
      <Eyes y={53} />
      <Blush y={63} />
      <path d="M54 67 Q60 62 66 67" fill="none" {...INK} strokeWidth={2.4} />
    </Svg>
  );
}

/* ---------- Tree buddy ---------- */

export function Groot({ className }: HeroProps) {
  const twig = (d: string) => (
    <>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth={9} strokeLinecap="round" />
      <path d={d} fill="none" stroke="var(--hero-wood)" strokeWidth={4.5} strokeLinecap="round" />
    </>
  );
  return (
    <Svg label="Cute baby Groot dancing" className={className} viewBox="0 -8 120 144">
      {twig("M46 22 L40 4")}
      {twig("M60 20 L61 -2")}
      {twig("M74 22 L82 6")}
      <ellipse
        cx={36}
        cy={2}
        rx={7}
        ry={4}
        fill="var(--hero-leaf)"
        {...INK}
        strokeWidth={2}
        transform="rotate(-30 36 2)"
      />
      <ellipse
        cx={88}
        cy={4}
        rx={7}
        ry={4}
        fill="var(--hero-leaf)"
        {...INK}
        strokeWidth={2}
        transform="rotate(30 88 4)"
      />
      <rect x={47} y={102} width={10} height={24} rx={5} fill="var(--hero-wood)" {...INK} />
      <rect x={63} y={102} width={10} height={24} rx={5} fill="var(--hero-wood)" {...INK} />
      <rect x={47} y={74} width={26} height={34} rx={10} fill="var(--hero-wood)" {...INK} />
      <path
        d="M54 82 v14 M62 86 v16 M68 80 v10"
        stroke="var(--hero-wood-dark)"
        strokeWidth={2}
        strokeLinecap="round"
      />
      {twig("M49 82 L30 66")}
      {twig("M71 82 L92 92")}
      <ellipse
        cx={26}
        cy={62}
        rx={6}
        ry={3.6}
        fill="var(--hero-leaf)"
        {...INK}
        strokeWidth={2}
        transform="rotate(40 26 62)"
      />
      <rect x={32} y={16} width={56} height={62} rx={26} fill="var(--hero-wood)" {...INK} />
      <path
        d="M42 28 v10 M78 30 v12 M60 22 v6"
        stroke="var(--hero-wood-dark)"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Eyes y={50} dx={13} />
      <Blush y={61} />
      <Smile y={62} />
    </Svg>
  );
}

/* ---------- Sorcerer ---------- */

export function Strange({ className }: HeroProps) {
  return (
    <Svg label="Cute Doctor Strange casting a spell" className={className} viewBox="-22 0 142 136">
      <path d="M38 78 Q24 110 28 130 L92 130 Q96 110 82 78 Z" fill="var(--hero-red)" {...INK} />
      <path d="M44 80 L22 58 L30 96 Z" fill="var(--hero-red)" {...INK} />
      <Mirror>
        <path d="M44 80 L22 58 L30 96 Z" fill="var(--hero-red)" {...INK} />
      </Mirror>
      <Legs leg="var(--hero-navy)" boot="var(--hero-wood-dark)" />
      <Torso fill="var(--hero-blue)" />
      <rect x={43} y={96} width={34} height={6} fill="var(--hero-wood)" {...INK} strokeWidth={2} />
      <circle cx={60} cy={86} r={6} fill="var(--hero-gold)" {...INK} strokeWidth={2.4} />
      <circle cx={60} cy={86} r={2.4} fill="var(--hero-green)" className="anim-twinkle" />
      <Arm side="right" rot={-20} sleeve="var(--hero-blue)" hand="var(--hero-gold)" />
      <Arm side="left" rot={120} sleeve="var(--hero-blue)" hand="var(--hero-gold)" />
      <g className="anim-spin-slow" fill="none" stroke="var(--hero-orange)" strokeWidth={2}>
        <circle cx={6} cy={62} r={18} />
        <circle cx={6} cy={62} r={12} strokeDasharray="4 3" />
        <rect x={-6.7} y={49.3} width={25.4} height={25.4} />
        <rect x={-6.7} y={49.3} width={25.4} height={25.4} transform="rotate(45 6 62)" />
      </g>
      <circle cx={60} cy={46} r={32} fill="var(--hero-skin)" {...INK} />
      <path
        d="M29 40 A32 32 0 0 1 91 40 Q78 30 66 36 Q56 28 44 36 Q36 34 29 40 Z"
        fill="var(--ink)"
      />
      <path d="M30 40 Q32 32 38 30 L36 40 Z" fill="var(--hero-steel)" />
      <Mirror>
        <path d="M30 40 Q32 32 38 30 L36 40 Z" fill="var(--hero-steel)" />
      </Mirror>
      <Eyes y={51} />
      <Blush y={61} />
      <path d="M52 63 Q60 59 68 63" fill="none" {...INK} strokeWidth={3} />
      <path d="M56 68 Q60 76 64 68 Z" fill="var(--ink)" />
    </Svg>
  );
}

/* ---------- Clawed hero ---------- */

export function Wolverine({ className }: HeroProps) {
  const fin = <path d="M40 52 Q22 34 12 8 Q36 18 56 46 Z" fill="var(--ink)" />;
  const claws = (
    <path
      d="M77 108 v16 M81.5 110 v17 M86 108 v16"
      stroke="var(--hero-steel)"
      strokeWidth={2.6}
      strokeLinecap="round"
    />
  );
  return (
    <Svg label="Cute Wolverine showing his claws" className={className} viewBox="-8 0 136 136">
      <Legs leg="var(--hero-yellow)" boot="var(--hero-blue)" />
      <Torso fill="var(--hero-yellow)" />
      <path
        d="M43 96 H77 V100 Q77 108 66 108 H54 Q43 108 43 100 Z"
        fill="var(--hero-blue)"
        {...INK}
      />
      <path d="M44 82 l8 3 l-8 3 Z M76 82 l-8 3 l8 3 Z" fill="var(--ink)" />
      <rect
        x={55}
        y={93}
        width={10}
        height={7}
        rx={1.5}
        fill="var(--hero-red)"
        {...INK}
        strokeWidth={2}
      />
      <Arm side="left" rot={35} sleeve="var(--hero-yellow)" hand="var(--hero-blue)">
        <g transform="translate(-43 0)">{claws}</g>
      </Arm>
      <Arm side="right" rot={-35} sleeve="var(--hero-yellow)" hand="var(--hero-blue)">
        {claws}
      </Arm>
      <circle cx={60} cy={46} r={32} fill="var(--hero-yellow)" {...INK} />
      <path d="M29.6 56 A32 32 0 0 0 90.4 56 Z" fill="var(--hero-skin)" {...INK} />
      {fin}
      <Mirror>{fin}</Mirror>
      <ellipse
        cx={47}
        cy={45}
        rx={5.6}
        ry={4}
        fill="var(--hero-white)"
        transform="rotate(20 47 45)"
      />
      <ellipse
        cx={73}
        cy={45}
        rx={5.6}
        ry={4}
        fill="var(--hero-white)"
        transform="rotate(-20 73 45)"
      />
      <Blush y={64} />
      <path d="M53 66 Q60 71 68 63" fill="none" {...INK} strokeWidth={2.4} />
    </Svg>
  );
}
