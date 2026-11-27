import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: new Date("2026-11-27"), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${site.whitePaperHref}`, lastModified: new Date("2026-11-27"), priority: 0.6 },
    { url: `${site.url}${site.pointOfViewHref}`, lastModified: new Date("2026-11-24"), priority: 0.5 },
  ];
}
