import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Features from "@/components/sections/Features";
import TemplatesShowcase from "@/components/sections/TemplatesShowcase";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import { BRAND } from "@/lib/constants";
import {
  BRAND_KEYWORDS,
  FEATURE_KEYWORDS_AR,
  FEATURE_KEYWORDS_EN,
  HOME_FAQ_ITEMS,
  buildBreadcrumbSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: BRAND.domain,
  },
  keywords: [...BRAND_KEYWORDS, ...FEATURE_KEYWORDS_AR, ...FEATURE_KEYWORDS_EN],
};

export default function Home() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${BRAND.domain}/#webpage`,
        url: BRAND.domain,
        name: "متحكم | Mot7km — حوّل منيو مطعمك لمنيو QR ذكي بالـ AI",
        description:
          "منصة متحكم المصرية لتحويل المنيو الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي في 3 دقايق، مع تعديل أسعار جماعي Undo 24h وطلبات واتساب بـ 0% عمولة.",
        inLanguage: "ar-EG",
        isPartOf: { "@id": `${BRAND.domain}/#website` },
        about: { "@id": `${BRAND.domain}/#application` },
      },
      {
        "@type": "FAQPage",
        "@id": `${BRAND.domain}/#faq`,
        mainEntity: HOME_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.qAr,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.aAr,
          },
        })),
      },
      buildBreadcrumbSchema([{ name: "الرئيسية", item: BRAND.domain }]),
    ],
  };

  return (
    <main className="min-h-[100dvh] w-full bg-transparent text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Hero />
      <ProblemSolution />
      <Features />
      <TemplatesShowcase />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
