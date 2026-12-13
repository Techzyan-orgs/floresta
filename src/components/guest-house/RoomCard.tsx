import { Card, Chip } from "@/ui";
import { Check, Users } from "lucide-react";
import Image from "next/image";
import type { Room } from "@/config/guest-house";
import { BookButton } from "./Booking";

/**
 * Room card, laid out wide so a whole room (photos, details and the Book button) fits on one screen:
 * on large screens photos sit on the left (one main photo and two stacked thumbnails) and details on the right;
 * on phones the main photo sits on top with a short details block and the Book button right below.
 */
export function RoomCard({ room }: { room: Room }) {
  const [main, ...thumbs] = room.images;
  return (
    <Card className="group grid overflow-hidden lg:min-h-80 lg:grid-cols-12">
      <div className="grid gap-2 p-2 lg:col-span-7 lg:grid-cols-3 lg:grid-rows-2">
        <div className="relative aspect-16/9 overflow-hidden rounded-md bg-surface-2 lg:col-span-2 lg:row-span-2 lg:aspect-auto">
          <Image
            src={main.src}
            alt={main.alt}
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          {room.badge ? (
            <Chip tone={room.tone ?? "honey"} className="absolute left-3 top-3 shadow-card">
              {room.badge}
            </Chip>
          ) : null}
        </div>
        {thumbs.slice(0, 2).map((t) => (
          <div key={t.src} className="relative hidden overflow-hidden rounded-md bg-surface-2 lg:block">
            <Image src={t.src} alt={t.alt} fill sizes="18vw" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="flex flex-col p-4 sm:p-5 lg:col-span-5 lg:py-6 lg:pl-4 lg:pr-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-h3 text-ink">{room.name}</h3>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ink-subtle">
            <Users className="size-4" strokeWidth={1.75} aria-hidden="true" /> {room.sleeps}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{room.summary}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-ink-muted">
          {room.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Check className="size-4 shrink-0 text-brand-text" strokeWidth={1.75} aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>
        {room.extras?.length ? (
          <div className="mt-3 rounded-md border border-accent/40 bg-accent-soft px-3 py-2.5">
            <p className="text-overline text-accent-soft-ink">Extra in the {room.name}</p>
            <ul className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-accent-soft-ink">
              {room.extras.map((e) => (
                <li key={e} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-accent-text" strokeWidth={2.25} aria-hidden="true" /> {e}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="flex-1" />
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <div>
            {room.priceFrom ? (
              <>
                <p className="text-xs text-ink-subtle">From, per night</p>
                <p className="text-price text-ink">₹{room.priceFrom.toLocaleString("en-IN")}</p>
              </>
            ) : (
              <>
                <p className="text-xs text-ink-subtle">Rate per night</p>
                <p className="text-sm font-semibold text-ink">Ask for today&apos;s rate</p>
              </>
            )}
          </div>
          <BookButton roomId={room.id}>Book {room.name}</BookButton>
        </div>
      </div>
    </Card>
  );
}
