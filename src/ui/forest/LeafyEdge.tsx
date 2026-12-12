/** Rounded foliage silhouette on top of a section, in that section's own colour (§7.5). */
export function LeafyEdge({ fill }: { fill: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-6 h-7 w-full md:-top-8 md:h-9"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
    >
      <path
        fill={fill}
        d="M0 40 V26 C40 10 80 10 110 22 C140 6 190 4 220 20 C260 2 320 6 350 22 C380 10 420 8 455 24 C490 4 550 2 585 20 C620 8 660 10 690 24 C730 6 780 4 815 20 C850 8 900 6 935 24 C970 4 1030 6 1060 22 C1090 10 1140 8 1170 24 C1210 4 1260 6 1290 22 C1320 10 1370 8 1400 22 C1420 14 1430 16 1440 20 V40 Z"
      />
    </svg>
  );
}
