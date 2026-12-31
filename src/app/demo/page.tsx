import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  BRAND_KEYWORDS,
  buildBreadcrumbSchema,
  buildTemplatesItemListSchema,
} from "@/lib/seo";
import DemoPageClient from "@/components/demo/DemoPageClient";

export const metadata: Metadata = {
  title: "استوديو معاينة منيو QR تفاعلي — جرّب الـ 10 قوالب لايف",
  description:
    "صمّم معاينة حقيقية 100% لمنيو مطعمك أو كافيهك باسم مكانك وشعارك وألوانك، وبدّل فوراً بين كل قوالب متحكم الـ 10 (Free وStarter وPro Brand) مع تجربة السلة ولوحة المالك.",
  keywords: [
    ...BRAND_KEYWORDS,
    "نماذج منيو QR",
    "قوالب منيو كافيه",
    "قوالب منيو مطعم",
    "معاينة منيو إلكتروني",
    "تجربة منيو ديجيتال",
    "QR menu demo",
    "live menu templates Egypt",
    "Branding Studio preview",
  ],
  alternates: {
    canonical: `${BRAND.domain}/demo`,
  },
  openGraph: {
    title: "استوديو معاينة منيو QR الحيّ (10 قوالب) | متحكم Mot7km",
    description:
      "اكتب اسم مطعمك وارفع الشعار وبدّل بين كل الـ 10 قوالب الحقيقية مباشرة على الموبايل وجرّب لوحة المالك قبل الاشتراك.",
    url: `${BRAND.domain}/demo`,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "متحكم (Mot7km)",
    type: "website",
    images: [
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "نماذج منيو QR حيّة من متحكم Mot7km",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "نماذج حيّة | متحكم Mot7km",
    description:
      "جرّب المنيو الديجيتال من عين العميل والمالك وصمّم معاينة فورية باسم مطعمك.",
    images: ["/og/og-home.png"],
  },
};

export default function DemoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildTemplatesItemListSchema(),
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "نماذج حيّة", item: `${BRAND.domain}/demo` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DemoPageClient />
    </>
  );
}
