import Image from "next/image";
import { cn } from "@/ui";

/**
 * Floresta logo for the guest house header: the tree-and-house mark from the Floresta logo
 * (brass on light, gold on dark) with "Floresta" in the Garamond italic and "Guest House" in Marcellus capitals, as in the logo.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image src="/images/brand/mark-brass.png" alt="" width={320} height={235} priority className="h-10 w-auto dark:hidden" />
      <Image src="/images/brand/mark-gold.png" alt="" width={320} height={235} priority className="hidden h-10 w-auto dark:block" />
      <span className="flex flex-col leading-none">
        <span className="font-accent text-[1.875rem] font-medium italic text-ink">Floresta</span>
        <span className="mt-0.5 font-display text-[0.6875rem] uppercase tracking-[0.22em] text-accent-text">Guest House</span>
      </span>
    </span>
  );
}

/** The full Floresta logo lockup in gold, for dark surfaces such as the footer. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <Image
      src="/images/brand/logo-gold.png"
      alt="Floresta Restaurant & Guest House, A Taste of Nature"
      width={900}
      height={687}
      className={cn("h-auto w-56", className)}
    />
  );
}
