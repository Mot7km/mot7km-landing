import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import LegalDocumentShell from "@/components/legal/LegalDocumentShell";

export const metadata: Metadata = {
  title: "سياسة الخصوصية وحماية البيانات",
  description:
    "سياسة الخصوصية لمنصة وتطبيق متحكم (Mot7km): كيف نحمي بيانات مطعمك، حقوقك الكاملة في التعديل والحذف، وعدم بيع بياناتك لأي طرف ثالث.",
  alternates: {
    canonical: `${BRAND.domain}/privacy`,
  },
  openGraph: {
    title: "سياسة الخصوصية | متحكم Mot7km",
    description:
      "بيانات مطعمك ملكك 100% — تعرّف على التزامات الخصوصية وحقوق حذف البيانات في متحكم.",
    url: `${BRAND.domain}/privacy`,
    type: "website",
    images: [{ url: "/og/og-home.png", width: 1200, height: 630, alt: "سياسة الخصوصية متحكم" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "سياسة الخصوصية | متحكم Mot7km",
    description: "كيف نحمي بيانات مطعمك في منصة وتطبيق متحكم.",
    images: ["/og/og-home.png"],
  },
};

const HIGHLIGHTS = [
  {
    titleAr: "بيانات مطعمك ملكك 100%",
    titleEn: "You own your data 100%",
    descAr: "قوائمك، أسعارك، وصور أطباقك تظل ملكاً خالصاً لمكانك.",
    descEn: "Your menus, prices, and dish photography stay strictly yours.",
  },
  {
    titleAr: "لا نبيع بياناتك أبداً",
    titleEn: "Zero data selling",
    descAr: "لا نشارك أو نبيع بيانات الحسابات لأي جهات إعلانية.",
    descEn: "We never sell or trade account data with advertising brokers.",
  },
  {
    titleAr: "حق الحذف الكامل",
    titleEn: "Full deletion rights",
    descAr: "يمكنك طلب حذف حسابك وجميع البيانات نهائياً خلال 7 أيام عمل.",
    descEn: "Request permanent deletion of your account within 7 business days.",
  },
] as const;

const FOOTER_LINKS = [
  {
    href: "/delete-account",
    labelAr: "طلب حذف الحساب والبيانات",
    labelEn: "Request Account Deletion",
    tone: "rose" as const,
  },
  { href: "/terms", labelAr: "الشروط والأحكام", labelEn: "Terms of Service" },
  { href: "/contact", labelAr: "تواصل مع الدعم", labelEn: "Contact Support" },
] as const;

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "سياسة الخصوصية | متحكم Mot7km",
        url: `${BRAND.domain}/privacy`,
        inLanguage: "ar-EG",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: BRAND.domain },
          { "@type": "ListItem", position: 2, name: "سياسة الخصوصية", item: `${BRAND.domain}/privacy` },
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
      <LegalDocumentShell
        namespace="privacy"
        maxSections={16}
        activePath="/privacy"
        eyebrowAr="الخصوصية وحماية البيانات"
        eyebrowEn="PRIVACY & DATA PROTECTION"
        highlights={HIGHLIGHTS}
        footerLinks={FOOTER_LINKS}
      />
    </>
  );
}
