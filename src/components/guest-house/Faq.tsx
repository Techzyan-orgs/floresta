import { Plus } from "lucide-react";
import { faqs } from "@/config/guest-house";

/**
 * FAQ list: native <details> so it works without JavaScript and with the keyboard. The first answer starts open.
 * A brass plus turns into a cross when open; the smooth height change is in styles/guest-house.css (`.gh-faq`).
 */
export function Faq() {
  return (
    <div className="gh-faq border-t border-line-strong/50">
      {faqs.map((f, i) => (
        <details key={f.q} name="faq" open={i === 0} className="group border-b border-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-lg leading-snug text-ink md:text-xl">{f.q}</h3>
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 text-accent-text transition-transform duration-300 group-open:rotate-45"
            >
              <Plus className="size-4" strokeWidth={1.75} />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 pr-14 text-ink-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
