"use client";

import { useRef, useState, useMemo, useCallback, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Layers,
  Sparkles,
  Check,
  CheckCircle2,
  Minus,
  ArrowRight,
  Clock,
  Crown,
  ChefHat,
  BarChart3,
  MonitorSmartphone,
  Users,
  WifiOff,
  QrCode,
  MessageCircle,
  ShieldCheck,
  AlertTriangle,
  Eye,
} from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  ALL_CHAPTERS,
  renderStageWidget,
  type ChapterItem,
} from "@/components/sections/Features/shared";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type SuiteFilter = "all" | "build" | "brand" | "growth";

const SUITE_FILTERS = [
  { id: "all", ar: "الكل", en: "All Tools" },
  { id: "build", ar: "الذكاء الاصطناعي والأسعار", en: "AI & Pricing" },
  { id: "brand", ar: "الهوية والـ QR", en: "Brand & QR" },
  { id: "growth", ar: "الطلبات والنمو", en: "Orders & Growth" },
] as const;

const FEATURE_META: Record<
  ChapterItem["id"],
  {
    group: Exclude<SuiteFilter, "all">;
    variant: "default" | "sky" | "gold";
    image: string;
    tierAr: string;
    tierEn: string;
    specsAr: string[];
    specsEn: string[];
  }
> = {
  "ai-importer": {
    group: "build",
    variant: "sky",
    image: "/features/feat-ai.webp",
    tierAr: "كل الباقات",
    tierEn: "All Plans",
    specsAr: ["AR + EN", "أقل من 3 دقايق", "أحجام وإضافات"],
    specsEn: ["AR + EN", "Under 3 min", "Sizes & add-ons"],
  },
  "bulk-price": {
    group: "build",
    variant: "default",
    image: "/features/feat-bulk.webp",
    tierAr: "Pro Brand ★",
    tierEn: "Pro Brand ★",
    specsAr: ["تقريب 5 ج.م", "Undo 24h", "تحديد قسم"],
    specsEn: ["5 EGP rounding", "Undo 24h", "Per category"],
  },
  branding: {
    group: "brand",
    variant: "sky",
    image: "/features/feat-brand.webp",
    tierAr: "10 قوالب في Pro",
    tierEn: "10 in Pro",
    specsAr: ["ألوان اللوجو", "تباين WCAG", "دومين خاص"],
    specsEn: ["Logo palette", "WCAG contrast", "Custom domain"],
  },
  whatsapp: {
    group: "growth",
    variant: "default",
    image: "/features/feat-whatsapp.webp",
    tierAr: "Starter & Pro",
    tierEn: "Starter & Pro",
    specsAr: ["0% عمولة", "سلة منظمة", "بدون تطبيق"],
    specsEn: ["0% fee", "Itemized cart", "App-less"],
  },
  reviews: {
    group: "growth",
    variant: "gold",
    image: "/features/feat-reviews.webp",
    tierAr: "Pro Brand ★",
    tierEn: "Pro Brand ★",
    specsAr: ["متوافق 100%", "بدون حجب", "ملاحظات فورية"],
    specsEn: ["Policy safe", "No gating", "Direct feedback"],
  },
  standee: {
    group: "brand",
    variant: "sky",
    image: "/features/feat-standee.webp",
    tierAr: "Pro Brand ★",
    tierEn: "Pro Brand ★",
    specsAr: ["PDF 300 DPI", "توقيت القاهرة", "عروض رمضان"],
    specsEn: ["300 DPI PDF", "Cairo time", "Ramadan menus"],
  },
};

interface MatrixRow {
  labelAr: string;
  labelEn: string;
  free: "check" | "none" | { ar: string; en: string };
  starter: "check" | "none" | { ar: string; en: string };
  pro: "check" | "none" | { ar: string; en: string };
}

const CAPABILITY_ROWS: readonly MatrixRow[] = [
  {
    labelAr: "عدد الفروع المشمولة",
    labelEn: "Included Branches",
    free: { ar: "1 فرع", en: "1 branch" },
    starter: { ar: "1 فرع", en: "1 branch" },
    pro: { ar: "2 مشمولين", en: "2 included" },
  },
  {
    labelAr: "الأصناف والأقسام",
    labelEn: "Menu Items & Categories",
    free: { ar: "حتى 20 صنف", en: "Up to 20" },
    starter: { ar: "بلا حدود", en: "Unlimited" },
    pro: { ar: "بلا حدود", en: "Unlimited" },
  },
  {
    labelAr: "استيراد المنيو بالـ AI",
    labelEn: "AI Menu Importer",
    free: { ar: "1 / شهر", en: "1 / month" },
    starter: { ar: "2 / شهر", en: "2 / month" },
    pro: { ar: "10 / شهر", en: "10 / month" },
  },
  {
    labelAr: "قوالب الضيافة الجاهزة",
    labelEn: "Hospitality Templates",
    free: { ar: "3 قوالب", en: "3 templates" },
    starter: { ar: "6 قوالب", en: "6 templates" },
    pro: { ar: "كل الـ 10 قوالب", en: "All 10 templates" },
  },
  {
    labelAr: "Branding Studio وإزالة شعارنا",
    labelEn: "White-Label & Custom Domain",
    free: "none",
    starter: { ar: "ألوان أساسية", en: "Core palette" },
    pro: { ar: "100% + دومين خاص", en: "100% + custom domain" },
  },
  {
    labelAr: "تعديل الأسعار الجماعي + Undo 24h",
    labelEn: "Bulk Price Editor + Undo 24h",
    free: "none",
    starter: "none",
    pro: "check",
  },
  {
    labelAr: "طلبات واتساب (0% عمولة)",
    labelEn: "WhatsApp Orders (0% Fee)",
    free: { ar: "أساسي", en: "Basic" },
    starter: { ar: "كامل 0%", en: "Full 0%" },
    pro: { ar: "كامل 0%", en: "Full 0%" },
  },
  {
    labelAr: "تصدير QR Standee PDF للطاولات",
    labelEn: "Table QR Standee PDF Export",
    free: { ar: "QR عام", en: "General QR" },
    starter: { ar: "QR Studio + PDF", en: "QR Studio + PDF" },
    pro: { ar: "Standee PDF احترافي", en: "Print-ready Standee" },
  },
  {
    labelAr: "عروض رمضان المجدولة + Google Review Boost",
    labelEn: "Scheduled Promos & Google Review Boost",
    free: "none",
    starter: "none",
    pro: "check",
  },
];

function MatrixCellValue({
  value,
  isRtl,
  accent,
}: {
  value: MatrixRow["free"];
  isRtl: boolean;
  accent: "muted" | "sky" | "gold";
}) {
  if (value === "check") {
    return (
      <span
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full border ${
          accent === "gold"
            ? "bg-[var(--founding-gold-deep)]/20 border-[var(--founding-gold)]/50 text-[var(--founding-gold)]"
            : "bg-[var(--growth-teal)]/18 border-[var(--teal-soft)]/45 text-[var(--teal-soft)]"
        }`}
      >
        <Check size={13.5} aria-hidden="true" />
      </span>
    );
  }
  if (value === "none") {
    return (
      <Minus
        size={15}
        className="mx-auto text-[var(--text-subtle)]/50"
        aria-hidden="true"
      />
    );
  }
  return (
    <span
      className={`text-xs sm:text-[13px] font-semibold ${
        accent === "gold"
          ? "text-[var(--founding-gold)]"
          : accent === "sky"
          ? "text-[var(--sky-soft)]"
          : "text-[var(--text-secondary)]"
      }`}
    >
      {isRtl ? value.ar : value.en}
    </span>
  );
}

interface ScrollStackFeatureCardProps {
  chapter: ChapterItem;
  index: number;
  total: number;
  isRtl: boolean;
  prefersReducedMotion: boolean;
  onTrialClick: (msg: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Scroll-Effect Stacking Deck Card combining official web-assets showcase visuals
 * with an optional 1-click flip into the live coded interactive studio widget.
 */
function ScrollStackFeatureCard({
  chapter,
  index,
  total,
  isRtl,
  prefersReducedMotion,
  onTrialClick,
}: ScrollStackFeatureCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [interactiveMode, setInteractiveMode] = useState(false);

  const meta = FEATURE_META[chapter.id];
  const Icon = chapter.icon;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  const cardScale = useTransform(
    smoothScroll,
    [0, 0.28, 0.72, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.95, 1, 1, 0.94]
  );
  const cardY = useTransform(
    smoothScroll,
    [0, 0.26],
    prefersReducedMotion ? [0, 0] : [36, 0]
  );
  const cardOpacity = useTransform(
    smoothScroll,
    [0, 0.18, 0.82, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [0.55, 1, 1, 0.82]
  );
  const imgY = useTransform(
    smoothScroll,
    [0.15, 0.85],
    prefersReducedMotion ? [0, 0] : [14, -14]
  );
  const imgScale = useTransform(
    smoothScroll,
    [0.1, 0.5],
    prefersReducedMotion ? [1, 1] : [1.045, 1]
  );

  const featureTrialMsg = isRtl
    ? `أهلاً متحكم، عايز أجرب ميزة "${chapter.titleAr}" ضمن تجربة 14 يوم مجاناً`
    : `Hello Mot7km, I want to try "${chapter.titleEn}" in the 14-day free trial`;

  const topGlowGradient =
    meta.variant === "gold"
      ? "radial-gradient(ellipse 72% 45% at 50% -10%, rgba(212,175,55,0.16) 0%, transparent 74%)"
      : meta.variant === "sky"
      ? "radial-gradient(ellipse 72% 45% at 50% -10%, rgba(56,189,248,0.18) 0%, transparent 74%)"
      : undefined;

  return (
    <div
      ref={wrapperRef}
      id={`feature-card-${chapter.id}`}
      className="scroll-mt-28 lg:sticky"
      style={{
        top: `calc(88px + ${index * 16}px)`,
        zIndex: 10 + index,
      }}
    >
      <motion.div
        style={{ scale: cardScale, y: cardY, opacity: cardOpacity }}
        className="will-change-transform"
      >
        <SpotlightCard
          variant={meta.variant}
          radiusClass="rounded-[28px]"
          innerRadiusClass="rounded-[26.5px]"
          topGlowGradient={topGlowGradient}
          innerClassName="p-6 sm:p-8 lg:p-9 shadow-[0_30px_80px_rgba(2,6,23,0.72)]"
        >
          {/* Subtle Engraved Chapter Number Watermark */}
          <span
            aria-hidden="true"
            dir="ltr"
            className="pointer-events-none select-none hidden lg:block absolute bottom-2 start-6 font-latin font-extrabold text-[clamp(4.5rem,7vw,7rem)] leading-none tracking-[-0.04em] bg-clip-text text-transparent z-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(186,230,253,0.075) 0%, rgba(56,189,248,0.02) 78%, transparent 100%)",
            }}
          >
            {chapter.num}
          </span>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-center">
            {/* Editorial Dossier Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                      meta.variant === "gold"
                        ? "bg-[var(--founding-gold-deep)]/18 border-[var(--founding-gold)]/42 text-[var(--founding-gold)]"
                        : "bg-[var(--brand-ocean)]/26 border-[var(--mot7km-glow)]/42 text-[var(--sky-soft)]"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <LtrNumber className="text-xs font-bold text-[var(--sky-soft)]">
                    {`${chapter.num} / ${String(total).padStart(2, "0")}`}
                  </LtrNumber>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.045] border border-white/[0.10] text-[10.5px] font-semibold text-[var(--text-secondary)]">
                    {isRtl ? meta.tierAr : meta.tierEn}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--teal-soft)]">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]"
                  />
                  <span>{isRtl ? "متاح الآن" : "Live"}</span>
                </span>
              </div>

              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white leading-snug">
                {isRtl ? chapter.titleAr : chapter.titleEn}
              </h3>

              <p className="text-sm text-[var(--text-secondary)] leading-[1.72]">
                {isRtl ? chapter.descAr : chapter.descEn}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                {(isRtl ? meta.specsAr : meta.specsEn).map((spec) => (
                  <span
                    key={spec}
                    className="px-2.5 py-1 rounded-full bg-white/[0.035] border border-white/[0.08] text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Action Row: WhatsApp Trial + 1-Click Visual/Interactive Toggle */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={buildWhatsAppUrl(featureTrialMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onTrialClick(featureTrialMsg)}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs whitespace-nowrap"
                >
                  <span>{isRtl ? "جرّب هذه الميزة" : "Try this tool"}</span>
                  <ArrowRight
                    size={13.5}
                    aria-hidden="true"
                    className="rtl:rotate-180 shrink-0"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => setInteractiveMode((prev) => !prev)}
                  aria-pressed={interactiveMode}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-white/[0.045] hover:bg-white/[0.09] border border-white/[0.12] hover:border-[var(--mot7km-glow)]/45 text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                >
                  {interactiveMode ? (
                    <>
                      <Eye size={13.5} aria-hidden="true" />
                      <span>
                        {isRtl ? "عرض المعاينة" : "Visual Preview"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Sparkles
                        size={13.5}
                        className="text-[var(--mot7km-glow)]"
                        aria-hidden="true"
                      />
                      <span>
                        {isRtl ? "جرّبها تفاعلياً" : "Try Interactive"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Visual Stage Column (7 cols): Official web-assets visual <-> Interactive Studio */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-white/[0.11] bg-[#040813]/92 shadow-[0_24px_56px_rgba(2,6,23,0.75)]">
              <AnimatePresence mode="wait">
                {!interactiveMode ? (
                  <motion.div
                    key="visual-asset"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      style={{ y: imgY, scale: imgScale }}
                      className="will-change-transform"
                    >
                      <Image
                        src={meta.image}
                        alt={isRtl ? chapter.titleAr : chapter.titleEn}
                        width={1200}
                        height={800}
                        sizes="(max-width: 1023px) 100vw, 54vw"
                        className="w-full h-auto block"
                      />
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="interactive-studio"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="p-4 sm:p-6 min-h-[280px] flex flex-col justify-center overflow-x-auto"
                  >
                    {renderStageWidget(chapter.id, isRtl)}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}

export default function FeaturesPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [filter, setFilter] = useState<SuiteFilter>("all");

  const comingSoonRef = useRef<HTMLElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: comingScroll } = useScroll({
    target: comingSoonRef,
    offset: ["start end", "end start"],
  });
  const smoothComing = useSpring(comingScroll, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });
  const topRowY = useTransform(
    smoothComing,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [20, -14]
  );
  const bottomRowY = useTransform(
    smoothComing,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [30, -8]
  );

  const { scrollYProgress: matrixScroll } = useScroll({
    target: matrixRef,
    offset: ["start end", "center 78%"],
  });
  const smoothMatrix = useSpring(matrixScroll, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const matrixY = useTransform(
    smoothMatrix,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, 0]
  );
  const matrixOpacity = useTransform(
    smoothMatrix,
    [0, 0.6, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.6, 0.94, 1]
  );

  const filteredChapters = useMemo(() => {
    if (filter === "all") return ALL_CHAPTERS;
    return ALL_CHAPTERS.filter((ch) => FEATURE_META[ch.id].group === filter);
  }, [filter]);

  const filterCounts = useMemo(() => {
    const counts: Record<SuiteFilter, number> = {
      all: ALL_CHAPTERS.length,
      build: 0,
      brand: 0,
      growth: 0,
    };
    for (const ch of ALL_CHAPTERS) {
      counts[FEATURE_META[ch.id].group] += 1;
    }
    return counts;
  }, []);

  const trialMsg = isRtl
    ? "أهلاً متحكم، عايز أجرب باقة Pro Brand 14 يوم مجاناً لمنيو مطعمي"
    : "Hello Mot7km, I want to start the 14-day free Pro Brand trial for my restaurant menu";

  const earlyAccessMsg = isRtl
    ? "أهلاً متحكم، عايز أسجل في أولوية الوصول المبكر لأنظمة Cloud POS وStaff Operations"
    : "Hello Mot7km, I want early access priority for Cloud POS and Staff Operations";

  const handleWhatsApp = useCallback(
    (msg: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(msg, refCode);
      }
    },
    []
  );

  const jumpToFeature = useCallback((chapterId: ChapterItem["id"]) => {
    setFilter("all");
    window.setTimeout(() => {
      document
        .getElementById(`feature-card-${chapterId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  }, []);

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      {/* =========================================================
          CHAPTER 1: DISTINCT 12-COL PRODUCT ARCHITECTURE HERO
          ========================================================= */}
      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-20 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 end-[4%] w-[640px] h-[460px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 62% 54% at 50% 24%, rgba(24, 138, 194, 0.22) 0%, rgba(212, 175, 55, 0.08) 54%, transparent 78%)",
          }}
        />

        <ResponsiveContainer size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
            {/* Start Column (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 text-center lg:text-start flex flex-col items-center lg:items-start"
            >
              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-5">
                <Layers
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "منظومة متحكم" : "MOT7KM SUITE"}
                </span>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <span className="text-[11px] font-bold text-[var(--sky-soft)]">
                  <LtrNumber>6</LtrNumber> {isRtl ? "جاهزة" : "Live"}
                </span>
                <span aria-hidden="true" className="opacity-30">
                  •
                </span>
                <span className="text-[11px] font-bold text-[var(--founding-gold)]">
                  <LtrNumber>4</LtrNumber> {isRtl ? "قريباً" : "Soon"}
                </span>
              </div>

              <h1
                className={`font-display font-extrabold text-[clamp(1.9rem,3.6vw,3.1rem)] heading-metallic mb-4 max-w-[18ch] ${
                  isRtl
                    ? "leading-[1.24] tracking-normal"
                    : "leading-[1.1] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    منظومة ذكية تبدأ{" "}
                    <span className="text-accent-sky">بمنيو QR فخم</span> وتكبر
                    مع مطعمك
                  </>
                ) : (
                  <>
                    A smart platform starting with{" "}
                    <span className="text-accent-sky">a luxury QR menu</span>{" "}
                    built to scale
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-[52ch] mb-7">
                {isRtl
                  ? "ابدأ فوراً بـ 6 أدوات بصرية وتفاعلية لإدارة منيو مكانك وطلبات واتساب بـ 0% عمولة — مع وحدات Cloud POS وStaff Operations وKDS والمخزون القادمة لتكتمل منظومة التشغيل."
                  : "Launch today with 6 visual and interactive tools for branded QR menus and 0% fee WhatsApp orders — backed by upcoming Cloud POS, Staff Operations, KDS, and inventory modules."}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href={buildWhatsAppUrl(trialMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsApp(trialMsg)}
                  className="min-h-[48px] px-6 sm:px-7 rounded-xl btn-primary btn-shimmer font-display font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>
                    {isRtl ? "جرّب 14 يوم مجاناً" : "Start 14-Day Free Trial"}
                  </span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="rtl:rotate-180 shrink-0"
                  />
                </a>

                <Link
                  href="/demo"
                  className="min-h-[48px] px-5 sm:px-6 rounded-xl btn-secondary font-display font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <QrCode
                    size={15}
                    className="text-[var(--mot7km-glow)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isRtl ? "شوف النماذج الحيّة" : "Explore Live Demos"}
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* End Column (5 cols): Interactive System Architecture Stack Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[26px]"
                innerRadiusClass="rounded-[24.5px]"
                innerClassName="p-5 sm:p-6 space-y-5"
                topGlowGradient="radial-gradient(ellipse 80% 45% at 50% -10%, rgba(56,189,248,0.22) 0%, transparent 74%)"
              >
                {/* Layer 01: Live Today */}
                <div className="relative z-10 rounded-2xl bg-[#040813]/75 border border-[#38BDF8]/25 p-4">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-display font-bold text-white">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[var(--color-success)]"
                      />
                      <span>
                        {isRtl
                          ? "الطبقة 01 • متاحة الآن"
                          : "Layer 01 • Live Today"}
                      </span>
                    </span>
                    <LtrNumber className="text-[11px] font-bold text-[var(--sky-soft)]">
                      6 / 6
                    </LtrNumber>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {ALL_CHAPTERS.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => jumpToFeature(ch.id)}
                        className="inline-flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.045] hover:bg-[var(--brand-ocean)]/35 border border-white/[0.09] hover:border-[#38BDF8]/45 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="truncate">
                          {isRtl ? ch.shortAr : ch.shortEn}
                        </span>
                        <LtrNumber className="text-[10px] text-[var(--sky-soft)] shrink-0">
                          {ch.num}
                        </LtrNumber>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vertical Connector Line */}
                <div
                  aria-hidden="true"
                  className="relative z-10 flex justify-center -my-2.5"
                >
                  <span className="w-px h-5 bg-gradient-to-b from-[#38BDF8]/65 to-[#F3D98B]/65" />
                </div>

                {/* Layer 02: Coming Soon OS */}
                <div className="relative z-10 rounded-2xl bg-[#040813]/75 border border-[var(--founding-gold)]/28 p-4">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-display font-bold text-[var(--founding-gold)]">
                      <span
                        className="relative flex h-2 w-2 shrink-0"
                        aria-hidden="true"
                      >
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--founding-gold)] opacity-65" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--founding-gold)]" />
                      </span>
                      <span>
                        {isRtl
                          ? "الطبقة 02 • قريباً (Mot7km OS)"
                          : "Layer 02 • Coming Soon"}
                      </span>
                    </span>
                    <LtrNumber className="text-[11px] font-bold text-[var(--founding-gold)]/85">
                      4 Modules
                    </LtrNumber>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { ar: "Cloud POS", en: "Cloud POS" },
                      { ar: "Staff Operations", en: "Staff Operations" },
                      { ar: "شاشة المطبخ KDS", en: "Kitchen KDS" },
                      { ar: "المخزون والريسبي", en: "Inventory & Cost" },
                    ].map((mod) => (
                      <a
                        key={mod.en}
                        href="#coming-soon"
                        className="px-2.5 py-1.5 rounded-lg bg-[var(--founding-gold-deep)]/10 hover:bg-[var(--founding-gold-deep)]/22 border border-[var(--founding-gold)]/25 text-[11px] font-semibold text-[var(--founding-gold)]/95 text-center transition-colors"
                      >
                        <span
                          dir={mod.ar === mod.en ? "ltr" : undefined}
                          className={
                            mod.ar === mod.en
                              ? "font-latin inline-block [unicode-bidi:isolate]"
                              : undefined
                          }
                        >
                          {isRtl ? mod.ar : mod.en}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 2: CINEMATIC SCROLL-EFFECT STACKING DECK
          (Official web-assets visuals + 1-click live interactive studio)
          ========================================================= */}
      <section
        id="live-suite"
        className="relative py-20 sm:py-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="wide">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] mb-4">
                <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                  01
                </LtrNumber>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <Sparkles
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "استعراض بالسكرول" : "SCROLL SHOWCASE DECK"}
                </span>
              </div>

              <h2
                className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.55rem)] heading-metallic mb-2.5 ${
                  isRtl
                    ? "leading-[1.26] tracking-normal"
                    : "leading-[1.12] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    تصفّح قدرات متحكم{" "}
                    <span className="text-accent-sky">أداة بأداة</span>
                  </>
                ) : (
                  <>
                    Scroll through every tool{" "}
                    <span className="text-accent-sky">card by card</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7]">
                {isRtl
                  ? "انزل بالسكرول لتشاهد الكروت تتكدّس فوق بعضها بنعومة — وبدّل أي كارت للتجربة التفاعلية بضغطة واحدة."
                  : "Scroll to glide through the stacked product cards — and toggle any card into its live interactive studio in one click."}
              </p>
            </div>

            {/* Machined Glass Filter Pill Bar */}
            <div
              className="rounded-full p-[1px] max-w-full overflow-hidden self-start lg:self-auto"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 100%)",
              }}
            >
              <div
                role="tablist"
                aria-label={isRtl ? "تصفية الأدوات" : "Filter tools"}
                className="flex items-center gap-1 p-1.5 rounded-full bg-[#060B18]/92 backdrop-blur-xl overflow-x-auto hide-scrollbar"
              >
                {SUITE_FILTERS.map((item) => {
                  const active = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(item.id)}
                      className={`relative inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                        active
                          ? "text-white"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="features-suite-tab"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#38BDF8]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(16,107,163,0.48) 0%, rgba(24,138,194,0.28) 100%)",
                          }}
                        />
                      )}
                      <span className="relative z-10">
                        {isRtl ? item.ar : item.en}
                      </span>
                      <LtrNumber
                        className={`relative z-10 text-[10.5px] px-1.5 py-0.5 rounded-full ${
                          active
                            ? "bg-white/[0.15] text-white"
                            : "bg-white/[0.05] text-[var(--text-subtle)]"
                        }`}
                      >
                        {filterCounts[item.id]}
                      </LtrNumber>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Scroll-Stacking Cards Deck */}
          <div className="space-y-6 lg:space-y-10 pb-8">
            {filteredChapters.map((chapter, index) => (
              <ScrollStackFeatureCard
                key={chapter.id}
                chapter={chapter}
                index={index}
                total={filteredChapters.length}
                isRtl={isRtl}
                prefersReducedMotion={prefersReducedMotion}
                onTrialClick={handleWhatsApp}
              />
            ))}
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider variant="gold" />
      </section>

      {/* =========================================================
          CHAPTER 3: COMING SOON — MOT7KM OS (SCROLL PARALLAX)
          (Cloud POS · Staff Operations · Kitchen KDS · Inventory)
          ========================================================= */}
      <section
        ref={comingSoonRef}
        id="coming-soon"
        className="relative py-20 sm:py-24 overflow-x-clip scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[1100px] h-[560px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 58% 52% at 50% 45%, rgba(212, 175, 55, 0.12) 0%, rgba(24, 138, 194, 0.10) 48%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="wide">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--founding-gold-deep)]/14 border border-[var(--founding-gold)]/38 mb-4">
              <Clock
                size={13}
                className="text-[var(--founding-gold)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-bold text-[var(--founding-gold)]">
                {isRtl
                  ? "قريباً • الجيل القادم من متحكم"
                  : "COMING SOON • NEXT GENERATION"}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.6rem)] heading-metallic mb-3.5 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  من المنيو الديجيتال إلى{" "}
                  <span className="text-gradient-gold">
                    تشغيل مطعمك بالكامل
                  </span>
                </>
              ) : (
                <>
                  From smart QR menu to{" "}
                  <span className="text-gradient-gold">
                    complete restaurant OS
                  </span>
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[58ch] mx-auto">
              {isRtl
                ? "كل وحدة قادمة هتشتغل متصلة لحظياً بنفس منيو مكانك وفروعك — بدون إعادة إدخال أصناف أو نقل بيانات."
                : "Every upcoming module plugs directly into your live menu and branches — zero duplicate setup or migration headaches."}
            </p>
          </motion.div>

          {/* Row 1 (Scroll Parallax): Cloud POS + Staff Operations */}
          <motion.div
            style={{ y: topRowY }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 mb-5 xl:mb-6 will-change-transform"
          >
            {/* TEASER 1 (7 cols): Cloud POS Terminal */}
            <SpotlightCard
              variant="gold"
              radiusClass="rounded-[26px]"
              innerRadiusClass="rounded-[24.5px]"
              className="lg:col-span-7 flex"
              innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-6"
              topGlowGradient="radial-gradient(ellipse 75% 45% at 50% -10%, rgba(212, 175, 55, 0.16) 0%, transparent 74%)"
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--founding-gold-deep)]/20 border border-[var(--founding-gold)]/45 text-[11px] font-bold text-[var(--founding-gold)]">
                    <MonitorSmartphone size={12.5} aria-hidden="true" />
                    <span
                      dir="ltr"
                      className="font-latin uppercase inline-block [unicode-bidi:isolate]"
                    >
                      COMING SOON
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--growth-teal)]/14 border border-[var(--teal-soft)]/35 text-[10.5px] font-bold text-[var(--teal-soft)]">
                    <WifiOff size={11} aria-hidden="true" />
                    <span
                      dir="ltr"
                      className="inline-block [unicode-bidi:isolate]"
                    >
                      Offline-First
                    </span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-[10.5px] font-semibold text-[var(--text-secondary)]">
                    {isRtl ? "أولوية Founding 30" : "Founding 30 Priority"}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2">
                  {isRtl ? (
                    <>
                      نظام كاشير سحابي (
                      <span
                        dir="ltr"
                        className="font-latin inline-block [unicode-bidi:isolate]"
                      >
                        Cloud POS
                      </span>
                      )
                    </>
                  ) : (
                    "Cloud POS Terminal"
                  )}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-[1.7] max-w-[56ch]">
                  {isRtl
                    ? "شاشة بيع سريعة مصممة للضغط اليومي وتعمل حتى مع انقطاع الإنترنت، مربوطة لحظياً بطلبات طاولات الـ QR والفواتير وإغلاق الورديات."
                    : "Fast point-of-sale engineered for peak rushes with offline-first continuity, synced directly with QR table orders, receipts, and shifts."}
                </p>
              </div>

              {/* Coded Bilingual Obsidian POS Mini-Terminal */}
              <div className="relative z-10 rounded-2xl bg-[#040813]/85 border border-white/[0.10] p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--brand-ocean)]/28 border border-[#38BDF8]/40 text-[11px] font-bold text-[#7DD3FC]">
                      {isRtl ? "طاولة 04" : "Table 04"}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {isRtl ? "الفرع الرئيسي" : "Main Branch"}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--teal-soft)]">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--teal-soft)]"
                    />
                    {isRtl ? "جاهز بدون إنترنت" : "Offline Ready"}
                  </span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3 py-1.5 px-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-white font-medium">
                      {isRtl
                        ? "1× آيس سبانيش لاتيه (L)"
                        : "1x Iced Spanish Latte (L)"}
                    </span>
                    <LtrNumber className="font-bold text-[var(--sky-soft)]">
                      115
                    </LtrNumber>
                  </div>
                  <div className="flex items-center justify-between gap-3 py-1.5 px-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-white font-medium">
                      {isRtl
                        ? "1× سماش برجر أنجوس دبل"
                        : "1x Angus Double Smash"}
                    </span>
                    <LtrNumber className="font-bold text-[var(--sky-soft)]">
                      245
                    </LtrNumber>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {isRtl ? "الإجمالي المستحق" : "Total Due"}
                    </div>
                    <div className="font-display font-extrabold text-lg text-[#F3D98B]">
                      <LtrNumber variant="display">360</LtrNumber>{" "}
                      <span className="text-xs font-semibold">
                        {isRtl ? "ج.م" : "EGP"}
                      </span>
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-xl bg-[var(--founding-gold-deep)]/22 border border-[var(--founding-gold)]/40 text-xs font-display font-bold text-[#F3D98B]">
                    {isRtl ? "إصدار الفاتورة • قريباً" : "Checkout • Preview"}
                  </span>
                </div>
              </div>
            </SpotlightCard>

            {/* TEASER 2 (5 cols): Staff Operations */}
            <SpotlightCard
              variant="gold"
              radiusClass="rounded-[26px]"
              innerRadiusClass="rounded-[24.5px]"
              className="lg:col-span-5 flex"
              innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-6"
              topGlowGradient="radial-gradient(ellipse 75% 45% at 50% -10%, rgba(212, 175, 55, 0.14) 0%, transparent 74%)"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-11 h-11 rounded-2xl bg-[var(--founding-gold-deep)]/18 border border-[var(--founding-gold)]/40 text-[var(--founding-gold)] flex items-center justify-center shrink-0">
                    <Users size={20} aria-hidden="true" />
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--founding-gold-deep)]/20 border border-[var(--founding-gold)]/45 text-[10.5px] font-bold text-[var(--founding-gold)]">
                    <span
                      dir="ltr"
                      className="font-latin uppercase inline-block [unicode-bidi:isolate]"
                    >
                      COMING SOON
                    </span>
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-xl text-white mb-2">
                  {isRtl ? (
                    <>
                      إدارة الفريق والعمليات (
                      <span
                        dir="ltr"
                        className="font-latin inline-block [unicode-bidi:isolate]"
                      >
                        Staff Operations
                      </span>
                      )
                    </>
                  ) : (
                    "Staff Operations"
                  )}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-[1.7]">
                  {isRtl
                    ? "تنظيم الورديات والحضور، صلاحيات دقيقة للكاشير والويتر لكل فرع، وسجل إغلاق شيفت واضح من تطبيق المالك."
                    : "Shift scheduling, attendance logs, granular cashier and waiter roles per branch, and clear shift accountability from mobile."}
                </p>
              </div>

              {/* Coded Bilingual Staff Shift Roster Mini-UI */}
              <div className="relative z-10 rounded-2xl bg-[#040813]/85 border border-white/[0.10] p-4 space-y-2.5">
                {[
                  {
                    nameAr: "أحمد • كاشير",
                    nameEn: "Ahmed • Cashier",
                    shiftAr: "شيفت صباحي • نشط",
                    shiftEn: "Morning shift • Active",
                    active: true,
                  },
                  {
                    nameAr: "سارة • مشرف صالة",
                    nameEn: "Sara • Floor Lead",
                    shiftAr: "طاولات 1–8 • نشط",
                    shiftEn: "Tables 1–8 • Active",
                    active: true,
                  },
                  {
                    nameAr: "كريم • باريستا",
                    nameEn: "Karim • Barista",
                    shiftAr: "4:00 م – 12:00 ص",
                    shiftEn: "4:00 PM – 12:00 AM",
                    active: false,
                  },
                ].map((member) => (
                  <div
                    key={member.nameEn}
                    className="flex items-center justify-between gap-2 py-2 px-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          member.active
                            ? "bg-[var(--color-success)]"
                            : "bg-[var(--founding-gold)]/70"
                        }`}
                      />
                      <span className="text-xs font-semibold text-white truncate">
                        {isRtl ? member.nameAr : member.nameEn}
                      </span>
                    </div>
                    <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                      {isRtl ? member.shiftAr : member.shiftEn}
                    </span>
                  </div>
                ))}

                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/[0.08]">
                  {(isRtl
                    ? ["صلاحيات الكاشير", "سجل الحضور", "إغلاق الوردية"]
                    : ["Role permissions", "Attendance", "Shift closeout"]
                  ).map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10.5px] font-medium text-[var(--text-secondary)]"
                    >
                      <ShieldCheck
                        size={10.5}
                        className="text-[var(--founding-gold)]"
                        aria-hidden="true"
                      />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Row 2 (Scroll Parallax): Kitchen KDS + Inventory */}
          <motion.div
            style={{ y: bottomRowY }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 mb-6 will-change-transform"
          >
            {/* TEASER 3 (6 cols): Smart Kitchen Display (KDS) */}
            <SpotlightCard
              variant="default"
              radiusClass="rounded-[24px]"
              innerRadiusClass="rounded-[22.5px]"
              className="lg:col-span-6 flex"
              innerClassName="p-6 flex flex-col justify-between gap-5"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.10] text-[var(--sky-soft)] flex items-center justify-center">
                    <ChefHat size={19} aria-hidden="true" />
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-[10.5px] font-bold text-[var(--text-muted)]">
                    {isRtl ? "قريباً" : "Coming Soon"}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">
                  {isRtl ? (
                    <>
                      شاشة المطبخ الذكية (
                      <span
                        dir="ltr"
                        className="font-latin inline-block [unicode-bidi:isolate]"
                      >
                        KDS
                      </span>
                      )
                    </>
                  ) : (
                    "Smart Kitchen Display (KDS)"
                  )}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-[1.68]">
                  {isRtl
                    ? "توجيه الطلبات تلقائياً للبار والمطبخ الساخن والحلويات مع مؤقت تحضير لتقليل الأخطاء وزحمة الأوراق."
                    : "Route orders automatically to bar, hot kitchen, and pastry stations with clear prep timers."}
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#040813]/82 border border-[#38BDF8]/25 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-white">
                      {isRtl ? "مطبخ ساخن • طاولة 04" : "Hot Kitchen • T04"}
                    </span>
                    <LtrNumber className="text-[var(--sky-soft)] font-bold">
                      02:15
                    </LtrNumber>
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {isRtl
                      ? "1× سماش برجر • بدون بصل"
                      : "1x Smash Burger • No onion"}
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#38BDF8]/14 border border-[#38BDF8]/30 text-[10px] font-bold text-[#7DD3FC]">
                    {isRtl ? "قيد التحضير" : "Preparing"}
                  </span>
                </div>

                <div className="rounded-xl bg-[#040813]/82 border border-[var(--teal-soft)]/30 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-white">
                      {isRtl ? "بار القهوة • طلب #18" : "Coffee Bar • #18"}
                    </span>
                    <LtrNumber className="text-[var(--teal-soft)] font-bold">
                      00:45
                    </LtrNumber>
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {isRtl ? "2× آيس سبانيش لاتيه" : "2x Iced Spanish Latte"}
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[var(--growth-teal)]/16 border border-[var(--teal-soft)]/35 text-[10px] font-bold text-[var(--teal-soft)]">
                    {isRtl ? "جاهز للتقديم" : "Ready"}
                  </span>
                </div>
              </div>
            </SpotlightCard>

            {/* TEASER 4 (6 cols): Inventory & Recipe Costing */}
            <SpotlightCard
              variant="default"
              radiusClass="rounded-[24px]"
              innerRadiusClass="rounded-[22.5px]"
              className="lg:col-span-6 flex"
              innerClassName="p-6 flex flex-col justify-between gap-5"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.10] text-[var(--teal-soft)] flex items-center justify-center">
                    <BarChart3 size={19} aria-hidden="true" />
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-[10.5px] font-bold text-[var(--text-muted)]">
                    {isRtl ? "قريباً" : "Coming Soon"}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">
                  {isRtl
                    ? "المخزون وتكلفة الريسبي"
                    : "Inventory & Recipe Costing"}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-[1.68]">
                  {isRtl
                    ? "خصم تلقائي للخامات حسب الريسبي، تنبيهات النواقص، وتقارير ورديات لكل فرع من تطبيق المالك."
                    : "Automatic recipe-based deductions, low-stock alerts, and branch summaries on mobile."}
                </p>
              </div>

              <div className="relative z-10 rounded-xl bg-[#040813]/82 border border-white/[0.09] p-4 space-y-3">
                {[
                  {
                    ar: "بن مختص (إسبريسو)",
                    en: "Specialty Espresso Beans",
                    pct: 78,
                    low: false,
                  },
                  {
                    ar: "حليب شوفان",
                    en: "Oat Milk",
                    pct: 18,
                    low: true,
                  },
                  {
                    ar: "خبز بريوش طازج",
                    en: "Fresh Brioche Buns",
                    pct: 64,
                    low: false,
                  },
                ].map((stock) => (
                  <div key={stock.en} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--text-primary)]/90 font-medium inline-flex items-center gap-1.5">
                        <span>{isRtl ? stock.ar : stock.en}</span>
                        {stock.low && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[var(--rose-pain)]/16 border border-[var(--rose-pain)]/35 text-[10px] font-bold text-[#FDA4AF]">
                            <AlertTriangle size={10} aria-hidden="true" />
                            {isRtl ? "منخفض" : "Low"}
                          </span>
                        )}
                      </span>
                      <LtrNumber
                        className={`font-bold ${
                          stock.low
                            ? "text-[#FDA4AF]"
                            : "text-[var(--teal-soft)]"
                        }`}
                      >
                        {stock.pct}%
                      </LtrNumber>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          stock.low
                            ? "bg-[var(--rose-pain)]"
                            : "bg-gradient-to-r from-[var(--brand-ocean)] to-[var(--teal-soft)]"
                        }`}
                        style={{ width: `${stock.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Early Access Priority Strip with official web-assets teaser thumbnail */}
          <div className="glass-bezel rounded-2xl w-full">
            <div className="glass-obsidian rounded-[15px] px-5 py-4 sm:px-6 sm:py-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="hidden md:block w-36 rounded-xl overflow-hidden border border-[var(--founding-gold)]/30 bg-[#040813] shrink-0">
                  <Image
                    src="/blog/00b-teaser-sneak-peek.webp"
                    alt={
                      isRtl
                        ? "لمحة عن التحديثات القادمة من متحكم"
                        : "Sneak peek of upcoming Mot7km releases"
                    }
                    width={1200}
                    height={630}
                    sizes="144px"
                    className="w-full h-auto block"
                  />
                </div>

                <div className="text-center md:text-start">
                  <div className="font-display font-bold text-sm sm:text-base text-white mb-0.5">
                    {isRtl
                      ? "عايز أولوية الوصول المبكر لـ Cloud POS وStaff Operations؟"
                      : "Want priority early access to Cloud POS & Staff Operations?"}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {isRtl
                      ? "مشتركو باقة Pro Brand وعرض Founding 30 لهم الأولوية الكاملة فور إطلاق كل وحدة."
                      : "Active Pro Brand and Founding 30 venues receive first access as each module launches."}
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(earlyAccessMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsApp(earlyAccessMsg)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl btn-whatsapp-solid font-display font-bold text-xs sm:text-sm whitespace-nowrap shrink-0"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>
                  {isRtl
                    ? "سجّل أولوية الوصول المبكر"
                    : "Join Early Access List"}
                </span>
              </a>
            </div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 4: SCROLL-LIFTED PLAN CAPABILITY MATRIX
          ========================================================= */}
      <section
        id="capability-matrix"
        className="relative py-20 sm:py-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="default">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
              <CheckCircle2
                size={13}
                className="text-[var(--teal-soft)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "مقارنة القدرات" : "CAPABILITY MATRIX"}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.5rem)] heading-metallic mb-3.5 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  اعرف كل ميزة متاحة في{" "}
                  <span className="text-accent-sky">أي باقة</span>
                </>
              ) : (
                <>
                  See what is included in{" "}
                  <span className="text-accent-sky">every plan</span>
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
              {isRtl
                ? "مقارنة واضحة بدون رسوم مخفية أو عمولة على طلبات واتساب."
                : "Transparent feature breakdown with zero hidden fees or order commissions."}
            </p>
          </motion.div>

          <motion.div
            ref={matrixRef}
            style={{ y: matrixY, opacity: matrixOpacity }}
            className="will-change-transform"
          >
            <SpotlightCard
              variant="sky"
              radiusClass="rounded-[26px]"
              innerRadiusClass="rounded-[24.5px]"
            >
              <div className="relative z-10 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-start">
                  <thead>
                    <tr className="border-b border-white/[0.09] bg-white/[0.02]">
                      <th className="py-5 px-5 sm:px-6 text-start font-display font-bold text-sm text-white w-[37%]">
                        {isRtl ? "الميزة / الأداة" : "Feature / Tool"}
                      </th>
                      <th className="py-5 px-4 text-center w-[21%]">
                        <div className="font-latin text-xs font-extrabold tracking-[0.1em] text-[var(--text-muted)] uppercase">
                          FREE
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1">
                          <LtrNumber
                            variant="display"
                            className="font-bold text-white"
                          >
                            0
                          </LtrNumber>{" "}
                          {isRtl ? "ج.م" : "EGP"}
                        </div>
                      </th>
                      <th className="py-5 px-4 text-center w-[21%]">
                        <div className="font-latin text-xs font-extrabold tracking-[0.1em] text-[#38BDF8] uppercase">
                          STARTER
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1">
                          <LtrNumber
                            variant="display"
                            className="font-bold text-[#38BDF8]"
                          >
                            590
                          </LtrNumber>{" "}
                          {isRtl ? "ج.م/شهر" : "EGP/mo"}
                        </div>
                      </th>
                      <th className="py-5 px-4 text-center w-[21%] bg-[var(--founding-gold-deep)]/[0.08] border-s border-[var(--founding-gold)]/20">
                        <div className="inline-flex items-center gap-1 font-latin text-xs font-extrabold tracking-[0.1em] text-[#F3D98B] uppercase">
                          <Crown size={12} aria-hidden="true" />
                          <span>PRO BRAND</span>
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1">
                          <LtrNumber
                            variant="display"
                            className="font-bold text-[#F3D98B]"
                          >
                            950
                          </LtrNumber>{" "}
                          {isRtl ? "ج.م/شهر" : "EGP/mo"}
                        </div>
                        <div className="text-[10.5px] font-bold text-[#F3D98B]/90 mt-0.5">
                          {isRtl ? (
                            <>
                              <LtrNumber variant="display">665</LtrNumber> مع{" "}
                              <span
                                dir="ltr"
                                className="inline-block [unicode-bidi:isolate]"
                              >
                                Founding 30
                              </span>
                            </>
                          ) : (
                            "665 w/ Founding 30"
                          )}
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {CAPABILITY_ROWS.map((row) => (
                      <tr
                        key={row.labelEn}
                        className="border-b border-white/[0.06] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-medium text-[var(--text-primary)]/92">
                          {isRtl ? row.labelAr : row.labelEn}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <MatrixCellValue
                            value={row.free}
                            isRtl={isRtl}
                            accent="muted"
                          />
                        </td>
                        <td className="py-4 px-4 text-center">
                          <MatrixCellValue
                            value={row.starter}
                            isRtl={isRtl}
                            accent="sky"
                          />
                        </td>
                        <td className="py-4 px-4 text-center bg-[var(--founding-gold-deep)]/[0.045] border-s border-[var(--founding-gold)]/12">
                          <MatrixCellValue
                            value={row.pro}
                            isRtl={isRtl}
                            accent="gold"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="relative z-10 px-5 sm:px-6 py-4 border-t border-white/[0.08] bg-white/[0.015] flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-[var(--text-muted)] text-center sm:text-start">
                  {isRtl
                    ? "ابدأ بـ 14 يوم تجربة مجانية لباقة Pro Brand بدون بطاقة ائتمانية."
                    : "Start with a 14-day card-free Pro Brand trial."}
                </p>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-xl btn-vip-gold font-display font-bold text-xs whitespace-nowrap"
                >
                  <span>
                    {isRtl
                      ? "مقارنة الأسعار الكاملة وعرض Founding 30"
                      : "Full Pricing & Founding 30"}
                  </span>
                  <ArrowRight
                    size={13.5}
                    aria-hidden="true"
                    className="rtl:rotate-180 shrink-0"
                  />
                </Link>
              </div>
            </SpotlightCard>
          </motion.div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <FinalCTA />
      <Footer />
    </main>
  );
}
