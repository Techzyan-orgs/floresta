import { cn } from "@/ui";
import type { CSSProperties } from "react";

/**
 * Small guest house marks (decorative, aria-hidden): a crescent moon, a four-point star and a still star scatter.
 * They stand in for the restaurant's leaves, sprigs and fireflies.
 */

export function Crescent({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-5", className)} fill="currentColor">
      <path d="M15.5 2.6a9.6 9.6 0 1 0 5.9 14.7A8 8 0 0 1 15.5 2.6Z" />
    </svg>
  );
}

export function Star4({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-3", className)} style={style} fill="currentColor">
      <path d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0Z" />
    </svg>
  );
}

/* Star colours: mostly white, some blue-white, a few pale gold or peach. */
const STAR_TINTS = ["255 255 255", "255 255 255", "255 255 255", "236 242 255", "222 232 255", "255 244 224", "255 232 214"];

type Star = { x: number; y: number; size: number; tint: string; lo: number; hi: number; dur: number; delay: number; glow: number; glint: boolean; bright: boolean; wide: boolean };

/**
 * Seeded jittered grid: one star per cell at a random spot inside it, so the sky is even but not regular,
 * and the server and the browser render the same layout. `aspect` is the area's rough width / height.
 */
function makeSky(count: number, seed: number, aspect: number): Star[] {
  let s = seed;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const cols = Math.max(1, Math.round(Math.sqrt(count * aspect)));
  const rows = Math.max(1, Math.ceil(count / cols));
  const stars: Star[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols && stars.length < count; c++) {
      const x = ((c + 0.12 + rnd() * 0.76) / cols) * 100;
      const y = ((r + 0.12 + rnd() * 0.76) / rows) * 100;
      // Magnitude: most stars faint and tiny, a handful bright.
      const m = rnd() ** 3;
      const bright = m > 0.55;
      const size = bright ? 2.4 + m * 1.6 : m > 0.2 ? 1.5 + m : 1 + m * 2.5;
      stars.push({
        x,
        y,
        size,
        tint: STAR_TINTS[Math.floor(rnd() * STAR_TINTS.length)],
        // Visible but calm: small stars 0.2–0.9, bright ones 0.45–1.
        lo: bright ? 0.45 : 0.2 + m * 0.15,
        hi: bright ? 1 : 0.75 + m * 0.15,
        dur: bright ? 4 + rnd() * 2 : 2.5 + rnd() * 3.5,
        delay: -rnd() * 8,
        glow: bright ? size * 3 : m > 0.2 ? size * 1.5 : 0,
        glint: false,
        bright,
        wide: rnd() < 0.3, // about 30% more stars on wide screens, spread across the whole grid
      });
    }
  }
  // A faint four-point glint on the two brightest stars.
  [...stars].sort((a, b) => b.size - a.size).slice(0, 2).forEach((st) => (st.glint = true));
  return stars;
}

/**
 * An even night-sky scatter: soft round points with a glow, realistic size and brightness spread, slight colour variety.
 * Each star twinkles on its own timing (CSS `gh-twinkle` / `gh-twinkle-bright` in styles/guest-house.css,
 * opacity and scale only; bright stars' glow swells a little more). With reduced motion they stay still.
 * Only for dark surfaces.
 */
export function StarField({
  className,
  count = 40,
  seed = 3,
  aspect = 1.6,
  tempo = 1,
}: {
  className?: string;
  count?: number;
  seed?: number;
  aspect?: number;
  /** Stretches every star's twinkle (2 = half as fast). The hero uses a slower, calmer sky. */
  tempo?: number;
}) {
  const stars = makeSky(count, seed, aspect);
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {stars.map((st, i) => (
        <span
          key={i}
          className={cn(
            "absolute rounded-full",
            st.bright ? "motion-safe:animate-gh-twinkle-bright" : "motion-safe:animate-gh-twinkle",
            st.wide && "hidden lg:block",
          )}
          style={
            {
              left: `${st.x.toFixed(2)}%`,
              top: `${st.y.toFixed(2)}%`,
              width: st.size,
              height: st.size,
              background: `radial-gradient(circle, rgb(${st.tint}) 0%, rgb(${st.tint} / 0.85) 45%, rgb(${st.tint} / 0) 100%)`,
              boxShadow: st.glow ? `0 0 ${st.glow.toFixed(1)}px ${(st.glow / 3).toFixed(1)}px rgb(${st.tint} / 0.35)` : undefined,
              opacity: ((st.lo + st.hi) / 2).toFixed(2),
              "--tw-lo": st.lo.toFixed(2),
              "--tw-hi": st.hi.toFixed(2),
              animationDuration: `${(st.dur * tempo).toFixed(2)}s`,
              animationDelay: `${(st.delay * tempo).toFixed(2)}s`,
            } as CSSProperties
          }
        >
          {st.glint ? (
            <>
              <span
                className="absolute left-1/2 top-1/2 h-px w-[9px] -translate-x-1/2 -translate-y-1/2 scale-x-[2.2]"
                style={{ background: `linear-gradient(90deg, transparent, rgb(${st.tint} / 0.55), transparent)` }}
              />
              <span
                className="absolute left-1/2 top-1/2 h-[9px] w-px -translate-x-1/2 -translate-y-1/2 scale-y-[2.2]"
                style={{ background: `linear-gradient(180deg, transparent, rgb(${st.tint} / 0.55), transparent)` }}
              />
            </>
          ) : null}
        </span>
      ))}
    </div>
  );
}
