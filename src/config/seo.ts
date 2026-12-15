/**
 * SEO copy and structured data for the guest house, in one place.
 * Keyword targets: guest house / AC rooms in Baguiati, Kolkata, near Dum Dum Airport and Bidhannagar station.
 * Only facts the site states; no ratings until they are real (Google penalises made-up review markup).
 */
import { amenities, faqs, gallery, hours, laundry, nearby, rooms } from "@/config/guest-house";
import { contact, frontDeskLines, restaurantHref, siteUrl } from "@/config/site";

export const seo = {
  name: "Floresta Guest House",
  title: "Floresta Guest House Kolkata | AC Rooms near Dum Dum Airport",
  description:
    "AC rooms from ₹1,500 a night with attached bath, free Wi-Fi and smart TV in Baguiati, Kolkata, near Dum Dum Airport and Bidhannagar Station. Restaurant on site.",
  keywords: [
    "guest house in Baguiati",
    "guest house in Kolkata",
    "guest house near Dum Dum Airport",
    "hotel near Kolkata airport",
    "budget hotel Baguiati",
    "AC rooms Kolkata",
    "family room Kolkata",
    "guest house near Bidhannagar station",
    "stay near Kolkata airport",
    "homestay Kolkata",
    "Floresta Guest House",
  ],
  ogImage: { url: "/images/guest-house/room-art-suite.webp", width: 1600, height: 1066, alt: "A Floresta Guest House family room in Kolkata" },
};

/** "12:00 pm" -> "12:00" (schema.org Time). */
function to24h(t: string) {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i);
  if (!m) return t;
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === "pm") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

const abs = (path: string) => `${siteUrl}${path}`;
const rates = rooms.map((r) => r.priceFrom).filter((p): p is number => typeof p === "number");
const feature = (name: string) => ({ "@type": "LocationFeatureSpecification", name, value: true });
const lodgingId = `${siteUrl}/#lodging`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: seo.name,
      inLanguage: "en-IN",
      publisher: { "@id": lodgingId },
    },
    {
      "@type": "LodgingBusiness",
      "@id": lodgingId,
      additionalType: "https://en.wikipedia.org/wiki/Guest_house",
      name: seo.name,
      alternateName: ["Floresta Guesthouse Kolkata", "Floresta Homestay Baguiati", "Floresta Restaurant & Guest House"],
      description: seo.description,
      url: `${siteUrl}/`,
      logo: abs("/images/brand/logo-gold.png"),
      image: [abs(seo.ogImage.url), ...rooms.flatMap((r) => r.images.map((i) => abs(`${i.src}`)))],
      telephone: frontDeskLines.map((l) => l.phoneDisplay),
      address: { "@type": "PostalAddress", ...contact.address },
      geo: { "@type": "GeoCoordinates", ...contact.geo },
      hasMap: contact.mapLink,
      sameAs: [contact.facebook, contact.instagram],
      priceRange: `₹${Math.min(...rates).toLocaleString("en-IN")}–₹${Math.max(...rates).toLocaleString("en-IN")} per night`,
      knowsLanguage: ["bn", "hi", "en"],
      checkinTime: to24h(hours.checkIn),
      checkoutTime: to24h(hours.checkOut),
      areaServed: ["Baguiati", "Kestopur", "Dum Dum", "Salt Lake", "New Town", "Kolkata"],
      amenityFeature: [...amenities.map((a) => feature(a.title)), feature(laundry.title)],
      containsPlace: [
        ...rooms.map((r) => ({
          "@type": "HotelRoom",
          name: r.name,
          description: r.summary,
          occupancy: { "@type": "QuantitativeValue", minValue: 1, maxValue: r.maxGuests },
          amenityFeature: [...r.features, ...(r.extras ?? [])].map(feature),
          image: r.images.map((i) => abs(i.src)),
          ...(r.priceFrom
            ? {
                offers: {
                  "@type": "Offer",
                  price: r.priceFrom,
                  priceCurrency: "INR",
                  priceSpecification: { "@type": "UnitPriceSpecification", price: r.priceFrom, priceCurrency: "INR", unitText: "night" },
                },
              }
            : {}),
        })),
        {
          "@type": "Restaurant",
          name: "Floresta Restaurant",
          url: restaurantHref,
          description: "Floresta restaurant on the 1st floor of the same building, open for breakfast and dinner.",
          address: { "@type": "PostalAddress", ...contact.address },
        },
      ],
      // Google uses this for "near ..." searches when it can match the places.
      keywords: `${nearby.airportFull}, ${nearby.station}, Baguiati, Kolkata`,
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "ImageGallery",
      "@id": `${siteUrl}/#gallery`,
      name: "Floresta Guest House photos",
      image: gallery.map((g) => ({ "@type": "ImageObject", contentUrl: abs(g.src), caption: g.alt })),
    },
  ],
};
