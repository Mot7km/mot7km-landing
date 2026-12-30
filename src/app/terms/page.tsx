import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import LegalDocumentShell from "@/components/legal/LegalDocumentShell";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
  description:
    "الشروط والأحكام الخاصة باستخدام منصة وتطبيق متحكم (Mot7km) للمنيو الرقمي بالذكاء الاصطناعي في مصر، والاشتراكات والتجربة المجانية.",
  alternates: {
    canonical: `${BRAND.domain}/terms`,
  },
  openGraph: {
    title: "الشروط والأحكام | متحكم Mot7km",
    description:
      "قواعد واضحة وشفافة لاستخدام منصة متحكم، الباقات بالجنيه المصري، وتجربة الـ 14 يوم بدون بطاقة.",
    url: `${BRAND.domain}/terms`,
    type: "website",
    images: [{ url: "/og/og-home.png", width: 1200, height: 630, alt: "الشروط والأحكام متحكم" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "الشروط والأحكام | متحكم Mot7km",
    description: "الشروط والأحكام لمنصة متحكم Mot7km.",
    images: ["/og/og-home.png"],
  },
};

const HIGHLIGHTS = [
  {
    titleAr: "14 يوم تجربة بدون بطاقة",
    titleEn: "14-day card-free trial",
    descAr: "لا توجد أي خصومات تلقائية أو مفاجآت بعد انتهاء التجربة.",
    descEn: "Zero surprise charges or automatic billing after your trial.",
  },
  {
    titleAr: "0% عمولة على طلباتك",
    titleEn: "0% order commissions",
    descAr: "الطلبات المباشرة عبر واتساب تعود لك بالكامل بدون وسيط.",
    descEn: "Direct WhatsApp orders stay 100% yours with zero platform cut.",
  },
  {
    titleAr: "تسعير واضح بالجنيه المصري",
    titleEn: "Transparent EGP pricing",
    descAr: "اشتراك ثابت لكل باقة بدون مصاريف مخفية أو عقود معقدة.",
    descEn: "Simple fixed plans in EGP with no hidden add-ons.",
  },
] as const;

const FOOTER_LINKS = [
  { href: "/pricing", labelAr: "استعرض الباقات والأسعار", labelEn: "Plans & Pricing" },
  { href: "/privacy", labelAr: "سياسة الخصوصية", labelEn: "Privacy Policy" },
  { href: "/usage", labelAr: "سياسة الاستخدام", labelEn: "Acceptable Use" },
] as const;

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: BRAND.domain },
      { "@type": "ListItem", position: 2, name: "الشروط والأحكام", item: `${BRAND.domain}/terms` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalDocumentShell
        namespace="terms"
        maxSections={12}
        activePath="/terms"
        eyebrowAr="الشروط والأحكام"
        eyebrowEn="TERMS OF SERVICE"
        highlights={HIGHLIGHTS}
        footerLinks={FOOTER_LINKS}
      />
    </>
  );
}
