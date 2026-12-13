import { ArrowUp } from "lucide-react";
import type { ReactNode } from "react";
import { NightSky } from "../forest/NightSky";
import { Container } from "./Layout";

export type FooterColumn = { title: string; items: { label: ReactNode; href?: string; external?: boolean }[] };

/** §9.20 Footer: always dark, night sky, brand + columns, copyright + back to top. */
/** `background` replaces the default night sky with trees (decorative, aria-hidden by the caller). */
export function Footer({
  brand,
  blurb,
  columns,
  bottom,
  background,
  actions,
}: {
  brand: ReactNode;
  blurb: ReactNode;
  columns: FooterColumn[];
  bottom?: ReactNode;
  background?: ReactNode;
  /** Buttons under the blurb, e.g. call links. */
  actions?: ReactNode;
}) {
  return (
    <footer className="relative overflow-hidden bg-deep pb-36 pt-16 text-on-deep md:pt-20">
      {background ?? <NightSky />}
      <Container className="relative">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            {brand}
            <p className="mt-4 max-w-sm text-sm text-on-deep/80">{blurb}</p>
            {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-overline text-on-deep/80">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.items.map((it, i) => (
                  <li key={i}>
                    {it.href ? (
                      <a
                        href={it.href}
                        {...(it.external ? { target: "_blank", rel: "noopener" } : {})}
                        className="text-on-deep/90 underline-offset-4 hover:text-on-deep hover:underline">
                        {it.label}
                      </a>
                    ) : (
                      <span className="text-on-deep/80">{it.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-on-deep/15 pt-6 text-xs text-on-deep/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Floresta, Kolkata. {bottom}</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 hover:text-on-deep">
            Back to top <ArrowUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
