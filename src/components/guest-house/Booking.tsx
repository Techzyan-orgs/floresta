"use client";

import { Button, Modal, WhatsAppIcon, type ButtonVariantProps } from "@/ui";
import { CalendarCheck } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { rooms } from "@/config/guest-house";
import { whatsappLink } from "@/config/site";

type Ctx = { openBooking: (roomId?: string) => void };
const BookingContext = createContext<Ctx | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

const field =
  "mt-1.5 block h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-base text-ink placeholder:text-ink-subtle focus-visible:border-brand sm:text-sm";
const label = "block text-sm font-medium text-ink";

/**
 * Booking enquiry. There is no booking backend yet, so the form composes a WhatsApp message
 * to the front desk. Swap `submit` for an API call once a reservations service exists.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [room, setRoom] = useState<string>(rooms[0].id);
  const maxGuests = rooms.find((r) => r.id === room)?.maxGuests ?? 4;

  function openBooking(roomId?: string) {
    if (roomId) setRoom(roomId);
    setOpen(true);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const roomName = rooms.find((r) => r.id === f.get("room"))?.name ?? "Any room";
    const lines = [
      "Hi Floresta Guest House! I'd like to book a room.",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Room: ${roomName}`,
      `Check-in: ${f.get("checkin")}`,
      `Check-out: ${f.get("checkout")}`,
      `Guests: ${f.get("guests")}`,
    ];
    const notes = String(f.get("notes") ?? "").trim();
    if (notes) lines.push(`Notes: ${notes}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    setOpen(false);
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Book a room"
        description="Send your dates to our front desk on WhatsApp. We'll confirm availability and your booking."
      >
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Your name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className={label}>
              Phone
              <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
            </label>
            <label className={label}>
              Check-in
              <input name="checkin" type="date" required min={today} className={field} />
            </label>
            <label className={label}>
              Check-out
              <input name="checkout" type="date" required min={today} className={field} />
            </label>
            <label className={label}>
              Room
              <select name="room" value={room} onChange={(e) => setRoom(e.target.value)} className={field}>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.sleeps})
                  </option>
                ))}
              </select>
            </label>
            <label className={label}>
              Guests
              <select name="guests" key={room} defaultValue={String(Math.min(2, maxGuests))} className={field}>
                {Array.from({ length: maxGuests }, (_, i) => String(i + 1)).map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
          </div>
          <label className={label}>
            Anything we should know? <span className="font-normal text-ink-subtle">(optional)</span>
            <textarea name="notes" rows={3} className={`${field} h-auto py-2`} />
          </label>
          <Button type="submit" size="lg" variant="whatsapp" className="w-full">
            <WhatsAppIcon /> Send on WhatsApp
          </Button>
        </form>
      </Modal>
    </BookingContext.Provider>
  );
}

export function BookButton({
  roomId,
  children,
  className,
  variant,
  size,
}: { roomId?: string; children?: ReactNode; className?: string } & ButtonVariantProps) {
  const { openBooking } = useBooking();
  return (
    <Button onClick={() => openBooking(roomId)} variant={variant} size={size} className={className}>
      {children ?? (
        <>
          <CalendarCheck aria-hidden="true" /> Book a room
        </>
      )}
    </Button>
  );
}
