import type { Metadata } from "next";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "الأسعار والباقات بالجنيه المصري",
  description:
    "باقات واضحة للمطاعم والكافيهات في مصر: Free و Starter و Pro Brand مع تجربة 14 يوم مجاناً وعرض Founding 30 بخصم 30% ثابت.",
  openGraph: {
    images: [
      {
        url: "/og/og-pricing.png",
        width: 1200,
        height: 630,
        alt: "أسعار وباقات متحكم Mot7km",
      },
    ],
  },
};

export default function PricingPage() {
  return (
    <main className="min-h-[100dvh] bg-transparent text-text-primary pt-6">
      <Pricing />
      <div className="divider-hairline" />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
