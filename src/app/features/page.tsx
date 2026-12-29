import type { Metadata } from "next";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowItWorks";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "المميزات — منيو QR ذكي بالذكاء الاصطناعي",
  description:
    "اكتشف كل أدوات متحكم: استيراد المنيو الورقي بالـ AI في 3 دقايق، تعديل الأسعار الجماعي مع Undo 24h، Branding Studio بألوان اللوجو، وطلبات واتساب بـ 0% عمولة.",
};

export default function FeaturesPage() {
  return (
    <main className="min-h-[100dvh] bg-transparent text-text-primary pt-6">
      <Features />
      <div className="divider-hairline" />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </main>
  );
}
