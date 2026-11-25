import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const lastModified = new Date("2026-11-24");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}${site.whitePaperHref}`, lastModified, priority: 0.6 },
    { url: `${site.url}${site.pointOfViewHref}`, lastModified, priority: 0.5 },
  ];
}
