"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Palette,
  MessageCircle,
  Code2,
  Server,
  Globe,
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import { BRAND } from "@/lib/constants";

interface Founder {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  initialsAr: string;
  initialsEn: string;
  pillarAr: string;
  pillarEn: string;
  bioAr: string;
  bioEn: string;
  email: string;
  icon: typeof Code2;
}

const FOUNDERS: Founder[] = [
  {
    id: "ibrahim",
    nameAr: "إبراهيم ناصر",
    nameEn: "Ibrahim Nasser",
    roleAr: "شريك مؤسس و CTO",
    roleEn: "Co-Founder & CTO",
    initialsAr: "إن",
    initialsEn: "IN",
    pillarAr: "تطبيق المالك ومعمارية المنتج",
    pillarEn: "Owner App & Product Architecture",
    bioAr:
      "يقود الرؤية التقنية ومعمارية تطبيق متحكم للمُلاك، مع التركيز على سرعة التحكم اللحظي في المنيو والأسعار والعروض من الموبايل في ثوانٍ.",
    bioEn:
      "Leads technical vision and the Mot7km owner mobile architecture, focused on instant menu, pricing, and promo control directly from a smartphone.",
    email: "ibrahim@mot7km.store",
    icon: Code2,
  },
  {
    id: "amr",
    nameAr: "عمرو عاطف",
    nameEn: "Amr Atef",
    roleAr: "شريك مؤسس وقائد الباك إند",
    roleEn: "Co-Founder & Backend Lead",
    initialsAr: "عع",
    initialsEn: "AA",
    pillarAr: "البنية السحابية والذكاء الاصطناعي",
    pillarEn: "Cloud Infrastructure & AI Pipeline",
    bioAr:
      "يقود البنية التحتية السحابية، محرك استيراد المنيو بالـ AI، ونظام سجل التغييرات الآمن (Undo 24h) لضمان سرعة واستقرار كل مطعم.",
    bioEn:
      "Drives cloud infrastructure, the AI menu import pipeline, and safe 24-hour rollback snapshots to keep every restaurant storefront fast and reliable.",
    email: "amr@mot7km.store",
    icon: Server,
  },
  {
    id: "ahmed",
    nameAr: "أحمد الشاذلي",
    nameEn: "Ahmed El-Shazly",
    roleAr: "شريك مؤسس وقائد الويب",
    roleEn: "Co-Founder & Web Lead",
    initialsAr: "أش",
    initialsEn: "AE",
    pillarAr: "المنيو الرقمي وتجربة العميل",
    pillarEn: "Digital Menu & Customer UX",
    bioAr:
      "يقود تجربة المنيو الرقمي على الويب ولوحة التحكم، لتقديم تصفح فوري بدون تحميل تطبيق وتخصيص كامل بهوية وألوان كل براند.",
    bioEn:
      "Leads the web menu storefront and owner dashboard, crafting zero-app instant browsing and full brand-matched visual experiences.",
    email: "ahmed@mot7km.store",
    icon: Globe,
  },
];

export default function AboutPage() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      icon: Zap,
      titleAr: "سرعة تشغيل حقيقية",
      titleEn: "Real Operational Speed",
      descAr:
        "بدل أيام من إدخال الأصناف أو إعادة طباعة المنيو الورقي عند كل تعديل سعر، كل تحديث يظهر على الترابيزات في نفس الثانية.",
      descEn:
        "Instead of days typing items or reprinting paper menus on every price change, every update goes live across tables in seconds.",
    },
    {
      icon: Palette,
      titleAr: "هوية مطعمك أولاً",
      titleEn: "Your Brand Comes First",
      descAr:
        "صمّمنا قوالب فاخرة تستخرج ألوان اللوجو وتعرض منيو مكانك بدومينك الخاص — بدون إعلانات أو تشتيت لعميلك.",
      descEn:
        "Luxury templates extract your logo colors and serve your menu on your own domain — zero ads and zero distractions.",
    },
    {
      icon: MessageCircle,
      titleAr: "0% عمولة على طلباتك",
      titleEn: "0% Order Commission",
      descAr:
        "طلبات الدليفري والتيك أواي توصل لواتساب مطعمك مباشرة برسالة منظّمة — الربح وقاعدة العملاء يفضلوا ملكك بالكامل.",
      descEn:
        "Delivery and pickup orders arrive directly on your restaurant's WhatsApp — your margin and customer relationships stay 100% yours.",
    },
    {
      icon: ShieldCheck,
      titleAr: "مبني للسوق المصري",
      titleEn: "Built for Egypt's Reality",
      descAr:
        "من تقريب الأسعار لأقرب 5 ج.م وتراجع 24 ساعة، لعروض رمضان بتوقيت القاهرة، وتفعيل فوري بـ InstaPay بدون تعقيد.",
      descEn:
        "From 5 EGP price rounding and 24h Undo, to Cairo-time seasonal promos and instant InstaPay activation with zero friction.",
    },
  ];

  const principles = [
    isRtl
      ? "منيو يفتح في المتصفح فوراً — بدون تحميل تطبيق للعميل"
      : "Opens instantly in any mobile browser — zero app install for diners",
    isRtl
      ? "تعديل أسعار جماعي بنسبة أو رقم ثابت مع أمان Undo خلال 24 ساعة"
      : "Bulk percentage or fixed price updates backed by 24-hour Undo",
    isRtl
      ? "Google Review Boost شفاف ومتوافق 100% مع سياسات Google"
      : "Transparent Google Review Boost 100% compliant with Google policy",
    isRtl
      ? "تسعير واضح بالجنيه المصري بدون رسوم مخفية أو عمولات طلبات"
      : "Transparent EGP pricing with zero hidden fees or per-order commissions",
  ];

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] flex flex-col bg-transparent text-white"
    >
      {/* 1. Architectural Hero */}
      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-20">
        <ResponsiveContainer size="default" className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-obsidian border border-[var(--mot7km-glow)]/30 mb-5">
              <span className="font-mono text-[10.5px] font-bold text-[var(--mot7km-glow)]/85 pe-1.5 border-e border-white/15">
                01
              </span>
              <Sparkles
                size={13}
                className="text-[var(--mot7km-glow)]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-semibold text-[var(--sky-soft)] font-latin tracking-[0.1em] uppercase">
                {isRtl ? "عن متحكم" : "ABOUT MOT7KM"}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.16] heading-metallic mb-5">
              {isRtl ? (
                <>
                  نبني لـ{" "}
                  <span className="text-[var(--mot7km-glow)]">
                    أصحاب المطاعم والكافيهات
                  </span>{" "}
                  أدوات تحكّم بحجم طموحهم
                </>
              ) : (
                <>
                  Building{" "}
                  <span className="text-[var(--mot7km-glow)]">
                    modern control tools
                  </span>{" "}
                  for ambitious restaurants & cafes
                </>
              )}
            </h1>

            <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7] mb-8">
              {isRtl
                ? "متحكم منصة مصرية مصمّمة خصيصاً لتخلي إدارة منيو مطعمك، تحديث الأسعار، وطلبات الواتساب المباشرة أسهل وأسرع وأشيك — بدون عمولات وبدون تعقيد تقني."
                : "Mot7km is an Egyptian SaaS platform purpose-built to make managing your digital menu, updating prices, and capturing direct WhatsApp orders effortless — with zero commissions and zero technical overhead."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/demo" className="btn-primary rounded-xl px-6 py-3.5 text-sm">
                <span>{isRtl ? "شوف النماذج الحيّة" : "Explore Live Demos"}</span>
                <ArrowIcon size={16} aria-hidden="true" />
              </Link>
              <Link href="/pricing" className="btn-secondary rounded-xl px-6 py-3.5 text-sm">
                <span>{isRtl ? "الباقات والأسعار" : "Plans & Pricing"}</span>
              </Link>
            </div>
          </motion.div>
        </ResponsiveContainer>
      </section>

      {/* 2. Why We Built Mot7km — 4 Core Pillars */}
      <section className="relative py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="divider-hairline absolute top-0 inset-x-0"
        />
        <ResponsiveContainer size="default">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.titleEn}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <SpotlightCard
                    variant="default"
                    radiusClass="rounded-2xl"
                    innerRadiusClass="rounded-[15px]"
                    className="h-full"
                    innerClassName="p-6 flex flex-col"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[var(--mot7km-glow)]/12 border border-[var(--mot7km-glow)]/25 flex items-center justify-center text-[var(--mot7km-glow)] mb-4">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h2 className="font-display font-bold text-lg text-white mb-2">
                      {isRtl ? item.titleAr : item.titleEn}
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-[1.7]">
                      {isRtl ? item.descAr : item.descEn}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </ResponsiveContainer>
      </section>

      {/* 3. Product Commitment Strip */}
      <section className="py-10 sm:py-14">
        <ResponsiveContainer size="default">
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-3xl"
            innerRadiusClass="rounded-[22.5px]"
            innerClassName="p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--sky-soft)]">
                  {isRtl ? "فلسفة المنتج" : "PRODUCT STANDARD"}
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-[1.24] heading-metallic">
                  {isRtl
                    ? "تقنية فاخرة تخدم شغلك اليومي ببساطة"
                    : "Premium software built for real daily operations"}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-[1.7]">
                  {isRtl
                    ? "كل ميزة في متحكم وُلدت من تحدّي حقيقي بيواجه أصحاب المطاعم والكافيهات في مصر — بدون حشو ولا تعقيد."
                    : "Every feature in Mot7km solves a real daily pain point for restaurant and cafe owners in Egypt — zero bloat, zero fluff."}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {principles.map((text, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[var(--teal-soft)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm text-[var(--text-secondary)] leading-[1.6]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </ResponsiveContainer>
      </section>

      {/* 4. Founding Team */}
      <section className="relative py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="divider-hairline absolute top-0 inset-x-0"
        />
        <ResponsiveContainer size="default">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-obsidian border border-white/10 text-[11px] font-latin font-semibold tracking-[0.12em] uppercase text-[var(--sky-soft)] mb-4">
              {isRtl ? "فريق التأسيس" : "FOUNDING TEAM"}
            </span>
            <h2 className="font-display font-extrabold text-[clamp(1.7rem,3.1vw,2.5rem)] leading-[1.22] heading-metallic mb-3">
              {isRtl ? "المهندسون خلف متحكم" : "The engineers behind Mot7km"}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {isRtl
                ? "فريق هندسي واحد يبني الموبايل، السحابة، وتجربة الويب بتناغم كامل."
                : "One dedicated engineering team crafting the owner app, cloud AI pipeline, and web menu experience together."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((member, idx) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <SpotlightCard
                    variant="default"
                    radiusClass="rounded-3xl"
                    innerRadiusClass="rounded-[22.5px]"
                    className="h-full"
                    innerClassName="p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--brand-ocean)]/35 to-[var(--mot7km-glow)]/20 border border-[var(--mot7km-glow)]/35 flex items-center justify-center font-display font-extrabold text-xl text-white">
                          {isRtl ? member.initialsAr : member.initialsEn}
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-[var(--sky-soft)]">
                          <Icon size={18} aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="font-display font-extrabold text-xl text-white mb-1">
                        {isRtl ? member.nameAr : member.nameEn}
                      </h3>
                      <p className="text-xs font-semibold text-[var(--mot7km-glow)] mb-3">
                        {isRtl ? member.roleAr : member.roleEn}
                      </p>

                      <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-[var(--text-muted)] mb-4">
                        {isRtl ? member.pillarAr : member.pillarEn}
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-[1.7] mb-6">
                        {isRtl ? member.bioAr : member.bioEn}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                      <a
                        href={`mailto:${member.email}`}
                        dir="ltr"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--sky-soft)] transition-colors [unicode-bidi:isolate]"
                      >
                        <Mail size={13} aria-hidden="true" />
                        <span>{member.email}</span>
                      </a>
                      <span
                        dir="ltr"
                        className="text-[10px] font-latin font-bold tracking-[0.12em] uppercase text-[var(--text-subtle)]"
                      >
                        {BRAND.nameEn}
                      </span>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </ResponsiveContainer>
      </section>

      <FinalCTA />
      <Footer />
    </main>
  );
}
