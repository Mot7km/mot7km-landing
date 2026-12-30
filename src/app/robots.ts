import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/careers",
          "/changelog",
          "/docs",
          "/integrations",
          "/features/",
          "/solutions/",
        ],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
        ],
        allow: [
          "/",
          "/features$",
          "/demo",
          "/pricing",
          "/blog",
          "/about",
          "/contact",
          "/privacy",
          "/terms",
          "/usage",
          "/delete-account",
          "/llms.txt",
        ],
        disallow: [
          "/api/",
          "/careers",
          "/changelog",
          "/docs",
          "/integrations",
          "/features/",
          "/solutions/",
        ],
      },
    ],
    host: BRAND.domain,
    sitemap: `${BRAND.domain}/sitemap.xml`,
  };
}
