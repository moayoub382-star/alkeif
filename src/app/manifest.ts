import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// One manifest for the whole origin (English-only site).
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
