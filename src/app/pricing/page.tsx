import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import PricingPageClient from "@/components/pricing/PricingPageClient";

export const metadata: Metadata = {
  title: "الأسعار والباقات بالجنيه المصري — 0% عمولة",
  description:
    "باقات واضحة للمطاعم والكافيهات في مصر: Free (0 ج.م) وStarter (590 ج.م) وPro Brand (950 ج.م) مع تجربة 14 يوم مجاناً وعرض Founding 30 بـ 665 ج.م/شهر وتفعيل InstaPay.",
  alternates: {
    canonical: `${BRAND.domain}/pricing`,
  },
  openGraph: {
    title: "أسعار وباقات متحكم | Mot7km Pricing",
    description:
      "مقارنة شاملة للباقات بالجنيه المصري، حاسبة توفير عمولات الطلبات، وعرض Founding 30 الحصري.",
    url: `${BRAND.domain}/pricing`,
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
      {
        "@type": "SoftwareApplication",
        name: "متحكم - Mot7km",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        url: `${BRAND.domain}/pricing`,
        offers: {
          "@type": "AggregateOffer",
          lowPrice: "0",
          highPrice: "950",
          priceCurrency: "EGP",
          offerCount: "4",
          offers: [
            {
              "@type": "Offer",
              name: "Free",
              price: "0",
              priceCurrency: "EGP",
            },
            {
              "@type": "Offer",
              name: "Starter",
              price: "590",
              priceCurrency: "EGP",
            },
            {
              "@type": "Offer",
              name: "Pro Brand",
              price: "950",
              priceCurrency: "EGP",
            },
            {
              "@type": "Offer",
              name: "Founding 30 (Pro Brand Launch Cohort)",
              price: "665",
              priceCurrency: "EGP",
            },
          ],
        },
      },
      {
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
            name: "الأسعار",
            item: `${BRAND.domain}/pricing`,
          },
        ],
      },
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
