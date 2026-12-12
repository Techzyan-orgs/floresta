/**
 * Site-wide settings. Values marked TODO are placeholders that need real data from the owner.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/**
 * Floresta restaurant, the sister business downstairs. It is deployed as its own site, so this is an external URL.
 * Set NEXT_PUBLIC_RESTAURANT_URL to show the restaurant links; when it is unset they are hidden.
 */
export const restaurantUrl = process.env.NEXT_PUBLIC_RESTAURANT_URL?.trim().replace(/\/$/, "") || undefined;

export const contact = {
  // From the shop sign and public listings. TODO: confirm this number takes WhatsApp,
  // and whether the guest house front desk has its own number.
  phoneDisplay: "+91 96744 68392",
  phoneHref: "tel:+919674468392",
  whatsapp: "919674468392",
  // From the owner's Google Maps pin ("The Floresta Restaurant") and the shop sign.
  addressLines: ["EB-6, Deshbandhu Nagar", "Baguiati, Kolkata 700059", "West Bengal, India"],
  address: {
    streetAddress: "EB-6, Deshbandhu Nagar, Baguiati",
    addressLocality: "Kolkata",
    postalCode: "700059",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  geo: { latitude: 22.6122389, longitude: 88.424247 },
  mapEmbedUrl: "https://www.google.com/maps?q=22.6122389,88.424247&z=17&output=embed",
  mapLink: "https://maps.app.goo.gl/ebGq3YirMRYr7QPX9",
  // TODO: Instagram handle.
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/theflorestarestaurant",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
