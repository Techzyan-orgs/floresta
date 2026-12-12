import { LEAF_PATH } from "./leaf";

/** 2–3 leaves drifting down the hero's sides, behind content (§7.5). */
export function FallingLeaves() {
  const leaves = [
    { left: "6%", delay: "0s", duration: "22s" },
    { left: "92%", delay: "-9s", duration: "26s" },
    { left: "55%", delay: "-15s", duration: "30s" },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden motion-safe:block">
      {leaves.map((l, i) => (
        <svg
          key={i}
          viewBox="-12 -12 24 24"
          className="absolute top-0 size-5 fill-leaf-mid opacity-0 motion-safe:animate-fall"
          style={{ left: l.left, animationDelay: l.delay, animationDuration: l.duration }}
        >
          <path d={LEAF_PATH} />
        </svg>
      ))}
    </div>
  );
}
