import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// The manifest is one file for the whole origin (not locale-scoped like
// pages/OG images), so it defaults to the site's default locale (English) —
// a guest who installs the site to their home screen from the Arabic pages
// still lands back on /ar via the proxy's saved-locale cookie regardless of
// what this file's `name` says.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name.en} — Restaurant & Lounge`,
    short_name: site.name.en,
    description: site.tagline.en,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1b2a5e",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
