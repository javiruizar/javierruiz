import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { landingPages } from "@/content/landing-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-13");
  const landingModified = new Date("2026-11-26");
  return [
    { url: site.url, lastModified: landingModified, changeFrequency: "monthly", priority: 1 },
    ...Object.keys(landingPages).map((slug) => ({
      url: `${site.url}/${slug}`,
      lastModified: landingModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${site.url}/aviso-legal`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/privacidad`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/cookies`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
