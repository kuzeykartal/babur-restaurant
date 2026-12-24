import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Babür Restaurant — Kırklareli",
    short_name: "Babür",
    description: "Kırklareli'nin tava ciğer, köfte ve ızgara durağı.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ef",
    theme_color: "#8b1e2d",
    lang: "tr",
    icons: [{ src: "/logo.jpg", sizes: "any", type: "image/jpeg" }],
  };
}
