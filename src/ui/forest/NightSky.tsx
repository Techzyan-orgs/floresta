import { seeded } from "./leaf";
import { Fireflies } from "./Fireflies";

function Tree({ x, h, seed }: { x: number; h: number; seed: number }) {
  const rnd = seeded(seed);
  const w = h * (0.45 + rnd() * 0.15);
  const tiers = 3 + Math.floor(rnd() * 2);
  return (
    <g>
      <rect x={x - 2} y={200 - h * 0.18} width="4" height={h * 0.18} />
      {Array.from({ length: tiers }).map((_, i) => {
        const top = 200 - h + (i * h * 0.6) / tiers;
        const base = top + h * 0.45;
        const half = (w / 2) * (0.55 + (i / tiers) * 0.6);
        return <path key={i} d={`M${x} ${top} L${x + half} ${base} L${x - half} ${base} Z`} />;
      })}
    </g>
  );
}

/** Footer background: star field plus whole, modest tree silhouettes along the bottom (§7.5). */
export function NightSky() {
  const rnd = seeded(91);
  const stars = Array.from({ length: 70 }).map(() => ({ x: rnd() * 100, y: rnd() * 70, s: rnd() }));
  const trees = Array.from({ length: 18 }).map((_, i) => ({ x: 30 + i * 80 + rnd() * 30, h: 60 + rnd() * 70 }));
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((st, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-on-deep motion-safe:animate-twinkle"
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: st.s > 0.85 ? 3 : st.s > 0.5 ? 2 : 1,
            height: st.s > 0.85 ? 3 : st.s > 0.5 ? 2 : 1,
            opacity: 0.25 + st.s * 0.6,
            animationDelay: `${-st.s * 6}s`,
            animationDuration: `${4 + st.s * 4}s`,
          }}
        />
      ))}
      <Fireflies always count={10} seed={7} />
      <svg className="absolute inset-x-0 bottom-0 h-32 w-full fill-black/35" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice">
        {trees.map((t, i) => (
          <Tree key={i} x={t.x} h={t.h} seed={i + 3} />
        ))}
      </svg>
    </div>
  );
}
