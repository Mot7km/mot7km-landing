import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { BLOG_ARTICLES } from "@/data/blogArticles";
import {
  BRAND_KEYWORDS,
  OFFICIAL_LOGO_URL,
  buildBreadcrumbSchema,
} from "@/lib/seo";
import BlogIndexClient from "@/components/blog/BlogIndexClient";

export const metadata: Metadata = {
  title: "مدونة متحكم — أدلة المنيو الديجيتال ونمو المطاعم في مصر",
  description:
    "أدلة عملية لأصحاب المطاعم والكافيهات في مصر: تحويل المنيو الورقي بالـ AI، تعديل الأسعار الجماعي، طلبات واتساب بـ 0% عمولة، تصميم ستاند QR، ورفع تقييمات Google Maps.",
  keywords: [
    ...BRAND_KEYWORDS,
    "مدونة متحكم",
    "دليل المنيو الإلكتروني",
    "أخطاء طباعة QR",
    "زيادة مبيعات المطاعم في مصر",
    "Mot7km Blog",
    "Mot7km Journal",
  ],
  alternates: {
    canonical: `${BRAND.domain}/blog`,
  },
  openGraph: {
    title: "مدونة متحكم | أدلة المنيو الديجيتال ونمو المطاعم في مصر",
    description:
      "استراتيجيات عملية للتحول لمنيو QR بالذكاء الاصطناعي، تعديل الأسعار الجماعي، وزيادة طلباتك المباشرة بـ 0% عمولة.",
    url: `${BRAND.domain}/blog`,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "متحكم | Mot7km",
    type: "website",
    images: [
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "مدونة متحكم Mot7km",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مدونة متحكم | Mot7km Journal",
    description:
      "أدلة عملية للمنيو الديجيتال، تسعير المطاعم، وطلبات واتساب بـ 0% عمولة في مصر.",
    images: ["/og/og-home.png"],
  },
};

export default function BlogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: "مدونة متحكم | Mot7km Journal",
        url: `${BRAND.domain}/blog`,
        inLanguage: ["ar-EG", "en"],
        description:
          "أدلة عملية لأصحاب المطاعم والكافيهات في مصر للتحول لمنيو QR بالذكاء الاصطناعي وزيادة الطلبات المباشرة بـ 0% عمولة.",
        publisher: {
          "@type": "Organization",
          name: BRAND.nameAr,
          url: BRAND.domain,
          logo: {
            "@type": "ImageObject",
            url: OFFICIAL_LOGO_URL,
          },
        },
        blogPost: BLOG_ARTICLES.map((article) => ({
          "@type": "BlogPosting",
          headline: article.titleAr,
          url: `${BRAND.domain}/blog/${article.slug}`,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          image: `${BRAND.domain}${article.ogImage}`,
        })),
      },
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "المدونة", item: `${BRAND.domain}/blog` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogIndexClient />
    </>
  );
}
