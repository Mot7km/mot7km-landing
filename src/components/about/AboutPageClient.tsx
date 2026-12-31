"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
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
  Copy,
  Check,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Layers,
  Clock,
  AlertCircle,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import FinalCTA from "@/components/sections/FinalCTA";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND } from "@/lib/constants";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Founder {
  id: string;
  num: string;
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
  glowGradient: string;
  accentColor: string;
}

const FOUNDERS: readonly Founder[] = [
  {
    id: "ibrahim",
    num: "01",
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
    glowGradient:
      "radial-gradient(ellipse 80% 48% at 50% -10%, rgba(56, 189, 248, 0.18) 0%, transparent 74%)",
    accentColor: "#7DD3FC",
  },
  {
    id: "amr",
    num: "02",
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
    glowGradient:
      "radial-gradient(ellipse 80% 48% at 50% -10%, rgba(20, 184, 166, 0.16) 0%, transparent 74%)",
    accentColor: "#5EEAD4",
  },
  {
    id: "ahmed",
    num: "03",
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
    glowGradient:
      "radial-gradient(ellipse 80% 48% at 50% -10%, rgba(16, 107, 163, 0.22) 0%, transparent 74%)",
    accentColor: "#38BDF8",
  },
];

export default function AboutPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const timelineRef = useRef<HTMLDivElement>(null);
  const foundersRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const smoothTimeline = useSpring(timelineScroll, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const spineScaleY = useTransform(
    smoothTimeline,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  const { scrollYProgress: foundersScroll } = useScroll({
    target: foundersRef,
    offset: ["start end", "center 78%"],
  });
  const smoothFounders = useSpring(foundersScroll, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const foundersY = useTransform(
    smoothFounders,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [20, 0]
  );

  const handleCopyEmail = useCallback(async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(
        () => setCopiedEmail((prev) => (prev === email ? null : prev)),
        2000
      );
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  const storyMilestones = [
    {
      num: "01",
      variant: "default" as const,
      icon: AlertCircle,
      badgeAr: "البداية",
      badgeEn: "ORIGIN",
      titleAr: "المشكلة اللي بدأنا منها",
      titleEn: "The pain we started with",
      descAr:
        "شفنا أصحاب مطاعم وكافيهات في مصر بيضيعوا فلوس ووقت في إعادة طباعة المنيو الورقي، ستيكرات تعديل الأسعار، وملفات PDF تقيلة — وفوق ده عمولات بتقتطع جزء كبير من ربح كل طلب.",
      descEn:
        "We saw Egyptian restaurants and cafes burning cash reprinting paper menus, covering prices with stickers, sending heavy PDFs, and losing margin on recurring order commissions.",
      dotClass: "bg-white/[0.16] border-white/[0.28] text-[var(--text-secondary)]",
      cta: null,
    },
    {
      num: "02",
      variant: "sky" as const,
      icon: Sparkles,
      badgeAr: "متاح الآن",
      badgeEn: "LIVE TODAY",
      titleAr: "المتاح اليوم — Mot7km QR Menu",
      titleEn: "Live today — Mot7km QR Menu",
      descAr:
        "منظومة جاهزة للعمل في دقايق: استيراد المنيو الورقي بالـ AI، تعديل الأسعار الجماعي مع تقريب 5 ج.م وحماية Undo 24h، 10 قوالب بألوان اللوجو، طلبات واتساب بـ 0% عمولة، وGoogle Review Boost متوافق تماماً.",
      descEn:
        "A production-ready toolkit live in minutes: AI menu import, bulk price editing with 5 EGP rounding and 24h Undo, 10 logo-matched templates, 0% fee WhatsApp orders, and compliant Google Review Boost.",
      dotClass:
        "bg-[var(--brand-ocean)] border-[var(--mot7km-glow)] text-white shadow-[0_0_16px_rgba(56,189,248,0.65)]",
      cta: { href: "/features", ar: "استكشف المميزات المتاحة", en: "Explore live features" },
    },
    {
      num: "03",
      variant: "gold" as const,
      icon: Clock,
      badgeAr: "قريباً",
      badgeEn: "COMING SOON",
      titleAr: "القادم قريباً — Mot7km OS",
      titleEn: "Coming soon — Mot7km OS",
      descAr:
        "نوسّع المنصة لتصبح نظام تشغيل متكامل يتربط تلقائياً بنفس منيو مكانك: نظام كاشير سحابي (Cloud POS)، إدارة الفريق والعمليات (Staff Operations)، شاشة المطبخ الذكية (KDS)، والمخزون وتكلفة الريسبي.",
      descEn:
        "Expanding natively on top of your live menu into Cloud POS (offline-first), Staff Operations, Kitchen Display Systems (KDS), and recipe-linked inventory control.",
      dotClass:
        "bg-[var(--founding-gold-deep)]/35 border-[var(--founding-gold)] text-[var(--founding-gold)] shadow-[0_0_16px_rgba(243,217,139,0.45)]",
      cta: {
        href: "/features#coming-soon",
        ar: "شوف خارطة الطريق القادمة",
        en: "Preview upcoming OS",
      },
    },
  ];

  const pillars = [
    {
      span: "lg:col-span-7",
      variant: "sky" as const,
      icon: Zap,
      titleAr: "سرعة تشغيل حقيقية",
      titleEn: "Real Operational Speed",
      descAr:
        "بدل أيام من إدخال الأصناف أو إعادة طباعة المنيو الورقي عند كل تعديل سعر، كل تحديث يظهر على الترابيزات في نفس الثانية من اللابتوب أو الموبايل.",
      descEn:
        "Instead of days typing items or reprinting paper menus on every price change, every update goes live across tables in seconds from web or mobile.",
    },
    {
      span: "lg:col-span-5",
      variant: "default" as const,
      icon: Palette,
      titleAr: "هوية مطعمك أولاً",
      titleEn: "Your Brand Comes First",
      descAr:
        "قوالب فاخرة تستخرج ألوان اللوجو وتعرض منيو مكانك بدومينك الخاص — بدون إعلانات أو تشتيت لعميلك.",
      descEn:
        "Luxury templates extract your logo colors and serve your menu on your own domain — zero ads, zero distractions.",
    },
    {
      span: "lg:col-span-5",
      variant: "default" as const,
      icon: MessageCircle,
      titleAr: "0% عمولة على طلباتك",
      titleEn: "0% Order Commission",
      descAr:
        "طلبات الدليفري والتيك أواي توصل لواتساب مطعمك مباشرة برسالة منظّمة — الربح وقاعدة العملاء يفضلوا ملكك بالكامل.",
      descEn:
        "Delivery and pickup orders land straight on your WhatsApp — your margins and guest relationships stay 100% yours.",
    },
    {
      span: "lg:col-span-7",
      variant: "sky" as const,
      icon: ShieldCheck,
      titleAr: "مبني للسوق المصري",
      titleEn: "Built for Egypt's Reality",
      descAr:
        "من تقريب الأسعار لأقرب 5 ج.م وتراجع 24 ساعة، لعروض رمضان وHappy Hour بتوقيت القاهرة، وتفعيل فوري عبر InstaPay بدون بطاقة ائتمانية أو تعقيد.",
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
      {/* =========================================================
          CHAPTER 1: 12-COL ARCHITECTURAL HERO + IDENTITY CARD
          ========================================================= */}
      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-20 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 end-[6%] w-[620px] h-[440px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 50% 24%, rgba(24, 138, 194, 0.22) 0%, rgba(20, 184, 166, 0.08) 52%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 text-center lg:text-start flex flex-col items-center lg:items-start"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-5">
                <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                  01
                </LtrNumber>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <Sparkles
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span
                  className={`text-[11px] font-semibold text-[var(--sky-soft)] ${
                    isRtl
                      ? "tracking-normal"
                      : "font-latin tracking-[0.12em] uppercase"
                  }`}
                >
                  {isRtl ? "عن متحكم" : "ABOUT MOT7KM"}
                </span>
              </div>

              <h1
                className={`font-display font-extrabold text-[clamp(1.9rem,3.6vw,3.15rem)] heading-metallic mb-5 max-w-[20ch] ${
                  isRtl
                    ? "leading-[1.24] tracking-normal"
                    : "leading-[1.1] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    نبني لـ{" "}
                    <span className="text-accent-sky">
                      أصحاب المطاعم والكافيهات
                    </span>{" "}
                    أدوات تحكّم بحجم طموحهم
                  </>
                ) : (
                  <>
                    Building{" "}
                    <span className="text-accent-sky">
                      modern control tools
                    </span>{" "}
                    for ambitious restaurants &amp; cafes
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] max-w-[54ch] leading-[1.72] mb-8">
                {isRtl
                  ? "متحكم منصة مصرية مصمّمة خصيصاً لتخلي إدارة منيو مطعمك، تحديث الأسعار، وطلبات الواتساب المباشرة أسهل وأسرع وأشيك — بدون عمولات وبدون تعقيد تقني."
                  : "Mot7km is an Egyptian SaaS platform purpose-built to make managing your digital menu, updating prices, and capturing direct WhatsApp orders effortless — with zero commissions and zero technical overhead."}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/demo"
                  className="min-h-[48px] px-6 rounded-xl btn-primary btn-shimmer font-display font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>
                    {isRtl ? "شوف النماذج الحيّة" : "Explore Live Demos"}
                  </span>
                  <ArrowRight
                    size={15}
                    className="rtl:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/pricing"
                  className="min-h-[48px] px-6 rounded-xl btn-secondary font-display font-semibold text-sm inline-flex items-center justify-center whitespace-nowrap"
                >
                  {isRtl ? "الباقات والأسعار" : "Plans & Pricing"}
                </Link>
              </div>
            </motion.div>

            {/* Identity & Origin Card (Official Untouched Mot7km Lockup) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[28px]"
                innerRadiusClass="rounded-[26.5px]"
                innerClassName="p-6 sm:p-7 space-y-5"
                topGlowGradient="radial-gradient(ellipse 75% 48% at 50% -10%, rgba(56,189,248,0.22) 0%, transparent 74%)"
              >
                <div className="relative z-10 flex flex-col items-center text-center py-3 group/lockup">
                  <div className="relative flex items-center justify-center mb-3.5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,transparent_70%)] opacity-80 group-hover/lockup:opacity-100 transition-opacity duration-500"
                    />
                    <Image
                      src="/assets/logo/mot7km_logo%20(2).png"
                      alt="Mot7km Logo"
                      width={64}
                      height={64}
                      loading="eager"
                      fetchPriority="high"
                      className="relative z-10 w-16 h-16 object-contain transition-transform duration-300 ease-out group-hover/lockup:rotate-12 group-hover/lockup:scale-105"
                    />
                  </div>
                  <div
                    dir="ltr"
                    className="font-latin font-extrabold text-2xl sm:text-3xl tracking-tight text-white [unicode-bidi:isolate]"
                  >
                    {BRAND.nameEn}
                  </div>
                  <div
                    dir="ltr"
                    className="font-latin text-[10.5px] font-semibold tracking-[0.26em] uppercase text-[var(--sky-soft)]/80 mt-1"
                  >
                    {BRAND.tagline}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/55 to-transparent"
                />

                <div className="relative z-10 space-y-2.5">
                  {[
                    {
                      icon: MapPin,
                      ar: "القاهرة، مصر — مبني للسوق المصري",
                      en: "Cairo, Egypt — Built for local hospitality",
                    },
                    {
                      icon: MessageCircle,
                      ar: "0% عمولة على كل طلبات واتساب",
                      en: "0% commission on direct WhatsApp orders",
                    },
                    {
                      icon: Layers,
                      ar: "موبايل + ويب + سحابة بتناغم واحد",
                      en: "Mobile + Web + Cloud in one unified stack",
                    },
                  ].map((fact) => {
                    const FactIcon = fact.icon;
                    return (
                      <div
                        key={fact.en}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#040813]/72 border border-white/[0.08]"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[var(--brand-ocean)]/26 border border-[#38BDF8]/35 text-[var(--sky-soft)] flex items-center justify-center shrink-0">
                          <FactIcon size={15} aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]/92">
                          {isRtl ? fact.ar : fact.en}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 2: SCROLL-LIT STORY & ECOSYSTEM TIMELINE
          ========================================================= */}
      <section className="relative py-20 sm:py-24 overflow-x-clip">
        <ResponsiveContainer size="default">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
              <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                02
              </LtrNumber>
              <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
              <span
                className={`text-[11px] font-semibold text-[var(--text-secondary)] ${
                  isRtl
                    ? "tracking-normal"
                    : "font-latin tracking-[0.12em] uppercase"
                }`}
              >
                {isRtl ? "القصة وخارطة الطريق" : "STORY & ROADMAP"}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.7rem,3.1vw,2.55rem)] heading-metallic mb-3 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.14] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  من مشكلة يومية في المطاعم إلى{" "}
                  <span className="text-accent-sky">منظومة تشغيل متكاملة</span>
                </>
              ) : (
                <>
                  From everyday menu pain to a{" "}
                  <span className="text-accent-sky">complete restaurant OS</span>
                </>
              )}
            </h2>
          </div>

          <div
            ref={timelineRef}
            className="relative max-w-4xl mx-auto ps-0 sm:ps-10 space-y-5"
          >
            {/* Scroll-filled vertical luminous spine (sm+) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-8 bottom-8 start-[15px] w-[2px] rounded-full bg-white/[0.08] overflow-hidden"
            >
              <motion.div
                style={{ scaleY: spineScaleY, transformOrigin: "50% 0%" }}
                className="w-full h-full rounded-full bg-gradient-to-b from-white/40 via-[#38BDF8] to-[#F3D98B]"
              />
            </div>

            {storyMilestones.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="relative">
                  <span
                    aria-hidden="true"
                    className={`hidden sm:flex items-center justify-center absolute top-7 -start-10 w-8 h-8 rounded-full border z-10 ${item.dotClass}`}
                  >
                    <Icon size={14} />
                  </span>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    <SpotlightCard
                      variant={item.variant}
                      radiusClass="rounded-[24px]"
                      innerRadiusClass="rounded-[22.5px]"
                      innerClassName="p-6 sm:p-7 space-y-3"
                    >
                      <div className="relative z-10 flex flex-wrap items-center gap-2.5">
                        <LtrNumber className="text-xs font-bold text-[var(--sky-soft)]">
                          {item.num}
                        </LtrNumber>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold border ${
                            item.variant === "gold"
                              ? "bg-[var(--founding-gold-deep)]/18 border-[var(--founding-gold)]/40 text-[var(--founding-gold)]"
                              : item.variant === "sky"
                              ? "bg-[var(--growth-teal)]/16 border-[var(--teal-soft)]/40 text-[var(--teal-soft)]"
                              : "bg-white/[0.045] border-white/[0.10] text-[var(--text-muted)]"
                          }`}
                        >
                          {isRtl ? item.badgeAr : item.badgeEn}
                        </span>
                      </div>

                      <h3 className="relative z-10 font-display font-extrabold text-lg sm:text-xl text-white">
                        {isRtl ? item.titleAr : item.titleEn}
                      </h3>

                      <p className="relative z-10 text-sm text-[var(--text-secondary)] leading-[1.75]">
                        {isRtl ? item.descAr : item.descEn}
                      </p>

                      {item.cta && (
                        <div className="relative z-10 pt-1">
                          <Link
                            href={item.cta.href}
                            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-bold transition-colors group ${
                              item.variant === "gold"
                                ? "text-[var(--founding-gold)] hover:text-white"
                                : "text-[var(--sky-soft)] hover:text-white"
                            }`}
                          >
                            <span>{isRtl ? item.cta.ar : item.cta.en}</span>
                            <ArrowRight
                              size={14}
                              aria-hidden="true"
                              className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                            />
                          </Link>
                        </div>
                      )}
                    </SpotlightCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider variant="gold" />
      </section>

      {/* =========================================================
          CHAPTER 3: ASYMMETRIC BENTO PILLARS + PRODUCT STANDARD
          ========================================================= */}
      <section className="relative py-20 sm:py-24 overflow-x-clip">
        <ResponsiveContainer size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.titleEn}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`${item.span} flex`}
                >
                  <SpotlightCard
                    variant={item.variant}
                    radiusClass="rounded-[24px]"
                    innerRadiusClass="rounded-[22.5px]"
                    className="w-full flex"
                    innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-4"
                  >
                    <div className="relative z-10 w-11 h-11 rounded-xl bg-[var(--mot7km-glow)]/12 border border-[var(--mot7km-glow)]/28 flex items-center justify-center text-[var(--mot7km-glow)]">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div className="relative z-10">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">
                        {isRtl ? item.titleAr : item.titleEn}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-[1.72]">
                        {isRtl ? item.descAr : item.descEn}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          <SpotlightCard
            variant="sky"
            radiusClass="rounded-3xl"
            innerRadiusClass="rounded-[22.5px]"
            innerClassName="p-6 sm:p-10"
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span
                  className={`text-xs font-bold text-[var(--sky-soft)] block ${
                    isRtl
                      ? "tracking-normal"
                      : "font-mono uppercase tracking-[0.14em]"
                  }`}
                >
                  {isRtl ? "فلسفة المنتج" : "PRODUCT STANDARD"}
                </span>
                <h2
                  className={`font-display font-extrabold text-2xl sm:text-3xl leading-[1.24] heading-metallic ${
                    isRtl ? "tracking-normal" : ""
                  }`}
                >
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
                {principles.map((text) => (
                  <div
                    key={text}
                    className="rounded-xl bg-[#040813]/72 border border-white/[0.08] p-4 flex items-start gap-2.5"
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

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 4: FOUNDING TEAM (COPY EMAIL + SCROLL LIFT)
          ========================================================= */}
      <section className="relative py-20 sm:py-24 overflow-x-clip">
        <ResponsiveContainer size="default">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
              <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                03
              </LtrNumber>
              <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
              <span
                className={`text-[11px] font-semibold text-[var(--sky-soft)] ${
                  isRtl
                    ? "tracking-normal"
                    : "font-latin tracking-[0.12em] uppercase"
                }`}
              >
                {isRtl ? "فريق التأسيس" : "FOUNDING TEAM"}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.7rem,3.1vw,2.5rem)] leading-[1.22] heading-metallic mb-3 ${
                isRtl ? "tracking-normal" : "tracking-[-0.02em]"
              }`}
            >
              {isRtl ? "المهندسون خلف متحكم" : "The engineers behind Mot7km"}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {isRtl
                ? "فريق هندسي واحد يبني الموبايل، السحابة، وتجربة الويب بتناغم كامل."
                : "One dedicated engineering team crafting the owner app, cloud AI pipeline, and web menu experience together."}
            </p>
          </div>

          <motion.div
            ref={foundersRef}
            style={{ y: foundersY }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 will-change-transform"
          >
            {FOUNDERS.map((member) => {
              const Icon = member.icon;
              const isCopied = copiedEmail === member.email;
              return (
                <SpotlightCard
                  key={member.id}
                  variant="default"
                  radiusClass="rounded-3xl"
                  innerRadiusClass="rounded-[22.5px]"
                  topGlowGradient={member.glowGradient}
                  className="h-full flex transition-transform duration-250 hover:-translate-y-1"
                  innerClassName="p-6 sm:p-7 flex flex-col justify-between"
                >
                  {/* Engraved Corner Index */}
                  <span
                    aria-hidden="true"
                    dir="ltr"
                    className="pointer-events-none select-none absolute top-4 end-5 font-latin font-extrabold text-4xl leading-none bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(186,230,253,0.12) 0%, transparent 100%)",
                    }}
                  >
                    {member.num}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--brand-ocean)]/35 to-[var(--mot7km-glow)]/20 border border-[var(--mot7km-glow)]/35 flex items-center justify-center font-display font-extrabold text-xl text-white">
                        {isRtl ? member.initialsAr : member.initialsEn}
                      </div>
                      <div
                        className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center"
                        style={{ color: member.accentColor }}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-xl text-white mb-1">
                      {isRtl ? member.nameAr : member.nameEn}
                    </h3>
                    <p
                      className="text-xs font-semibold mb-3"
                      style={{ color: member.accentColor }}
                    >
                      {isRtl ? member.roleAr : member.roleEn}
                    </p>

                    <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-medium text-[var(--text-muted)] mb-4">
                      {isRtl ? member.pillarAr : member.pillarEn}
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-[1.7] mb-6">
                      {isRtl ? member.bioAr : member.bioEn}
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${member.email}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--sky-soft)] transition-colors truncate [unicode-bidi:isolate]"
                    >
                      <Mail size={13} className="shrink-0" aria-hidden="true" />
                      <span className="truncate">{member.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyEmail(member.email)}
                      aria-label={
                        isRtl
                          ? `نسخ بريد ${member.nameAr}`
                          : `Copy ${member.nameEn}'s email`
                      }
                      className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.10] border border-white/[0.10] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            size={12}
                            className="text-[var(--teal-soft)]"
                            aria-hidden="true"
                          />
                          <span className="text-[var(--teal-soft)]">
                            {isRtl ? "تم" : "Copied"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} aria-hidden="true" />
                          <span>{isRtl ? "نسخ" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}
          </motion.div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <FinalCTA />
      <Footer />
    </main>
  );
}
