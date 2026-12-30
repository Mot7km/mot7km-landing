import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { BRAND_KEYWORDS, buildBreadcrumbSchema } from "@/lib/seo";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "تواصل معنا — واتساب وتفعيل InstaPay",
  description:
    "تواصل مع فريق متحكم (Mot7km) مباشرةً عبر واتساب (01289099780) لتجهيز منيو مطعمك مجاناً بالـ AI، حجز عرض Founding 30، تسعير الفروع المتعددة، أو تفعيل اشتراك InstaPay خلال 15–30 دقيقة.",
  keywords: [
    ...BRAND_KEYWORDS,
    "تواصل مع متحكم",
    "رقم واتساب متحكم",
    "دعم متحكم",
    "تفعيل InstaPay متحكم",
    "01289099780",
    "Contact Mot7km",
  ],
  alternates: {
    canonical: `${BRAND.domain}/contact`,
  },
  openGraph: {
    title: "تواصل مع متحكم | Mot7km Direct Support",
    description:
      "دعم مباشر يومياً بتوقيت القاهرة عبر واتساب وتفعيل سريع عبر InstaPay.",
    url: `${BRAND.domain}/contact`,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "متحكم | Mot7km",
    type: "website",
    images: [
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "تواصل مع متحكم Mot7km",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "تواصل معنا | متحكم Mot7km",
    description:
      "تواصل مباشر عبر واتساب وتفعيل سريع عبر InstaPay في مصر.",
    images: ["/og/og-home.png"],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "تواصل مع متحكم | Mot7km",
        url: `${BRAND.domain}/contact`,
        inLanguage: ["ar-EG", "en"],
        mainEntity: {
          "@type": "Organization",
          name: BRAND.nameAr,
          url: BRAND.domain,
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${BRAND.whatsappNumber}`,
            email: "support@mot7km.store",
            contactType: "sales",
            areaServed: "EG",
            availableLanguage: ["ar", "en"],
          },
        },
      },
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "تواصل معنا", item: `${BRAND.domain}/contact` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPageClient />
    </>
  );
}
