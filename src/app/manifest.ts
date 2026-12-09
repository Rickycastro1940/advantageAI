import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#070b09",
    theme_color: "#070b09",
    icons: [
      { src: "/app-icons/advantage-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app-icons/advantage-512.png", sizes: "512x512", type: "image/png" },
      { src: "/app-icons/advantage-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
