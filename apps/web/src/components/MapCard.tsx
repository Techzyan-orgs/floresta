import { contact } from "@/config/site";

export function MapCard() {
  return (
    <div className="relative min-h-80 overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-card lg:min-h-full">
      <iframe
        title="Map showing Floresta in Kolkata"
        src={contact.mapEmbedUrl}
        className="absolute inset-0 size-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
