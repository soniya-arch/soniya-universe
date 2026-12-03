/** Always-moving comic atmosphere behind every page: halftone dots, smoke, red light, embers. */
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 2 + (i % 4),
  delay: -((i * 1.7) % 14),
  duration: 11 + (i % 6) * 2,
}));

export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-background via-background to-burgundy/40" />
      <div className="halftone absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <div className="halftone-light absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_60%)]" />
      <div className="anim-light absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
      <div className="anim-drift absolute top-1/3 -left-40 h-[420px] w-[620px] rounded-full bg-smoke/25 blur-3xl" />
      <div className="anim-drift absolute -right-40 bottom-0 h-[420px] w-[620px] rounded-full bg-burgundy/40 blur-3xl [animation-delay:-12s]" />
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="anim-rise absolute bottom-[-10px] rounded-full bg-crimson-glow/70"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
