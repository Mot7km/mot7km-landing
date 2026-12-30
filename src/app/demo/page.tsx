import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import DemoPageClient from "@/components/demo/DemoPageClient";

export const metadata: Metadata = {
  title: "نماذج حيّة ومعاينة منيو QR تفاعلية",
  description:
    "جرّب 4 نماذج منيو QR حيّة للكافيهات والمخابز والبرجر والمطاعم الفاخرة، واستعرض لوحة تحكم المالك، أو صمّم معاينة فورية باسم مطعمك وألوانه قبل الاشتراك.",
  alternates: {
    canonical: `${BRAND.domain}/demo`,
  },
  openGraph: {
    title: "نماذج حيّة ومعاينة تفاعلية | متحكم Mot7km",
    description:
      "امسح كود QR لأي قالب وجرّب المنيو الحيّ بدون تطبيق، أو اكتب اسم مطعمك وشاهد معاينة فورية بألوان براندك.",
    url: `${BRAND.domain}/demo`,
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
        name: "نماذج حيّة",
        item: `${BRAND.domain}/demo`,
      },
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
