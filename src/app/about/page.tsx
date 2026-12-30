import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  BRAND_KEYWORDS,
  BRAND_ALTERNATE_NAMES,
  OFFICIAL_LOGO_URL,
  buildBreadcrumbSchema,
} from "@/lib/seo";
import AboutPageClient from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "عن متحكم — القصة وفريق التأسيس",
  description:
    "تعرّف على قصة متحكم (Mot7km) والمهندسين المؤسسين خلف منصة المنيو الرقمي بالذكاء الاصطناعي في مصر — وكيف نبني منظومة تشغيل متكاملة للمطاعم والكافيهات.",
  keywords: [
    ...BRAND_KEYWORDS,
    "عن متحكم",
    "مؤسسي متحكم",
    "شركة متحكم",
    "فريق Mot7km",
    "About Mot7km",
  ],
  alternates: {
    canonical: `${BRAND.domain}/about`,
  },
  openGraph: {
    title: "عن متحكم | Mot7km Story & Founding Team",
    description:
      "فريق مصري واحد يبني تطبيق المالك، البنية السحابية بالذكاء الاصطناعي، وتجربة المنيو الرقمي بـ 0% عمولة.",
    url: `${BRAND.domain}/about`,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    siteName: "متحكم | Mot7km",
    type: "website",
    images: [
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "عن متحكم Mot7km",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "عن متحكم | Mot7km",
    description:
      "قصة متحكم وفريق التأسيس خلف منصة منيو QR الذكي للمطاعم والكافيهات في مصر.",
    images: ["/og/og-home.png"],
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "عن متحكم | Mot7km",
        url: `${BRAND.domain}/about`,
        inLanguage: ["ar-EG", "en"],
        mainEntity: {
          "@type": "Organization",
          name: BRAND.nameAr,
          alternateName: [...BRAND_ALTERNATE_NAMES],
          url: BRAND.domain,
          logo: OFFICIAL_LOGO_URL,
          founder: [
            { "@type": "Person", name: "Ibrahim Nasser", jobTitle: "Co-Founder & CTO" },
            { "@type": "Person", name: "Amr Atef", jobTitle: "Co-Founder & Backend Lead" },
            { "@type": "Person", name: "Ahmed El-Shazly", jobTitle: "Co-Founder & Web Lead" },
          ],
        },
      },
      buildBreadcrumbSchema([
        { name: "الرئيسية", item: BRAND.domain },
        { name: "عن متحكم", item: `${BRAND.domain}/about` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageClient />
    </>
  );
}
