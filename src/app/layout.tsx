import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { RootHtml } from "@/components/RootHtml";
import { contact, siteUrl } from "@/config/site";
import { seo } from "@/config/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: "%s | Floresta Guest House" },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: seo.name,
  category: "travel",
  creator: seo.name,
  publisher: seo.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: { siteName: seo.name, type: "website", locale: "en_IN", images: [seo.ogImage] },
  twitter: { card: "summary_large_image" },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the token from Google Search Console (HTML tag method).
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  // Local-search hints (read by some search engines and map services).
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Baguiati, Kolkata",
    "geo.position": `${contact.geo.latitude};${contact.geo.longitude}`,
    ICBM: `${contact.geo.latitude}, ${contact.geo.longitude}`,
  },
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
