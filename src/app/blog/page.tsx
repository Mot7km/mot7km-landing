import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { BLOG_ARTICLES } from "@/data/blogArticles";
import BlogIndexClient from "@/components/blog/BlogIndexClient";

export const metadata: Metadata = {
  title: "مدونة متحكم — أدلة المنيو الديجيتال ونمو المطاعم في مصر",
  description:
    "أدلة عملية لأصحاب المطاعم والكافيهات في مصر: تحويل المنيو الورقي بالـ AI، تعديل الأسعار الجماعي، طلبات واتساب بـ 0% عمولة، ورفع تقييمات Google Maps.",
  alternates: {
    canonical: `${BRAND.domain}/blog`,
  },
  openGraph: {
    title: "مدونة متحكم | أدلة المنيو الديجيتال ونمو المطاعم في مصر",
    description:
      "استراتيجيات عملية للتحول لمنيو QR بالذكاء الاصطناعي، تعديل الأسعار الجماعي، وزيادة طلباتك المباشرة بـ 0% عمولة.",
    url: `${BRAND.domain}/blog`,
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
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "مدونة متحكم | Mot7km Journal",
    url: `${BRAND.domain}/blog`,
    description:
      "أدلة عملية لأصحاب المطاعم والكافيهات في مصر للتحول لمنيو QR بالذكاء الاصطناعي وزيادة الطلبات المباشرة بـ 0% عمولة.",
    publisher: {
      "@type": "Organization",
      name: BRAND.nameAr,
      url: BRAND.domain,
      logo: {
        "@type": "ImageObject",
        url: `${BRAND.domain}/brand/emblem.png`,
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogIndexClient />
    </>
  );
}
