import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mot7km.store";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/features`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/demo`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/pricing`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/usage`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/delete-account`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];
}
