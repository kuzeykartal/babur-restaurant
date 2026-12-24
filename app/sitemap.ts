import type { MetadataRoute } from "next";

// TODO: replace with the real production domain once connected.
const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://babur-restaurant.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: BASE, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
