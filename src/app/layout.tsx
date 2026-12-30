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
import {
  BRAND_KEYWORDS,
  FEATURE_KEYWORDS_AR,
  FEATURE_KEYWORDS_EN,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildSoftwareAppSchema,
} from "@/lib/seo";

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
  applicationName: "متحكم | Mot7km",
  authors: [{ name: "Mot7km — متحكم", url: BRAND.domain }],
  creator: "Mot7km — متحكم",
  publisher: "Mot7km — متحكم",
  category: "business",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  title: {
    default: "متحكم | Mot7km — حوّل منيو مطعمك لمنيو QR ذكي بالـ AI",
    template: "%s | متحكم Mot7km",
  },
  description:
    "منصة متحكم (Mot7km): حوّل منيو مطعمك الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي في 3 دقايق. تعديل أسعار جماعي مع Undo 24h، طلبات واتساب بـ 0% عمولة، Google Review Boost، وQR Standee جاهز للطباعة.",
  keywords: [...BRAND_KEYWORDS, ...FEATURE_KEYWORDS_AR, ...FEATURE_KEYWORDS_EN],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
  icons: {
    icon: [
      { url: "/favicons/favicon.ico", sizes: "any" },
      { url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicons/favicon.ico",
    apple: "/favicons/apple-touch-icon.png",
  },
  openGraph: {
    title: "متحكم | Mot7km — منيو QR ذكي لمطعمك بالـ AI في 3 دقايق",
    description:
      "منيو مطعمك بألوان اللوجو بالذكاء الاصطناعي، تعديل أسعار جماعي بضغطة مع Undo خلال 24 ساعة، وطلبات واتساب بـ 0% عمولة.",
    url: BRAND.domain,
    siteName: "متحكم | Mot7km",
    images: [
      {
        url: "/og/og-home.png",
        width: 1200,
        height: 630,
        alt: "متحكم Mot7km — منيو QR ذكي للمطاعم والكافيهات في مصر",
      },
    ],
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "متحكم | Mot7km — منيو QR ذكي بالـ AI",
    description:
      "حوّل منيو مطعمك الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي — تعديل أسعار جماعي وطلبات واتساب بـ 0% عمولة.",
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
      buildOrganizationSchema(),
      buildWebSiteSchema(),
      buildSoftwareAppSchema(BRAND.domain),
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
