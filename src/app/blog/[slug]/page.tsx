import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND } from "@/lib/constants";
import { BRAND_KEYWORDS, OFFICIAL_LOGO_URL, buildBreadcrumbSchema } from "@/lib/seo";
import {
  BLOG_ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/blogArticles";
import BlogArticleClient from "@/components/blog/BlogArticleClient";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "المقال غير موجود | متحكم Mot7km",
    };
  }

  const url = `${BRAND.domain}/blog/${article.slug}`;

  return {
    title: article.titleAr,
    description: article.excerptAr,
    keywords: [...BRAND_KEYWORDS, ...article.keywordsAr, ...article.keywordsEn],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.titleAr,
      description: article.excerptAr,
      url,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      locale: "ar_EG",
      alternateLocale: ["en_US"],
      siteName: "متحكم | Mot7km",
      images: [
        {
          url: article.ogImage,
          width: 1200,
          height: 630,
          alt: article.titleAr,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.titleAr,
      description: article.excerptAr,
      images: [article.ogImage],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article);
  const url = `${BRAND.domain}/blog/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.titleAr,
        description: article.excerptAr,
        image: `${BRAND.domain}${article.ogImage}`,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: url,
        inLanguage: "ar-EG",
        keywords: article.keywordsAr.join(", "),
        author: {
          "@type": "Organization",
          name: BRAND.nameAr,
          url: BRAND.domain,
        },
        publisher: {
          "@type": "Organization",
          name: BRAND.nameAr,
          url: BRAND.domain,
          logo: {
            "@type": "ImageObject",
            url: OFFICIAL_LOGO_URL,
          },
        },
      },
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "المدونة", item: `${BRAND.domain}/blog` },
        { name: article.titleAr, item: url },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogArticleClient article={article} related={related} />
    </>
  );
}
