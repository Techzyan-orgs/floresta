import type { Metadata } from "next";
import { GuestHousePage } from "@/components/guest-house/GuestHousePage";
import { jsonLd, seo } from "@/config/seo";

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: seo.title, description: seo.description, images: [seo.ogImage] },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [seo.ogImage.url] },
};

// All structured data (lodging, rooms, FAQ, gallery) is built in config/seo.ts from the same content the page shows.
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <GuestHousePage />
    </>
  );
}
