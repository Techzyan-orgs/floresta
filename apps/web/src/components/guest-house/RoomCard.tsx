import { Card, Chip } from "@floresta/ui";
import { Check, Users } from "lucide-react";
import Image from "next/image";
import type { Room } from "@/config/guest-house";
import { BookButton } from "./Booking";

/** Mirrors the restaurant site's Specialties card: 16:10 image, badge, title, details, price row + action. */
export function RoomCard({ room }: { room: Room }) {
  const [main, ...thumbs] = room.images;
  return (
    <Card interactive className="group flex flex-col overflow-hidden">
      <div className="relative m-2 aspect-16/10 overflow-hidden rounded-xl bg-surface-2">
        <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
        {room.badge ? (
          <Chip tone={room.tone ?? "honey"} className="absolute left-3 top-3 shadow-card">
            {room.badge}
          </Chip>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-2 px-2">
        {thumbs.map((t) => (
          <div key={t.src} className="relative aspect-16/10 overflow-hidden rounded-xl bg-surface-2">
            <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1024px) 15vw, 50vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-h4 text-ink">{room.name}</h3>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ink-subtle">
            <Users className="size-4" strokeWidth={1.75} aria-hidden="true" /> {room.sleeps}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-muted">{room.summary}</p>
        <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm text-ink-muted sm:grid-cols-2">
          {room.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Check className="size-4 shrink-0 text-brand-text" strokeWidth={1.75} aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>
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
          <BookButton roomId={room.id}>Book</BookButton>
        </div>
      </div>
    </Card>
  );
}
