import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn";

/**
 * Checklist: a small leaf-shaped tick tile before each line. Use instead of decorative bullet icons.
 * `tone="accent"` uses the accent soft tile (clay in Forest).
 */
export function CheckList({
  items,
  tone = "brand",
  className,
}: {
  items: ReactNode[];
  tone?: "brand" | "accent";
  className?: string;
}) {
  const tile = tone === "accent" ? "bg-accent-soft text-accent-soft-ink" : "bg-brand-soft text-brand-soft-ink";
  return (
    <ul className={cn("space-y-2.5 text-sm text-ink-muted", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className={cn("mt-px grid size-5 shrink-0 place-items-center leaf-shape transition-colors duration-200", tile)}>
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
