import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.name,
    short_name: "Floresta Stay",
    description: seo.description,
    start_url: "/",
    display: "browser",
    background_color: "#F6F1E7",
    theme_color: "#263063",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
