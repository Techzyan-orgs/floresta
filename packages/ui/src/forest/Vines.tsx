import { LEAF_PATH, seeded } from "./leaf";

function Strand({ x, length, seed, delay }: { x: number; length: number; seed: number; delay: number }) {
  const rnd = seeded(seed);
  const leaves = Math.floor(length / 26);
  return (
    <g className="origin-top motion-safe:animate-sway" style={{ animationDelay: `${delay}s`, transformBox: "fill-box" }}>
      <path d={`M${x} 0 C ${x + 6} ${length * 0.3} ${x - 6} ${length * 0.6} ${x} ${length}`} className="fill-none stroke-leaf-mid" strokeWidth="1.5" />
      {Array.from({ length: leaves }).map((_, i) => {
        const y = 20 + i * 26;
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <path
            key={i}
            d={LEAF_PATH}
            className="fill-leaf-mid"
            transform={`translate(${x + side * 6} ${y}) rotate(${side * (40 + rnd() * 30)}) scale(${0.7 + rnd() * 0.3})`}
          />
        );
      })}
    </g>
  );
}

/** Hanging ivy on the hero's edges, md and up (§7.5). */
export function Vines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 inset-x-0 z-0 hidden overflow-hidden opacity-70 md:block">
      <svg className="absolute left-0 top-0 h-5/6 w-24" viewBox="0 0 96 600" preserveAspectRatio="xMinYMin meet">
        <Strand x={18} length={520} seed={3} delay={0} />
        <Strand x={52} length={360} seed={5} delay={-2} />
        <Strand x={80} length={240} seed={8} delay={-4} />
      </svg>
      <svg className="absolute right-0 top-0 h-5/6 w-24" viewBox="0 0 96 600" preserveAspectRatio="xMaxYMin meet">
        <Strand x={78} length={480} seed={11} delay={-1} />
        <Strand x={44} length={300} seed={13} delay={-3} />
        <Strand x={16} length={200} seed={17} delay={-5} />
      </svg>
    </div>
  );
}
