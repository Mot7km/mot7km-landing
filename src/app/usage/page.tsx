import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import LegalDocumentShell from "@/components/legal/LegalDocumentShell";

export const metadata: Metadata = {
  title: "سياسة الاستخدام المقبول",
  description:
    "سياسة الاستخدام المقبول لمنصة وتطبيق متحكم (Mot7km): معايير المحتوى، سلامة أدوات الـ AI والـ QR، والامتثال لسياسات تقييمات Google Maps.",
  alternates: {
    canonical: `${BRAND.domain}/usage`,
  },
  openGraph: {
    title: "سياسة الاستخدام المقبول | متحكم Mot7km",
    description:
      "قواعد الاستخدام الآمن لمنصة متحكم لضمان بيئة موثوقة لكل المطاعم والضيوف.",
    url: `${BRAND.domain}/usage`,
    type: "website",
    images: [{ url: "/og/og-home.png", width: 1200, height: 630, alt: "سياسة الاستخدام متحكم" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "سياسة الاستخدام المقبول | متحكم Mot7km",
    description: "معايير الاستخدام الآمن لمنصة متحكم Mot7km.",
    images: ["/og/og-home.png"],
  },
};

const HIGHLIGHTS = [
  {
    titleAr: "دقة المنيو والأسعار",
    titleEn: "Accurate menu listings",
    descAr: "الحفاظ على محتوى وأسعار محدثة يضمن ثقة ضيوفك الدائمة.",
    descEn: "Keeping dishes and prices accurate builds lasting diner trust.",
  },
  {
    titleAr: "تقييمات Google الشفافة",
    titleEn: "Policy-safe Google reviews",
    descAr: "يُمنع حجب رابط Google Maps عن أي عميل بناءً على رأيه.",
    descEn: "Review gating or hiding the Google Maps link is strictly prohibited.",
  },
  {
    titleAr: "استخدام آمن للـ AI والـ QR",
    titleEn: "Safe AI & QR usage",
    descAr: "حماية النظام من الروابط الضارة أو المحتوى غير المصرح به.",
    descEn: "Protecting guests from malicious links or unauthorized uploads.",
  },
] as const;

const FOOTER_LINKS = [
  { href: "/terms", labelAr: "الشروط والأحكام", labelEn: "Terms of Service" },
  { href: "/privacy", labelAr: "سياسة الخصوصية", labelEn: "Privacy Policy" },
  { href: "/contact", labelAr: "الإبلاغ أو الدعم", labelEn: "Report or Support" },
] as const;

export default function UsagePolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: BRAND.domain },
      { "@type": "ListItem", position: 2, name: "سياسة الاستخدام", item: `${BRAND.domain}/usage` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalDocumentShell
        namespace="usage"
        maxSections={18}
        activePath="/usage"
        eyebrowAr="سياسة الاستخدام المقبول"
        eyebrowEn="ACCEPTABLE USE POLICY"
        highlights={HIGHLIGHTS}
        footerLinks={FOOTER_LINKS}
      />
    </>
  );
}
