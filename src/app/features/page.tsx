import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import FeaturesPageClient from "@/components/features/FeaturesPageClient";

export const metadata: Metadata = {
  title: "المميزات — منيو QR ذكي بالذكاء الاصطناعي ومنظومة تشغيل قادمة",
  description:
    "اكتشف أدوات متحكم المتاحة الآن: استيراد المنيو الورقي بالـ AI، تعديل الأسعار الجماعي مع Undo 24h، Branding Studio، وطلبات واتساب بـ 0% عمولة — وقريباً Cloud POS وStaff Operations.",
  alternates: {
    canonical: `${BRAND.domain}/features`,
  },
  openGraph: {
    title: "مميزات متحكم | منيو QR ذكي بالذكاء الاصطناعي",
    description:
      "6 أدوات أساسية جاهزة اليوم لإدارة منيو مطعمك بـ 0% عمولة، ومقارنة قدرات الباقات، ونظرة مبكرة على Cloud POS وStaff Operations القادمين.",
    url: `${BRAND.domain}/features`,
    type: "website",
    images: [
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
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: BRAND.domain,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "المميزات",
        item: `${BRAND.domain}/features`,
      },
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
