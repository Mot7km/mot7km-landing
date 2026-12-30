"use client";

import { useRef, useState, useMemo, useCallback, type MouseEvent } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Camera,
  Palette,
  QrCode,
  Smartphone,
  ArrowRight,
  Check,
  Sparkles,
  RotateCcw,
  MessageCircle,
  FileText,
} from "lucide-react";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { generateQrMatrix, qrMatrixToPath } from "@/lib/qr";
import { useViewport } from "@/lib/responsive/useViewport";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ONBOARD_MESSAGE_AR =
  "أهلاً متحكم، هبعتلكم صورة منيو مطعمي لتجهيزه مجاناً في 3 دقايق";
const ONBOARD_MESSAGE_EN =
  "Hello Mot7km, I want to send photos of my paper menu for free AI setup";

const STEPS = [
  {
    num: "01",
    icon: Camera,
    route: "ai-importer",
    tagAr: "3 دقايق بالـ AI",
    tagEn: "~3 MIN WITH AI",
    titleAr: "صوّر المنيو الورقي أو ابعتهولنا",
    titleEn: "Snap your paper menu or send it over",
    descAr:
      "ارفع صور المنيو الحالي أو ابعتها على واتساب، والذكاء الاصطناعي يستخرج الأقسام والأصناف والأسعار عربي وإنجليزي بدقة.",
    descEn:
      "Upload photos of your current menu or send them on WhatsApp — AI extracts categories, items, and prices in Arabic & English.",
    statusAr: "استخراج الأصناف والأسعار تلقائياً",
    statusEn: "Auto-extracting dishes & prices",
  },
  {
    num: "02",
    icon: Palette,
    route: "brand-studio",
    tagAr: "ألوان اللوجو + Undo 24h",
    tagEn: "BRAND STUDIO + UNDO",
    titleAr: "راجع واضبط الهوية والأسعار",
    titleEn: "Match your brand & fine-tune prices",
    descAr:
      "اختر القالب المناسب لنشاطك واضبط ألوان اللوجو بضغطة، وعدّل الأسعار فردياً أو جماعياً مع إمكانية التراجع خلال 24 ساعة.",
    descEn:
      "Pick your industry template, auto-match your logo palette, and adjust prices individually or in bulk with a 24h safety undo.",
    statusAr: "تطبيق ألوان الهوية ومراجعة المنيو",
    statusEn: "Applying brand colors & review",
  },
  {
    num: "03",
    icon: QrCode,
    route: "qr-standee",
    tagAr: "0% عمولة واتساب",
    tagEn: "0% WHATSAPP FEES",
    titleAr: "اطبع الـ QR واستقبل الطلبات فوراً",
    titleEn: "Print table QR & take 0% fee orders",
    descAr:
      "حمّل ملف QR Standee PDF عالي الدقة للطاولات وابدأ استقبال طلبات العملاء مباشرةً على واتساب مطعمك بدون أي عمولة.",
    descEn:
      "Download print-ready QR Standee PDFs for your tables and start taking structured WhatsApp orders with zero commission.",
    statusAr: "جاهز للطباعة واستقبال الطلبات",
    statusEn: "Live & taking direct orders",
  },
] as const;

const EXTRACTED_ITEMS = [
  {
    nameAr: "آيس سبانيش لاتيه",
    nameEn: "Iced Spanish Latte",
    catAr: "قهوة باردة",
    catEn: "Iced Coffee",
    price: 115,
  },
  {
    nameAr: "سماش برجر أنجوس",
    nameEn: "Angus Smash Burger",
    catAr: "برجر",
    catEn: "Burgers",
    price: 245,
  },
  {
    nameAr: "كرواسون زبدة فرنسية",
    nameEn: "Butter Croissant",
    catAr: "مخبوزات",
    catEn: "Bakery",
    price: 95,
  },
] as const;

const BRAND_PRESETS = [
  {
    id: "ocean",
    labelAr: "أزرق سماوي",
    labelEn: "Ocean Sky",
    hex: "#188AC2",
    soft: "#7DD3FC",
    rgb: "24, 138, 194",
  },
  {
    id: "amber",
    labelAr: "كهرماني دافئ",
    labelEn: "Warm Amber",
    hex: "#D97706",
    soft: "#FCD34D",
    rgb: "217, 119, 6",
  },
  {
    id: "teal",
    labelAr: "زمردي عصري",
    labelEn: "Fresh Teal",
    hex: "#14B8A6",
    soft: "#5EEAD4",
    rgb: "20, 184, 166",
  },
] as const;

function StandeeQrSvg({ label }: { label: string }) {
  const { total, pathData } = useMemo(() => {
    const matrix = generateQrMatrix(BRAND.menuDomain);
    const quiet = 2;
    return {
      total: matrix.length + quiet * 2,
      pathData: qrMatrixToPath(matrix, quiet),
    };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={label}
      className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white p-1.5 shadow-[0_12px_30px_rgba(2,6,23,0.6)] shrink-0"
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      <path d={pathData} fill="#050914" />
    </svg>
  );
}

export default function HowItWorks() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();
  const { canHover } = useViewport();
  const allowTilt = canHover && !prefersReducedMotion;

  const sectionRef = useRef<HTMLElement>(null);
  const stepsListRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [brandPreset, setBrandPreset] = useState<0 | 1 | 2>(0);
  const [bulkApplied, setBulkApplied] = useState(false);

  // Scroll-linked spine fill & console depth parallax
  const { scrollYProgress: stepsScroll } = useScroll({
    target: stepsListRef,
    offset: ["start 72%", "end 58%"],
  });

  const smoothSpine = useSpring(stepsScroll, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
  });

  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothSection = useSpring(sectionScroll, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  const consoleY = useTransform(
    smoothSection,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -12]
  );
  const consoleRotateY = useTransform(
    smoothSection,
    [0, 0.5, 1],
    allowTilt ? (isRtl ? [3.5, 0, -2.5] : [-3.5, 0, 2.5]) : [0, 0, 0]
  );

  useMotionValueEvent(stepsScroll, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const idx = Math.floor(clamped * STEPS.length);
    setActiveStep((prev) => (prev === idx ? prev : idx));
  });

  const onboardMessage = isRtl ? ONBOARD_MESSAGE_AR : ONBOARD_MESSAGE_EN;
  const onboardHref = buildWhatsAppUrl(onboardMessage);

  const handleOnboardClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(onboardMessage, refCode);
      }
    },
    [onboardMessage]
  );

  const currentStep = STEPS[activeStep] ?? STEPS[0];
  const ActiveIcon = currentStep.icon;
  const activePreset = BRAND_PRESETS[brandPreset];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      {/* Subtle Directional Ocean/Teal Studio Glow behind Interactive Console */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 end-[-4%] -translate-y-1/2 w-[560px] h-[520px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 50% 50%, rgba(24, 138, 194, 0.18) 0%, rgba(20, 184, 166, 0.08) 46%, transparent 74%)",
        }}
      />

      <ResponsiveContainer size="default" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center">
          {/* =========================================================
              START COLUMN (6 cols): Scroll-Lit SpotlightCard Timeline
              ========================================================= */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="mb-9 sm:mb-10"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
                <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                  04
                </LtrNumber>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <Smartphone
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "3 خطوات فقط" : "3 SIMPLE STEPS"}
                </span>
              </div>

              <h2
                className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.55rem)] heading-metallic mb-3.5 ${
                  isRtl
                    ? "leading-[1.28] tracking-normal"
                    : "leading-[1.14] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    منيو مطعمك جاهز في{" "}
                    <span className="text-accent-sky">3 خطوات بسيطة</span>
                  </>
                ) : (
                  <>
                    Launch your menu in{" "}
                    <span className="text-accent-sky">3 simple steps</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[50ch]">
                {isRtl
                  ? "بدون خبرة تقنية أو انتظار مصممين — أو ابعتلنا صور المنيو وهنجهزهولك بالكامل مجاناً."
                  : "Zero technical setup or designer delays — or simply send your menu photos and we onboard you free."}
              </p>
            </motion.div>

            {/* Scroll-Filled Vertical Luminous Spine + 3 SpotlightCard Steps */}
            <div ref={stepsListRef} className="relative ps-0 sm:ps-9 space-y-4">
              {/* Vertical Rail Track (sm+) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-7 bottom-7 start-[11px] w-[2px] rounded-full bg-white/[0.08] overflow-hidden"
              >
                <motion.div
                  style={{ scaleY: smoothSpine, transformOrigin: "50% 0%" }}
                  className="w-full h-full rounded-full bg-gradient-to-b from-[var(--brand-ocean)] via-[var(--mot7km-glow)] to-[var(--teal-soft)]"
                />
              </div>

              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeStep;
                const isPassed = index < activeStep;
                return (
                  <div key={step.num} className="relative">
                    {/* Glowing Timeline Node Dot (sm+) */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:flex items-center justify-center absolute top-7 -start-9 w-6 h-6 rounded-full border transition-all duration-300 z-10 ${
                        isActive
                          ? "bg-[var(--brand-ocean)] border-[var(--mot7km-glow)] text-white shadow-[0_0_16px_rgba(56,189,248,0.65)] scale-110"
                          : isPassed
                          ? "bg-[var(--growth-teal)]/25 border-[var(--teal-soft)]/60 text-[var(--teal-soft)]"
                          : "bg-[#070D1D] border-white/[0.15] text-[var(--text-subtle)]"
                      }`}
                    >
                      {isActive && !prefersReducedMotion && (
                        <span className="animate-ping absolute inset-0 rounded-full bg-[var(--mot7km-glow)]/55" />
                      )}
                      {isPassed ? (
                        <Check size={12} className="relative z-10" />
                      ) : (
                        <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-current" />
                      )}
                    </span>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.06,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <SpotlightCard
                        variant={isActive ? "sky" : "default"}
                        radiusClass="rounded-[22px]"
                        innerRadiusClass="rounded-[20.5px]"
                        className={`transition-opacity duration-300 ${
                          isActive
                            ? "opacity-100"
                            : "opacity-75 hover:opacity-100"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveStep(index)}
                          aria-current={isActive ? "step" : undefined}
                          className="relative z-10 w-full text-start p-5 sm:p-6 flex items-start gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--mot7km-glow)]"
                        >
                          {isActive && (
                            <motion.span
                              layoutId="how-active-bar"
                              aria-hidden="true"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="pointer-events-none absolute inset-y-4 start-0 w-[2.5px] rounded-full bg-gradient-to-b from-[#38BDF8] to-[#14B8A6] shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                            />
                          )}

                          <span
                            className={`flex items-center justify-center w-11 h-11 rounded-2xl border shrink-0 transition-all duration-300 ${
                              isActive
                                ? "bg-[var(--brand-ocean)]/28 border-[var(--mot7km-glow)]/45 text-[var(--sky-soft)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                                : "bg-white/[0.04] border-white/[0.10] text-[var(--text-muted)]"
                            }`}
                          >
                            <Icon size={19} aria-hidden="true" />
                          </span>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <LtrNumber
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                                  isActive
                                    ? "bg-[var(--mot7km-glow)]/14 border-[var(--mot7km-glow)]/35 text-[var(--sky-soft)]"
                                    : "bg-white/[0.04] border-white/[0.09] text-[var(--text-muted)]"
                                }`}
                              >
                                {step.num}
                              </LtrNumber>
                              <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                                {isRtl ? step.tagAr : step.tagEn}
                              </span>
                            </div>

                            <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug mb-1.5">
                              {isRtl ? step.titleAr : step.titleEn}
                            </h3>

                            <p className="text-sm text-[var(--text-secondary)] leading-[1.68]">
                              {isRtl ? step.descAr : step.descEn}
                            </p>
                          </div>
                        </button>
                      </SpotlightCard>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* Direct Done-For-You CTA */}
            <div className="mt-7 sm:ps-9">
              <a
                href={onboardHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOnboardClick}
                className="inline-flex items-center gap-2 text-sm font-display font-bold text-[var(--sky-soft)] hover:text-white transition-colors group"
              >
                <span>
                  {isRtl
                    ? "أو ابعتلنا صورة منيو مطعمك وهنجهزهولك مجاناً"
                    : "Or send your menu photo and we set it up free"}
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* =========================================================
              END COLUMN (6 cols): Living Interactive Obsidian Console
              ========================================================= */}
          <div
            className="lg:col-span-6 flex flex-col items-stretch"
            style={{ perspective: "1200px" }}
          >
            {/* Touch Quick-Switcher Pill Bar (Mobile / Tablet only) */}
            <div className="flex lg:hidden items-center justify-center gap-2 mb-4">
              {STEPS.map((step, idx) => {
                const selected = idx === activeStep;
                const Icon = step.icon;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      selected
                        ? "bg-[var(--brand-ocean)]/30 border-[var(--mot7km-glow)]/55 text-white shadow-[0_0_16px_rgba(56,189,248,0.22)]"
                        : "bg-white/[0.03] border-white/[0.10] text-[var(--text-muted)] hover:text-white"
                    }`}
                  >
                    <Icon size={13.5} aria-hidden="true" />
                    <LtrNumber>{step.num}</LtrNumber>
                  </button>
                );
              })}
            </div>

            <motion.div
              style={{
                y: consoleY,
                rotateY: consoleRotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full will-change-transform"
            >
              {/* Soft inner radial light right behind console */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 58% at 50% 45%, rgba(24, 138, 194, 0.24) 0%, rgba(20, 184, 166, 0.10) 48%, transparent 74%)",
                }}
              />

              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[26px]"
                innerRadiusClass="rounded-[24.5px]"
                topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(56,189,248,0.20) 0%, rgba(20,184,166,0.08) 50%, transparent 78%)"
                className="relative z-10"
              >
                {/* Console Chrome Header Bar */}
                <div className="relative z-10 flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.08] bg-white/[0.015]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      dir="ltr"
                      className="flex items-center gap-1.5 me-1 shrink-0"
                      aria-hidden="true"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
                    </div>
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--brand-ocean)]/25 border border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] shrink-0">
                      <ActiveIcon size={14} aria-hidden="true" />
                    </span>
                    <span className="font-display font-bold text-xs sm:text-sm text-white truncate">
                      {isRtl ? currentStep.titleAr : currentStep.titleEn}
                    </span>
                  </div>

                  <LtrNumber className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#040813]/80 border border-white/[0.08] text-[10.5px] text-[var(--text-muted)] shrink-0">
                    {currentStep.route}
                  </LtrNumber>

                  {/* Top Transition Pulse Flash on Step Switch */}
                  {!prefersReducedMotion && (
                    <motion.span
                      key={activeStep}
                      aria-hidden="true"
                      initial={{ opacity: 0.95, scaleX: 0.15 }}
                      animate={{ opacity: 0, scaleX: 1 }}
                      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                      className="pointer-events-none absolute -bottom-px inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent origin-center"
                    />
                  )}
                </div>

                {/* Live Interactive Stage Body */}
                <div className="relative z-10 min-h-[320px] sm:min-h-[340px] p-5 sm:p-6 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {activeStep === 0 && (
                      <motion.div
                        key="stage-ai"
                        initial={{ opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.985 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                      >
                        {/* Mini Scanned Paper Menu Preview */}
                        <div className="sm:col-span-5 relative rounded-2xl bg-[#040813]/85 border border-white/[0.10] p-4 overflow-hidden">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)] min-w-0">
                              <FileText
                                size={12.5}
                                className="text-[var(--sky-soft)] shrink-0"
                                aria-hidden="true"
                              />
                              <LtrNumber className="truncate">
                                menu_photo_01.jpg
                              </LtrNumber>
                            </span>
                          </div>

                          {/* Simulated Paper Menu Lines */}
                          <div className="space-y-2.5 py-2">
                            <div className="h-2.5 w-2/3 rounded bg-white/[0.16]" />
                            <div className="h-2 w-full rounded bg-white/[0.08]" />
                            <div className="h-2 w-5/6 rounded bg-white/[0.08]" />
                            <div className="h-px w-full bg-white/[0.06] my-2" />
                            <div className="h-2.5 w-1/2 rounded bg-white/[0.14]" />
                            <div className="h-2 w-11/12 rounded bg-white/[0.08]" />
                            <div className="h-2 w-4/5 rounded bg-white/[0.08]" />
                            <div className="h-px w-full bg-white/[0.06] my-2" />
                            <div className="h-2 w-3/4 rounded bg-white/[0.08]" />
                          </div>

                          {/* Animated AI Scan Beam */}
                          {!prefersReducedMotion && (
                            <motion.div
                              aria-hidden="true"
                              initial={{ top: "10%" }}
                              animate={{ top: ["10%", "86%", "10%"] }}
                              transition={{
                                duration: 3.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_14px_rgba(56,189,248,0.95)]"
                            >
                              <div
                                className="absolute inset-x-0 -top-4 h-8"
                                style={{
                                  background:
                                    "linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.18) 50%, transparent 100%)",
                                }}
                              />
                            </motion.div>
                          )}

                          <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex items-center justify-center">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--brand-ocean)]/25 border border-[var(--mot7km-glow)]/35 text-[10.5px] font-bold text-[var(--sky-soft)]">
                              <Sparkles size={11} aria-hidden="true" />
                              <span
                                dir="ltr"
                                className="inline-block [unicode-bidi:isolate]"
                              >
                                AI Vision · AR + EN
                              </span>
                            </span>
                          </div>
                        </div>

                        {/* Extracted Structured Dish Rows */}
                        <div className="sm:col-span-7 space-y-2.5">
                          {EXTRACTED_ITEMS.map((item, idx) => (
                            <motion.div
                              key={item.nameEn}
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: isRtl ? -10 : 10 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.32,
                                delay: idx * 0.06,
                                ease: EASE_OUT_EXPO,
                              }}
                              className="rounded-xl bg-white/[0.035] border border-white/[0.09] px-3.5 py-3 flex items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-6 h-6 rounded-full bg-[var(--growth-teal)]/18 border border-[var(--teal-soft)]/40 text-[var(--teal-soft)] flex items-center justify-center shrink-0">
                                  <Check size={12.5} aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <div className="font-display font-bold text-xs sm:text-sm text-white truncate">
                                    {isRtl ? item.nameAr : item.nameEn}
                                  </div>
                                  <div className="text-[11px] text-[var(--text-muted)]">
                                    {isRtl ? item.catAr : item.catEn}
                                  </div>
                                </div>
                              </div>

                              <div className="text-xs sm:text-sm font-bold text-[var(--sky-soft)] whitespace-nowrap shrink-0">
                                <LtrNumber variant="display">
                                  {item.price}
                                </LtrNumber>{" "}
                                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                  {isRtl ? "ج.م" : "EGP"}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 1 && (
                      <motion.div
                        key="stage-brand"
                        initial={{ opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.985 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="space-y-4"
                      >
                        {/* Live Brand Swatch Switcher */}
                        <div className="rounded-2xl bg-[#040813]/75 border border-white/[0.09] p-4">
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                            <span className="text-xs font-semibold text-[var(--text-secondary)]">
                              {isRtl
                                ? "جرّب ألوان هوية اللوجو"
                                : "Try logo color presets"}
                            </span>
                            <div className="flex items-center gap-2">
                              {BRAND_PRESETS.map((preset, idx) => {
                                const selected = brandPreset === idx;
                                return (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() =>
                                      setBrandPreset(idx as 0 | 1 | 2)
                                    }
                                    aria-label={
                                      isRtl ? preset.labelAr : preset.labelEn
                                    }
                                    aria-pressed={selected}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border transition-transform cursor-pointer ${
                                      selected
                                        ? "border-white scale-110"
                                        : "border-white/20 hover:scale-105"
                                    }`}
                                    style={{ backgroundColor: preset.hex }}
                                  >
                                    {selected && (
                                      <Check
                                        size={13}
                                        className="text-white"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Mini Menu Header Preview */}
                          <div
                            className="rounded-xl p-3.5 border flex items-center justify-between gap-3 transition-colors duration-300"
                            style={{
                              borderColor: `rgba(${activePreset.rgb}, 0.48)`,
                              background: `linear-gradient(135deg, rgba(${activePreset.rgb}, 0.22) 0%, rgba(7, 13, 29, 0.88) 100%)`,
                            }}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className="w-9 h-9 rounded-xl flex items-center justify-center font-latin font-extrabold text-sm text-white shrink-0 transition-colors duration-300"
                                style={{ backgroundColor: activePreset.hex }}
                              >
                                R
                              </span>
                              <div className="min-w-0">
                                <div className="font-display font-bold text-sm text-white truncate">
                                  {isRtl ? "روستري كافيه" : "Roastery Cafe"}
                                </div>
                                <div className="text-[11px] text-[var(--text-secondary)]">
                                  {isRtl
                                    ? activePreset.labelAr
                                    : activePreset.labelEn}
                                </div>
                              </div>
                            </div>

                            <span
                              className="px-2.5 py-1 rounded-full text-[10.5px] font-bold border shrink-0 transition-colors duration-300"
                              style={{
                                color: activePreset.soft,
                                borderColor: `rgba(${activePreset.rgb}, 0.45)`,
                                backgroundColor: `rgba(${activePreset.rgb}, 0.16)`,
                              }}
                            >
                              {isRtl ? "مفتوح الآن" : "Open Now"}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Bulk +10% & Undo 24h Control */}
                        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.09] p-4 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white">
                                {isRtl
                                  ? "تعديل الأسعار الجماعي"
                                  : "Bulk Price Editor"}
                              </span>
                              {bulkApplied && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--growth-teal)]/16 border border-[var(--teal-soft)]/40 text-[10.5px] font-bold text-[var(--teal-soft)]">
                                  <Check size={11} aria-hidden="true" />
                                  <LtrNumber>Undo 24h</LtrNumber>
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => setBulkApplied((prev) => !prev)}
                              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                bulkApplied
                                  ? "bg-[var(--growth-teal)]/16 hover:bg-[var(--growth-teal)]/24 border-[var(--teal-soft)]/45 text-[var(--teal-soft)]"
                                  : "bg-[var(--brand-ocean)]/30 hover:bg-[var(--brand-ocean)]/45 border-[var(--mot7km-glow)]/45 text-white"
                              }`}
                            >
                              {bulkApplied ? (
                                <>
                                  <RotateCcw size={13} aria-hidden="true" />
                                  <span>
                                    {isRtl ? "تراجع (Undo 24h)" : "Undo 24h"}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Sparkles size={13} aria-hidden="true" />
                                  <span>
                                    {isRtl
                                      ? "تطبيق +10% (تقريب 5)"
                                      : "Apply +10% (Round 5)"}
                                  </span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {[
                              {
                                nameAr: "آيس سبانيش لاتيه",
                                nameEn: "Iced Spanish Latte",
                                base: 115,
                                next: 125,
                              },
                              {
                                nameAr: "سماش برجر أنجوس",
                                nameEn: "Angus Smash Burger",
                                base: 245,
                                next: 270,
                              },
                            ].map((item) => (
                              <div
                                key={item.nameEn}
                                className="rounded-xl bg-[#040813]/70 border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between gap-2"
                              >
                                <span className="text-xs font-medium text-[var(--text-secondary)] truncate">
                                  {isRtl ? item.nameAr : item.nameEn}
                                </span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {bulkApplied && (
                                    <LtrNumber className="text-[11px] line-through text-[var(--text-subtle)]">
                                      {item.base}
                                    </LtrNumber>
                                  )}
                                  <span
                                    style={{
                                      color: bulkApplied
                                        ? activePreset.soft
                                        : "#FFFFFF",
                                    }}
                                  >
                                    <LtrNumber
                                      variant="display"
                                      className="text-sm font-extrabold"
                                    >
                                      {bulkApplied ? item.next : item.base}
                                    </LtrNumber>
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeStep === 2 && (
                      <motion.div
                        key="stage-qr"
                        initial={{ opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.985 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                      >
                        {/* Mini Table QR Standee */}
                        <div className="sm:col-span-5 rounded-2xl bg-[#040813]/85 border border-white/[0.12] p-4 flex flex-col items-center text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.10] text-[10.5px] font-bold text-[var(--sky-soft)] mb-3">
                            <LtrNumber>PDF 300 DPI</LtrNumber>
                          </span>
                          <StandeeQrSvg
                            label={
                              isRtl
                                ? "كود QR جاهز للطباعة لمعاينة منيو متحكم"
                                : "Print-ready QR standee preview for Mot7km menu"
                            }
                          />
                          <div className="mt-3 font-display font-bold text-xs text-white">
                            {isRtl ? "امسح للمنيو" : "Scan for Menu"}
                          </div>
                          <LtrNumber className="text-[10.5px] text-[var(--text-muted)] mt-0.5">
                            menu.mot7km.store
                          </LtrNumber>
                        </div>

                        {/* Live WhatsApp Direct Order Card */}
                        <div className="sm:col-span-7 rounded-2xl border border-[var(--whatsapp-green)]/35 bg-[var(--whatsapp-green)]/[0.06] p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2">
                              <span className="w-8 h-8 rounded-xl bg-[var(--whatsapp-green)]/20 border border-[var(--whatsapp-green)]/40 text-[var(--color-whatsapp)] flex items-center justify-center shrink-0">
                                <MessageCircle size={15} aria-hidden="true" />
                              </span>
                              <div className="leading-tight">
                                <div className="font-display font-bold text-xs sm:text-sm text-white">
                                  {isRtl
                                    ? "طلب واتساب جديد"
                                    : "New WhatsApp Order"}
                                </div>
                                <div className="text-[10.5px] text-[var(--text-muted)]">
                                  {isRtl ? "طاولة 4 • فوري" : "Table 4 • Instant"}
                                </div>
                              </div>
                            </div>

                            <span className="px-2.5 py-1 rounded-full bg-[var(--whatsapp-green)]/18 border border-[var(--whatsapp-green)]/40 text-[10.5px] font-bold text-[var(--color-whatsapp)] whitespace-nowrap shrink-0">
                              {isRtl ? "0% عمولة" : "0% Fee"}
                            </span>
                          </div>

                          <div className="space-y-2 pt-2 border-t border-white/[0.08] text-xs">
                            <div className="flex items-center justify-between gap-2 text-[var(--text-secondary)]">
                              <span>
                                {isRtl
                                  ? "1× آيس سبانيش لاتيه"
                                  : "1x Iced Spanish Latte"}
                              </span>
                              <LtrNumber className="font-semibold text-white">
                                115
                              </LtrNumber>
                            </div>
                            <div className="flex items-center justify-between gap-2 text-[var(--text-secondary)]">
                              <span>
                                {isRtl
                                  ? "1× كرواسون زبدة فرنسية"
                                  : "1x Butter Croissant"}
                              </span>
                              <LtrNumber className="font-semibold text-white">
                                95
                              </LtrNumber>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-white/[0.10] flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[var(--text-secondary)]">
                              {isRtl ? "الإجمالي" : "Total"}
                            </span>
                            <span className="font-display font-extrabold text-base text-[var(--color-whatsapp)]">
                              <LtrNumber variant="display">210</LtrNumber>{" "}
                              <span className="text-xs font-semibold">
                                {isRtl ? "ج.م" : "EGP"}
                              </span>
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Console Footer Bar */}
                <div className="relative z-10 px-5 py-2 border-t border-white/[0.07] bg-white/[0.015] flex items-center justify-between gap-3">
                  <div className="flex items-center">
                    {STEPS.map((st, idx) => (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-label={isRtl ? st.titleAr : st.titleEn}
                        className="group/dot min-w-[28px] min-h-[28px] inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-full"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === activeStep
                              ? "w-7 bg-[var(--mot7km-glow)]"
                              : "w-1.5 bg-white/[0.24] group-hover/dot:bg-white/[0.45]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs min-w-0">
                    <span
                      className="relative flex h-2 w-2 shrink-0"
                      aria-hidden="true"
                    >
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--mot7km-glow)] opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--mot7km-glow)]" />
                    </span>
                    <LtrNumber className="font-bold text-[var(--sky-soft)] shrink-0">
                      {currentStep.num}
                    </LtrNumber>
                    <span className="text-[var(--text-secondary)] font-medium truncate">
                      {isRtl ? currentStep.statusAr : currentStep.statusEn}
                    </span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Grounded Horizon Floor Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none h-px w-[84%] mx-auto mt-5 bg-gradient-to-r from-transparent via-[#38BDF8]/55 to-transparent shadow-[0_0_16px_rgba(56,189,248,0.45)]"
              />
            </motion.div>
          </div>
        </div>
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
