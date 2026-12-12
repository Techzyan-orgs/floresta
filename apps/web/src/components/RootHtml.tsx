import { ThemeScript } from "@floresta/ui";
import { Cormorant_Garamond, Jost } from "next/font/google";
import type { ReactNode } from "react";
import "../app/globals.css";

// The restaurant uses Fraunces + Inter; the guest house has its own pair.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

/**
 * <html>/<body> for the root layout, with the guest house palette and fonts (styles/guest-house.css).
 */
export function RootHtml({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-palette="guest-house"
      className={`${cormorant.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body id="top" className="min-h-dvh bg-canvas font-sans text-ink antialiased selection:bg-brand selection:text-on-brand">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-70 focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2 focus:shadow-raised"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
