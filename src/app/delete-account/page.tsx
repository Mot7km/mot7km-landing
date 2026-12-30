import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import DeleteAccountClient from "@/components/legal/DeleteAccountClient";

export const metadata: Metadata = {
  title: "طلب حذف الحساب والبيانات",
  description:
    "اطلب الحذف النهائي لحسابك في متحكم (Mot7km) وكل بيانات المنيو والفروع والصور المرتبطة به عبر واتساب أو البريد الإلكتروني privacy@mot7km.store خلال 7 أيام عمل.",
  alternates: {
    canonical: `${BRAND.domain}/delete-account`,
  },
  openGraph: {
    title: "حذف الحساب والبيانات | متحكم Mot7km",
    description:
      "مركز شفاف لحذف حسابك وجميع البيانات المرتبطة به نهائياً خلال 7 أيام عمل.",
    url: `${BRAND.domain}/delete-account`,
    type: "website",
    images: [{ url: "/og/og-home.png", width: 1200, height: 630, alt: "حذف الحساب متحكم" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "حذف الحساب والبيانات | متحكم Mot7km",
    description: "اطلب الحذف النهائي لحسابك في متحكم خلال 7 أيام عمل.",
    images: ["/og/og-home.png"],
  },
};

export default function DeleteAccountPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: BRAND.domain },
      { "@type": "ListItem", position: 2, name: "حذف الحساب والبيانات", item: `${BRAND.domain}/delete-account` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DeleteAccountClient />
    </>
  );
}
