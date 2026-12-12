/** A single stylised leaf, pointing up, centred on 0,0, about 20 units tall. */
export const LEAF_PATH = "M0 -10 C 6 -6 6 5 0 10 C -6 5 -6 -6 0 -10 Z";

/** Deterministic pseudo-random so SSR and client markup match. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
