import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  BRAND_KEYWORDS,
  buildBreadcrumbSchema,
  buildSoftwareAppSchema,
} from "@/lib/seo";
import PricingPageClient from "@/components/pricing/PricingPageClient";

export const metadata: Metadata = {
  title: "الأسعار والباقات بالجنيه المصري — 0% عمولة",
  description:
    "باقات متحكم (Mot7km) الواضحة للمطاعم والكافيهات في مصر: Free (0 ج.م) وStarter (590 ج.م) وPro Brand (950 ج.م) مع تجربة 14 يوم مجاناً وعرض Founding 30 بـ 665 ج.م/شهر وتفعيل InstaPay.",
  keywords: [
    ...BRAND_KEYWORDS,
    "أسعار منيو إلكتروني في مصر",
    "أسعار منيو QR",
    "سعر منيو ديجيتال",
    "باقات متحكم",
    "Founding 30 Mot7km",
    "Pro Brand Mot7km",
    "تفعيل InstaPay متحكم",
    "QR menu pricing Egypt",
    "Mot7km plans",
  ],
  alternates: {
    canonical: `${BRAND.domain}/pricing`,
  },
  openGraph: {
    title: "أسعار وباقات متحكم | Mot7km Pricing",
    description:
      "مقارنة شاملة للباقات بالجنيه المصري، حاسبة توفير عمولات الطلبات، وعرض Founding 30 الحصري.",
    url: `${BRAND.domain}/pricing`,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "متحكم (Mot7km)",
    type: "website",
    images: [
      {
        url: "/og/og-pricing.png",
        width: 1200,
        height: 630,
        alt: "أسعار وباقات متحكم Mot7km",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أسعار وباقات متحكم | Mot7km",
    description:
      "Free وStarter وPro Brand مع تجربة 14 يوم مجاناً وعرض Founding 30 بخصم 30% ثابت.",
    images: ["/og/og-pricing.png"],
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildSoftwareAppSchema(`${BRAND.domain}/pricing`),
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "الأسعار", item: `${BRAND.domain}/pricing` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricingPageClient />
    </>
  );
}
