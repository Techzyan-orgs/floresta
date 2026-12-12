import { LEAF_PATH, seeded } from "./leaf";

type Side = "left" | "right";

function Cluster({ side, seed }: { side: Side; seed: number }) {
  const rnd = seeded(seed);
  const layers = [
    { cls: "fill-leaf-far opacity-50", count: 16, scale: 1.5 },
    { cls: "fill-leaf-mid opacity-70", count: 14, scale: 1.3 },
    { cls: "fill-leaf-near opacity-90", count: 12, scale: 1.15 },
  ];
  return (
    <svg
      viewBox="0 0 260 200"
      className={`absolute top-0 h-40 w-52 md:h-64 md:w-80 ${side === "left" ? "left-0" : "right-0 -scale-x-100"}`}
    >
      {/* branch */}
      <path d="M-10 20 C 60 30 110 60 170 50 C 200 46 225 30 250 34" className="fill-none stroke-leaf-mid" strokeWidth="3" opacity="0.6" />
      {layers.map((layer, li) => (
        <g key={li} className={`${layer.cls} origin-top-left motion-safe:animate-sway`} style={{ animationDelay: `${li * -1.7}s` }}>
          {Array.from({ length: layer.count }).map((_, i) => {
            const t = i / layer.count;
            const x = 10 + t * 220 + rnd() * 20;
            const y = 18 + Math.sin(t * Math.PI) * 30 + rnd() * (90 - t * 50) + li * 8;
            const r = -60 + rnd() * 140;
            return <path key={i} d={LEAF_PATH} transform={`translate(${x} ${y}) rotate(${r}) scale(${layer.scale + rnd() * 0.5})`} />;
          })}
        </g>
      ))}
    </svg>
  );
}

/** Branch clusters at the hero's top corners (§7.5). Decorative only. */
export function Canopy() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-64 overflow-hidden">
      <Cluster side="left" seed={7} />
      <Cluster side="right" seed={19} />
    </div>
  );
}
