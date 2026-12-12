import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

/** The guest house is a single page. Add new pages here as they are created. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 }];
}
