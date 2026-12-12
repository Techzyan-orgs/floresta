import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "../cn";

/** §9.8 Chips and badges */
export const chipVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        brand: "bg-brand-soft text-brand-soft-ink",
        outline: "border border-brand/40 bg-surface/50 text-ink backdrop-blur",
        accent: "bg-accent-soft text-accent-soft-ink",
        honey: "bg-honey-chip text-honey-chip-ink",
        deep: "bg-deep/70 text-on-deep backdrop-blur",
      },
    },
    defaultVariants: { tone: "brand" },
  },
);

export function Chip({ className, tone, ...props }: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof chipVariants>) {
  return <span className={cn(chipVariants({ tone }), className)} {...props} />;
}
