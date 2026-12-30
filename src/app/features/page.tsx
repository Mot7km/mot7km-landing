import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  BRAND_KEYWORDS,
  FEATURE_KEYWORDS_AR,
  FEATURE_KEYWORDS_EN,
  buildBreadcrumbSchema,
  buildFeaturesItemListSchema,
} from "@/lib/seo";
import FeaturesPageClient from "@/components/features/FeaturesPageClient";

export const metadata: Metadata = {
  title: "المميزات — منيو QR ذكي بالذكاء الاصطناعي ومنظومة تشغيل قادمة",
  description:
    "اكتشف أدوات متحكم المتاحة الآن: استيراد المنيو الورقي بالـ AI، تعديل الأسعار الجماعي مع Undo 24h، Branding Studio، وطلبات واتساب بـ 0% عمولة، Google Review Boost، وQR Standee PDF — وقريباً Cloud POS وStaff Operations.",
  keywords: [...BRAND_KEYWORDS, ...FEATURE_KEYWORDS_AR, ...FEATURE_KEYWORDS_EN],
  alternates: {
    canonical: `${BRAND.domain}/features`,
  },
  openGraph: {
    title: "مميزات متحكم | منيو QR ذكي بالذكاء الاصطناعي",
    description:
      "6 أدوات أساسية جاهزة اليوم لإدارة منيو مطعمك بـ 0% عمولة، ومقارنة قدرات الباقات، ونظرة مبكرة على Cloud POS وStaff Operations القادمين.",
    url: `${BRAND.domain}/features`,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "متحكم (Mot7km)",
    type: "website",
    images: [
      {
        url: "/features/feat-ai.webp",
        width: 1200,
        height: 630,
        alt: "مميزات متحكم Mot7km — منيو QR بالذكاء الاصطناعي",
      },
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "مميزات متحكم Mot7km",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مميزات متحكم | Mot7km Features",
    description:
      "استيراد بالـ AI، تعديل أسعار جماعي مع Undo 24h، طلبات واتساب بـ 0% عمولة، وقريباً Cloud POS.",
    images: ["/og/og-home.png"],
  },
};

export default function FeaturesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildFeaturesItemListSchema(),
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "المميزات", item: `${BRAND.domain}/features` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FeaturesPageClient />
    </>
  );
}
