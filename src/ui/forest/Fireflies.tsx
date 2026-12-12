import { seeded } from "./leaf";
import { cn } from "../cn";

/** Twinkling dots. In the hero they only show in the dark theme; the footer always has them (§7.5). */
export function Fireflies({ count = 18, always = false, seed = 42 }: { count?: number; always?: boolean; seed?: number }) {
  const rnd = seeded(seed);
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", !always && "hidden dark:block")}>
      {Array.from({ length: count }).map((_, i) => {
        const size = 2 + Math.round(rnd() * 3);
        return (
          <span
            key={i}
            className="absolute rounded-full bg-honey-chip-ink motion-safe:animate-twinkle"
            style={{
              left: `${rnd() * 100}%`,
              top: `${rnd() * 100}%`,
              width: size,
              height: size,
              boxShadow: "0 0 8px 2px rgb(232 184 90 / 0.45)",
              animationDelay: `${-rnd() * 4}s`,
              animationDuration: `${3 + rnd() * 3}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Soft sunbeams for the light theme (§7.5: light = sunbeams, dark = fireflies). */
export function Sunbeams() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden dark:hidden">
      <div
        className="absolute -inset-y-20 left-1/4 w-40 -rotate-12 opacity-40 blur-2xl"
        style={{ background: "linear-gradient(to bottom, rgb(255 244 214 / 0.9), transparent 70%)" }}
      />
      <div
        className="absolute -inset-y-10 left-1/2 w-24 -rotate-12 opacity-30 blur-2xl"
        style={{ background: "linear-gradient(to bottom, rgb(255 244 214 / 0.9), transparent 70%)" }}
      />
    </div>
  );
}
