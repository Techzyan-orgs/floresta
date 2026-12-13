import { AirVent, Bath, BrushCleaning, Cctv, Flame, Shirt, Tv, UtensilsCrossed, Wifi, type LucideIcon } from "lucide-react";
import type { CSSProperties, SVGProps } from "react";
import { amenities, laundry, type AmenityIcon } from "@/config/guest-house";
import { StarField } from "@/components/ornaments/Ornaments";
import { Reveal } from "./Reveal";

/** Reception desk (lucide style): a counter with a service bell on top. */
function FrontDesk({ strokeWidth = 2, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 11h20" />
      <path d="M4 11v9h16v-9" />
      <path d="M4 15h16" />
      <path d="M9 9a3 3 0 0 1 6 0" />
      <path d="M8.5 9h7" />
      <path d="M12 5v1" />
    </svg>
  );
}

const icons: Record<AmenityIcon, LucideIcon | typeof FrontDesk> = {
  ac: AirVent,
  bath: Bath,
  geyser: Flame,
  tv: Tv,
  wifi: Wifi,
  housekeeping: BrushCleaning,
  cctv: Cctv,
  desk: FrontDesk,
  restaurant: UtensilsCrossed,
};

/** Stagger index for the entrance: tiles arrive in a diagonal sweep (row + column); on phones, one after another (`--n`). */
const order = (i: number, cols = 3) => ({ "--i": Math.floor(i / cols) + (i % cols), "--n": i }) as CSSProperties;

/**
 * Amenities: a 3 × 3 grid of tiles (icon, title and two or three details each) beside a navy and brass Laundry card,
 * sized so the header, all tiles and the laundry card fit on one laptop screen.
 * Motion (styles/guest-house.css, "Amenities"): tiles rise in a diagonal sweep and their icons pop in, the laundry card
 * slides in and its shirt swings once; icons turn brass on hover. All of it is skipped with reduced motion.
 */
export function Amenities() {
  return (
    <Reveal className="gh-amenities grid gap-4 lg:grid-cols-12 lg:gap-6">
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:col-span-8">
        {amenities.map((a, i) => {
          const Icon = icons[a.icon];
          return (
            <li
              key={a.title}
              style={order(i)}
              className="gh-ri gh-tile group grid grid-cols-[minmax(0,8.25rem)_1fr] items-center gap-x-4 bg-surface p-4 sm:grid-cols-[2.5rem_1fr] sm:grid-rows-[auto_1fr] sm:items-start sm:px-5 sm:py-4"
            >
              {/* Phone: icon and heading on the left, details on the right. Wider: icon, then heading over details. */}
              <div className="flex flex-col items-start gap-2 sm:contents">
                <span className="gh-tile-icon grid size-10 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-soft-ink sm:row-span-2">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="font-display text-[0.9375rem] leading-snug text-ink sm:text-[1.0625rem]">{a.title}</h3>
              </div>
              <ul className="space-y-0.5 border-l border-line pl-3 text-[0.8125rem] leading-snug text-ink-muted sm:col-start-2 sm:mt-1.5 sm:border-l-0 sm:pl-0">
                {a.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-2 shrink-0 bg-accent" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <article
        style={{ "--i": 3 } as CSSProperties}
        className="gh-ri gh-laundry relative isolate flex flex-col overflow-hidden rounded-lg bg-deep p-6 text-on-deep shadow-raised sm:p-7 lg:col-span-4"
      >
        <StarField count={14} seed={44} aspect={0.8} tempo={1.7} />
        <p className="relative flex items-center gap-3 text-overline text-on-deep-accent">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Also on request
        </p>
        <span className="relative mt-5 grid size-12 place-items-center rounded-full border border-on-deep-accent/50 text-on-deep-accent">
          <Shirt className="gh-laundry-shirt size-6" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="relative mt-4 text-h2">{laundry.title}</h3>
        <p className="relative mt-3 text-on-deep/80">{laundry.text}</p>
        <ul className="relative mt-5 space-y-2 border-t border-on-deep/15 pt-4 text-sm text-on-deep/85">
          {laundry.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-on-deep-accent" />
              {pt}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}
