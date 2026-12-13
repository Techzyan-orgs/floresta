import { ThemeScript } from "@/ui";
import { EB_Garamond, Marcellus, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";
import "../app/globals.css";

// Fonts follow the Floresta logo (the restaurant site uses Fraunces + Inter):
// - Marcellus: flared Roman capitals like the logo's "RESTAURANT & GUEST HOUSE" line. Headings, overlines, wordmark line.
// - EB Garamond italic: an old-style calligraphic italic like the logo's "Floresta" and "A Taste of Nature". Accents only.
// - Source Sans 3: a quiet humanist sans for body text and UI.
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });
const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-garamond",
  display: "swap",
});
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });

/**
 * <html>/<body> for the root layout, with the guest house palette and fonts (styles/guest-house.css).
 */
export function RootHtml({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-palette="guest-house"
      className={`${marcellus.variable} ${garamond.variable} ${sourceSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        {/* Without JavaScript the hero doors could never be opened, so leave them out. */}
        <noscript>
          <style>{`.gh-doors{display:none!important}`}</style>
        </noscript>
        {/* Hero entrance plays once per visit: later page views in the same tab session skip it (styles/guest-house.css). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("gh-hero"))document.documentElement.setAttribute("data-hero-seen","");else sessionStorage.setItem("gh-hero","1")}catch(e){}`,
          }}
        />
      </head>
      <body id="top" className="min-h-dvh bg-canvas font-sans text-ink antialiased selection:bg-brand selection:text-on-brand">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-70 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:shadow-raised"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
