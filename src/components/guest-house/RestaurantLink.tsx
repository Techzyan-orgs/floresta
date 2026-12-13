import { cn } from "@/ui";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import { restaurantHref } from "@/config/site";

/** Shared look for the navbar actions: same height, radius and Marcellus small capitals as the logo's subline. */
export const navActionClass =
  "inline-flex h-11 items-center justify-center gap-2.5 rounded-md px-4 font-display text-[0.8125rem] font-normal uppercase tracking-[0.14em] whitespace-nowrap transition duration-200 ease-base active:scale-[0.98] [&_svg]:size-4 [&_svg]:shrink-0";

/**
 * Link to Floresta Restaurant, on the 1st floor of the same building. Used in the navbar, the mobile menu,
 * the Stay and dine banner and the footer. It uses the `restaurant-cta` style (forest green, gold edge, light sweep)
 * so it is the one thing on the page that looks like the restaurant.
 */
export function RestaurantLink({
  className,
  label = "Floresta Restaurant",
  size = "md",
  shortOnLaptop = false,
}: {
  className?: string;
  label?: string;
  size?: "md" | "lg";
  /** Shorten to "Restaurant" between 1024 and 1280px, where the navbar is tight. */
  shortOnLaptop?: boolean;
}) {
  return (
    <a
      href={restaurantHref}
      target="_blank"
      rel="noopener"
      aria-label={`${label}, on the 1st floor (opens in a new tab)`}
      className={cn(navActionClass, "group restaurant-cta", size === "lg" && "h-12 px-5 text-sm", className)}
    >
      <UtensilsCrossed aria-hidden="true" className="text-[#e8b85a]" strokeWidth={1.75} />
      {shortOnLaptop ? (
        <span>
          <span className="lg:max-xl:hidden">Floresta </span>Restaurant
        </span>
      ) : (
        <span>{label}</span>
      )}
      <ArrowUpRight
        aria-hidden="true"
        className="text-[#e8b85a] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </a>
  );
}
