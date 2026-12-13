import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "../cn";

/** §9.4 Buttons. One component, variants only. */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-sm whitespace-nowrap transition duration-200 ease-base active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-brand text-on-brand shadow-card hover:bg-brand-hover",
        accent: "bg-accent text-on-accent shadow-card hover:bg-accent-hover",
        secondary: "border border-line-strong bg-surface/60 text-ink backdrop-blur hover:border-ink-subtle hover:bg-surface",
        soft: "border border-brand/40 bg-brand-soft/60 text-brand-text backdrop-blur hover:bg-brand-soft",
        ghost: "text-ink-muted hover:bg-surface-2 hover:text-ink",
        whatsapp: "bg-whatsapp text-on-whatsapp shadow-card hover:bg-whatsapp-hover",
        onDeep: "bg-on-deep text-deep hover:bg-on-deep/90",
      },
      size: {
        md: "h-11 px-5",
        lg: "h-12 px-6 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariantProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

/** Plain anchor styled as a button. Use for in-page anchors and external links. */
export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & ButtonVariantProps) {
  return <a className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
