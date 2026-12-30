import type { Metadata } from "next";
import {
  Alexandria,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import I18nProvider from "@/components/providers/I18nProvider";
import AttributionProvider from "@/components/providers/AttributionProvider";
import Navbar from "@/components/layout/Navbar";
import Mot7kmBackground from "@/components/ui/Mot7kmBackground";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import { BRAND } from "@/lib/constants";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "متحكم | Mot7km — حوّل منيو مطعمك لمنيو QR ذكي بالـ AI",
    template: "%s | متحكم Mot7km",
  },
  description:
    "حوّل منيو مطعمك الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي في 3 دقايق. تعديل أسعار جماعي بضغطة، طلبات واتساب بـ 0% عمولة، بدون إعلانات.",
  keywords: [
    "متحكم",
    "Mot7km",
    "منيو QR",
    "منيو الكتروني",
    "منيو ديجيتال للمطاعم",
    "منيو مطعمك",
    "منيو كافيهات",
    "طلبات واتساب بدون عمولة",
    "AI menu importer",
    "QR menu Egypt",
    "digital menu",
  ],
  icons: {
    icon: [
      { url: "/favicons/favicon.ico", sizes: "any" },
      { url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicons/favicon.ico",
    apple: "/favicons/apple-touch-icon.png",
  },
  openGraph: {
    title: "متحكم | Mot7km — منيو QR ذكي لمطعمك بالـ AI في 3 دقايق",
    description:
      "منيو مطعمك بألوان اللوجو بالذكاء الاصطناعي، تعديل أسعار جماعي بضغطة مع Undo خلال 24 ساعة، وطلبات واتساب بـ 0% عمولة.",
    url: BRAND.domain,
    siteName: "متحكم (Mot7km)",
    images: [
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "متحكم Mot7km — منيو QR ذكي للمطاعم والكافيهات",
      },
    ],
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "متحكم | Mot7km",
    description: "حوّل منيو مطعمك لمنيو QR فخم بالذكاء الاصطناعي — 0% عمولة.",
    images: ["/og/og-home.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${BRAND.domain}/#organization`,
        name: BRAND.nameAr,
        alternateName: [BRAND.nameEn, "منصة متحكم", "تطبيق متحكم"],
        url: BRAND.domain,
        logo: `${BRAND.domain}/brand/emblem.png`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${BRAND.whatsappNumber}`,
          contactType: "sales",
          areaServed: "EG",
          availableLanguage: ["ar", "en"],
        },
        sameAs: [
          BRAND.socials.facebook,
          BRAND.socials.instagram,
          BRAND.socials.tiktok,
          BRAND.socials.linkedin,
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${BRAND.domain}/#application`,
        name: "متحكم - Mot7km",
        alternateName: [BRAND.nameAr, BRAND.nameEn],
        operatingSystem: "Web, iOS, Android",
        applicationCategory: "BusinessApplication",
        description:
          "منصة متحكم لتحويل المنيو الورقي لمنيو QR تفاعلي بألوان اللوجو بالذكاء الاصطناعي مع طلبات واتساب بـ 0% عمولة.",
        url: BRAND.domain,
        image: `${BRAND.domain}/og/og-home.png`,
        author: { "@id": `${BRAND.domain}/#organization` },
        offers: {
          "@type": "AggregateOffer",
          lowPrice: "0",
          highPrice: "950",
          priceCurrency: "EGP",
          offerCount: "3",
        },
      },
    ],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`dark ${alexandria.variable} ${ibmPlexArabic.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-transparent text-text-primary overflow-x-clip pt-[64px] md:pt-[72px] selection:bg-[var(--mot7km-glow)]/25 selection:text-white">
        <Mot7kmBackground mode="fixed" />
        <I18nProvider>
          <AttributionProvider>
            <ScrollProgressBar />
            <Navbar />
            {children}
          </AttributionProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
