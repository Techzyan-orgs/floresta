import type { NextConfig } from "next";

/**
 * Floresta Guest House: a single site served from `/`.
 * The restaurant is deployed separately (see NEXT_PUBLIC_RESTAURANT_URL).
 */
const PRODUCTION_HOST = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://floresta.com").host;

const nextConfig: NextConfig = {
  trailingSlash: false,
  transpilePackages: ["@floresta/ui"],
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // The guest house used to live at /guest-house; keep old links working.
    return [
      { source: "/guest-house", destination: "/", permanent: true },
      { source: "/guest-house/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Only the production domain may be indexed (preview and deployment URLs get noindex).
        source: "/:path*",
        missing: [{ type: "host", value: PRODUCTION_HOST }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
