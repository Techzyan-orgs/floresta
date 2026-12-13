import type { MetadataRoute } from "next";
import { gallery, rooms } from "@/config/guest-house";
import { siteUrl } from "@/config/site";

/** The guest house is a single page; its photos are listed so Google Images can index them. Add new pages here. */
export default function sitemap(): MetadataRoute.Sitemap {
  const images = [...new Set([...rooms.flatMap((r) => r.images.map((i) => i.src)), ...gallery.map((g) => g.src)])];
  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: images.map((src) => `${siteUrl}${src}`),
    },
  ];
}
