import type { MetadataRoute } from "next";
import { getAllSchoolSlugs } from "@/lib/data";

const siteUrl = "https://librengkolehiyoph.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/schools`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/scholarships`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/quiz`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/compare`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/get-listed`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const schoolRoutes: MetadataRoute.Sitemap = getAllSchoolSlugs().map((slug) => ({
    url: `${siteUrl}/schools/${slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...schoolRoutes];
}
