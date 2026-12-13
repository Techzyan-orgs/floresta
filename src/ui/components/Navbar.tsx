"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../cn";
import { Container } from "./Layout";
import { ThemeToggle } from "./Theme";

export type NavLink = { href: string; label: string };

/**
 * §9.6 Navbar. Fixed and translucent; logo, live status, links, actions, primary CTA, theme toggle,
 * mobile dropdown below the header. Links are plain anchors (in-page anchors and external URLs).
 */
export function Navbar({
  brand,
  status,
  links,
  actions,
  cta,
  mobileCta,
}: {
  brand: ReactNode;
  status?: ReactNode;
  links: NavLink[];
  actions?: ReactNode;
  cta?: ReactNode;
  mobileCta?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200",
        scrolled || open ? "border-line bg-canvas/85 backdrop-blur-md" : "border-transparent bg-canvas/40 backdrop-blur-sm",
      )}
    >
      <Container className="flex h-18 items-center gap-6">
        <div className="shrink-0">{brand}</div>
        {status ? <div className="hidden xl:block">{status}</div> : null}

        {/* One rhythm across the bar: links sit 1.5rem apart, a hairline splits links from actions,
            and every action (buttons and the theme toggle) sits 0.75rem from the next. */}
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative inline-flex h-11 items-center text-sm font-medium text-ink-muted transition-colors hover:text-ink after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-base hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span aria-hidden="true" className="hidden h-6 w-px bg-line-strong/40 lg:block" />

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          {actions}
          {cta ? <div className="hidden sm:block">{cta}</div> : null}
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-line text-ink-muted transition hover:border-line-strong hover:text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
          </button>
        </div>
      </Container>

      <div id="mobile-menu" className={cn("border-t border-line bg-canvas/95 backdrop-blur-md lg:hidden", !open && "hidden")}>
        <Container className="py-3">
          {status ? <div className="mb-2 px-1 py-2">{status}</div> : null}
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line px-1 py-3.5 font-display text-xl text-ink hover:text-brand-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {mobileCta ? <div className="mt-4 pb-2" onClick={() => setOpen(false)}>{mobileCta}</div> : null}
        </Container>
      </div>
    </header>
  );
}
