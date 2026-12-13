import type { Metadata } from "next";
import { GuestHousePage } from "@/components/guest-house/GuestHousePage";
import { faqs, hours, rooms } from "@/config/guest-house";
import { contact, siteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Floresta Guest House, Kolkata | Rooms above Floresta restaurant" },
  description:
    "Air-conditioned rooms with private bathrooms above Floresta restaurant in Kolkata. See rooms and photos, and book on WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Floresta Guest House, Kolkata",
    description: "Sleep well, right here in Kolkata.",
    images: [{ url: "/images/guest-house/room-art-suite.webp", width: 1600, height: 1066 }],
  },
};

// Address, phone and map pin come from config/site.ts.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Floresta Guest House",
  url: `${siteUrl}/`,
  image: `${siteUrl}/images/guest-house/room-art-suite.webp`,
  telephone: contact.phoneDisplay,
  address: { "@type": "PostalAddress", ...contact.address },
  geo: { "@type": "GeoCoordinates", ...contact.geo },
  hasMap: contact.mapLink,
  checkinTime: hours.checkIn,
  checkoutTime: hours.checkOut,
  amenityFeature: ["Air conditioning", "Private bathroom", "Hot water", "Television", "On-site restaurant"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  containsPlace: rooms.map((r) => ({ "@type": "HotelRoom", name: r.name, description: r.summary })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <GuestHousePage />
    </>
  );
}
