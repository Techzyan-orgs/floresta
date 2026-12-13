import {
  AirVent,
  Bath,
  Cctv,
  ConciergeBell,
  Flame,
  Shirt,
  Sparkles,
  Tv,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { amenities, laundry, type AmenityIcon } from "@/config/guest-house";
import { StarField } from "@/components/ornaments/Ornaments";

const icons: Record<AmenityIcon, LucideIcon> = {
  ac: AirVent,
  bath: Bath,
  geyser: Flame,
  tv: Tv,
  wifi: Wifi,
  housekeeping: Sparkles,
  cctv: Cctv,
  desk: ConciergeBell,
  restaurant: UtensilsCrossed,
};

/**
 * Amenities: a 3 × 3 grid of compact tiles (one per amenity) beside a navy and brass Laundry card,
 * sized so the header, all tiles and the laundry card fit on one laptop screen.
 */
export function Amenities() {
  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:col-span-8">
        {amenities.map((a) => {
          const Icon = icons[a.icon];
          return (
            <li key={a.title} className="flex flex-col gap-3 bg-surface p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-brand-soft text-brand-soft-ink">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base leading-snug text-ink sm:text-[1.0625rem]">{a.title}</h3>
                <p className="mt-0.5 text-sm text-ink-muted">{a.text}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <article className="relative isolate flex flex-col overflow-hidden rounded-lg bg-deep p-6 text-on-deep shadow-raised sm:p-7 lg:col-span-4">
        <StarField count={14} seed={44} aspect={0.8} tempo={1.7} />
        <p className="relative flex items-center gap-3 text-overline text-on-deep-accent">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          Also on request
        </p>
        <span className="relative mt-5 grid size-12 place-items-center rounded-full border border-on-deep-accent/50 text-on-deep-accent">
          <Shirt className="size-6" strokeWidth={1.5} aria-hidden="true" />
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
    </div>
  );
}
