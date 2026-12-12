import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RootHtml } from "@/components/RootHtml";
import { siteUrl } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Floresta Guest House, Kolkata", template: "%s | Floresta Guest House" },
  description:
    "Air-conditioned rooms with private bathrooms at Floresta Guest House, Kolkata. See rooms and photos, and book on WhatsApp.",
  openGraph: { siteName: "Floresta Guest House", type: "website", locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F1E7" },
    { media: "(prefers-color-scheme: dark)", color: "#15131B" },
  ],
};

/** The whole site uses the guest house palette (`data-palette="guest-house"` on <html>). */
export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootHtml>{children}</RootHtml>;
}
