import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "تواصل معنا — واتساب وتفعيل InstaPay",
  description:
    "تواصل مع فريق متحكم مباشرةً عبر واتساب (01289099780) لتجهيز منيو مطعمك مجاناً بالـ AI، حجز عرض Founding 30، تسعير الفروع المتعددة، أو تفعيل اشتراك InstaPay خلال 15–30 دقيقة.",
  alternates: {
    canonical: `${BRAND.domain}/contact`,
  },
  openGraph: {
    title: "تواصل مع متحكم | Mot7km Direct Support",
    description:
      "دعم مباشر يومياً بتوقيت القاهرة عبر واتساب وتفعيل سريع عبر InstaPay.",
    url: `${BRAND.domain}/contact`,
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
        mainEntity: {
          "@type": "Organization",
          name: BRAND.nameAr,
          url: BRAND.domain,
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${BRAND.whatsappNumber}`,
            contactType: "sales",
            areaServed: "EG",
            availableLanguage: ["ar", "en"],
          },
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
            name: "تواصل معنا",
            item: `${BRAND.domain}/contact`,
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
      <ContactPageClient />
    </>
  );
}
