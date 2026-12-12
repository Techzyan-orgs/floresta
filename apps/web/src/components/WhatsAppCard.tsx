import { WhatsAppIcon, cn } from "@floresta/ui";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/config/site";

/** Highlighted WhatsApp contact card, used in the "Location & contact" section. */
export function WhatsAppCard({
  href,
  title = "Chat on WhatsApp",
  text,
  className,
}: {
  href: string;
  title?: string;
  text: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={`${title} (opens WhatsApp)`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl border border-whatsapp-line/50 bg-whatsapp-soft p-5 shadow-card",
        "transition duration-200 ease-base hover:-translate-y-0.5 hover:border-whatsapp-line hover:shadow-raised",
        className,
      )}
    >
      {/* Faint oversized mark as a watermark */}
      <WhatsAppIcon className="pointer-events-none absolute -right-6 -bottom-8 size-36 text-whatsapp-mark opacity-10 transition duration-500 group-hover:-rotate-12 group-hover:opacity-20" />
      <div className="relative flex items-center gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-whatsapp-mark text-on-whatsapp-mark shadow-card ring-4 ring-whatsapp-mark/20 transition duration-300 group-hover:scale-105 group-hover:ring-whatsapp-mark/30">
          <WhatsAppIcon className="size-6" />
        </span>
        <div className="min-w-0">
          <p className="text-h4 text-whatsapp-ink">{title}</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-ink">{contact.phoneDisplay}</p>
        </div>
      </div>
      <p className="relative mt-3 text-sm text-ink-muted">{text}</p>
      <span className="relative mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-on-whatsapp shadow-card transition duration-200 group-hover:bg-whatsapp-hover">
        Start a chat
        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </a>
  );
}
