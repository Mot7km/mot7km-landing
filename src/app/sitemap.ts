import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/constants";
import { BLOG_ARTICLES } from "@/data/blogArticles";

const SITE_LAST_MODIFIED = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BRAND.domain;

  return [
    {
      url: baseUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${baseUrl}/og/og-home.png`,
        `${baseUrl}/hero-showcase.webp`,
        `${baseUrl}/assets/logo/mot7km_logo%20(2).png`,
      ],
    },
    {
      url: `${baseUrl}/features`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        `${baseUrl}/features/feat-ai.webp`,
        `${baseUrl}/features/feat-bulk.webp`,
        `${baseUrl}/features/feat-brand.webp`,
        `${baseUrl}/features/feat-whatsapp.webp`,
        `${baseUrl}/features/feat-reviews.webp`,
        `${baseUrl}/features/feat-standee.webp`,
      ],
    },
    {
      url: `${baseUrl}/demo`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${baseUrl}/templates/tpl-cafe.webp`,
        `${baseUrl}/templates/tpl-bakery.webp`,
        `${baseUrl}/templates/tpl-qsr.webp`,
        `${baseUrl}/templates/tpl-dining.webp`,
        `${baseUrl}/templates/app-dashboard.webp`,
      ],
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        `${baseUrl}/og/og-pricing.png`,
        `${baseUrl}/founding30-vip-card.webp`,
      ],
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${baseUrl}/og/og-home.png`],
    },
    ...BLOG_ARTICLES.map((article) => ({
      url: `${baseUrl}/blog/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [
        `${baseUrl}${article.image}`,
        `${baseUrl}${article.ogImage}`,
      ],
    })),
    {
      url: `${baseUrl}/contact`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${baseUrl}/assets/logo/mot7km_logo%20(2).png`],
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/usage`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/delete-account`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
