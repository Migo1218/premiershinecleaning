import type { MetadataRoute } from "next";
import { cities } from "@/lib/cities";

const siteUrl = "https://www.premiershinecleaningservices.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  const cityPages = cities.map(c => ({
    url: `${siteUrl}/service-areas/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: siteUrl,                        lastModified: new Date(), changeFrequency: "monthly",  priority: 1 },
    { url: `${siteUrl}/residential`,        lastModified: new Date(), changeFrequency: "monthly",  priority: 0.9 },
    { url: `${siteUrl}/commercial`,         lastModified: new Date(), changeFrequency: "monthly",  priority: 0.9 },
    { url: `${siteUrl}/specialty`,          lastModified: new Date(), changeFrequency: "monthly",  priority: 0.8 },
    { url: `${siteUrl}/about`,              lastModified: new Date(), changeFrequency: "yearly",   priority: 0.7 },
    { url: `${siteUrl}/service-areas`,      lastModified: new Date(), changeFrequency: "monthly",  priority: 0.85 },
    ...cityPages,
    { url: `${siteUrl}/contact`,            lastModified: new Date(), changeFrequency: "yearly",   priority: 0.8 },
    { url: `${siteUrl}/faq`,                lastModified: new Date(), changeFrequency: "monthly",  priority: 0.7 },
    { url: `${siteUrl}/blog`,               lastModified: new Date(), changeFrequency: "weekly",   priority: 0.6 },
  ];
}
