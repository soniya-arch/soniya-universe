/** Soniya's own hero emblem: the letters SM on a crimson shield. */
export function SmEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="SM emblem" className={className}>
      <path
        d="M50 4 L92 20 V52 Q92 82 50 97 Q8 82 8 52 V20 Z"
        fill="var(--primary)"
        stroke="var(--paper)"
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <path
        d="M50 13 L83 26 V52 Q83 75 50 87 Q17 75 17 52 V26 Z"
        fill="var(--ink)"
        stroke="var(--ink)"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <text
        x={50}
        y={66}
        textAnchor="middle"
        fontSize={40}
        fontFamily="Bangers, Impact, sans-serif"
        fill="var(--paper)"
        stroke="var(--primary)"
        strokeWidth={1.2}
        letterSpacing={1}
      >
        SM
      </text>
    </svg>
  );
}
