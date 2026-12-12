import { Leaf } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn";

/** §7.6 Placeholder wordmark until the real logo exists. `icon` replaces the default leaf mark. */
export function Wordmark({ suffix, className, onDeep, icon }: { suffix?: string; className?: string; onDeep?: boolean; icon?: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid size-9 place-items-center rounded-full border",
          onDeep ? "border-on-deep/30 text-on-deep" : "border-line bg-surface-2/70 text-brand-text",
        )}
        aria-hidden="true"
      >
        {icon ?? <Leaf className="size-5" strokeWidth={1.75} />}
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-2xl font-semibold tracking-tight", onDeep ? "text-on-deep" : "text-ink")}>Floresta</span>
        {suffix ? (
          <span className={cn("mt-1 text-overline", onDeep ? "text-on-deep/80" : "text-brand-text")}>
            {suffix}
          </span>
        ) : null}
      </span>
    </span>
  );
}
