"use client";

import {
  useRef,
  useState,
  useCallback,
  type PointerEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  QrCode,
  Smartphone,
  LayoutDashboard,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  EyeOff,
  TrendingUp,
  Store,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import LiveMenuStudio from "@/components/demo/LiveMenuStudio";
import {
  QrSvg,
  TEMPLATE_HIGHLIGHTS,
  TEMPLATE_ICONS,
  TemplatesTabs,
} from "@/components/sections/TemplatesShowcase/shared";
import { BRAND, LIVE_TEMPLATES, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { useViewport } from "@/lib/responsive/useViewport";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type Perspective = "guest" | "owner";

export default function DemoPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { canHover } = useViewport();
  const allowTilt = canHover && !prefersReducedMotion;

  const [perspective, setPerspective] = useState<Perspective>("guest");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const stageSectionRef = useRef<HTMLDivElement>(null);
  const phoneStageRef = useRef<HTMLDivElement>(null);

  // Scroll-linked lift on Sandbox Stage
  const { scrollYProgress: stageScroll } = useScroll({
    target: stageSectionRef,
    offset: ["start end", "center 75%"],
  });
  const smoothStage = useSpring(stageScroll, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const stageY = useTransform(
    smoothStage,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, 0]
  );
  const stageScale = useTransform(
    smoothStage,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.975, 1]
  );

  // 3D pointer tilt on center guest template phone
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltX = useSpring(rawX, { stiffness: 160, damping: 24, mass: 0.4 });
  const tiltY = useSpring(rawY, { stiffness: 160, damping: 24, mass: 0.4 });
  const phoneRotateY = useTransform(tiltX, [-0.5, 0.5], [-6, 6]);
  const phoneRotateX = useTransform(tiltY, [-0.5, 0.5], [5, -5]);

  const handlePhonePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!allowTilt || event.pointerType === "touch") return;
      const el = phoneStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      rawX.set((event.clientX - rect.left) / rect.width - 0.5);
      rawY.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [allowTilt, rawX, rawY]
  );

  const handlePhonePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const count = LIVE_TEMPLATES.length;
  const activeTemplate = LIVE_TEMPLATES[activeIndex] ?? LIVE_TEMPLATES[0];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const prevTemplate = LIVE_TEMPLATES[prevIndex];
  const nextTemplate = LIVE_TEMPLATES[nextIndex];
  const ActiveIcon = TEMPLATE_ICONS[activeTemplate.id];
  const highlights = TEMPLATE_HIGHLIGHTS[activeTemplate.id];

  const handleCopyTemplateUrl = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(activeTemplate.url);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, [activeTemplate.url]);

  const selectTemplateAndScroll = useCallback((idx: number) => {
    setPerspective("guest");
    setActiveIndex(idx);
    document
      .getElementById("sandbox-stage")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const trialMsg = isRtl
    ? "أهلاً متحكم، عايز أجرب لوحة التحكم وباقة Pro Brand 14 يوم مجاناً"
    : "Hello Mot7km, I want to try the Owner Dashboard and Pro Brand free for 14 days";

  const handleTrialClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(trialMsg, refCode);
      }
    },
    [trialMsg]
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      {/* =========================================================
          CHAPTER 1: DEDICATED LIVE SANDBOX HERO
          ========================================================= */}
      <section className="relative pt-10 sm:pt-16 pb-8 sm:pb-10 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1060px] h-[420px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 50% 20%, rgba(24, 138, 194, 0.22) 0%, rgba(20, 184, 166, 0.10) 50%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="wide">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4 sm:mb-5">
              <QrCode
                size={13}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "معاينة تفاعلية حيّة" : "INTERACTIVE SANDBOX"}
              </span>
              <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
              <span className="text-[11px] font-bold text-[var(--sky-soft)]">
                <LtrNumber>10</LtrNumber>{" "}
                {isRtl ? "قوالب حقيقية لايف" : "Real Live Templates"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.65rem,3.4vw,2.9rem)] heading-metallic text-balance mb-3.5 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  جرّب{" "}
                  <span className="text-accent-sky">منيو مطعمك الحقيقي</span>{" "}
                  بكل الـ <LtrNumber variant="display">10</LtrNumber> قوالب الآن
                </>
              ) : (
                <>
                  Preview{" "}
                  <span className="text-accent-sky">your real QR menu</span>{" "}
                  across all 10 live templates
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[56ch] mx-auto mb-6">
              {isRtl
                ? "اكتب اسم مكانك، ارفع الشعار، اختر ألوانك وأصنافك، وبدّل فوراً بين كل قوالب متحكم الـ 10 بنفس شكل منيو العميل الفعلي 100%."
                : "Type your venue name, upload your logo, edit dishes and colors, and switch across all 10 real Mot7km templates live."}
            </p>

            {/* Quick-Jump Section Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="#custom-preview"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--brand-ocean)]/28 hover:bg-[var(--brand-ocean)]/42 border border-[#38BDF8]/45 text-xs font-bold text-[#7DD3FC] hover:text-white transition-colors"
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>{isRtl ? "استوديو الـ 10 قوالب لايف" : "Live 10-Template Studio"}</span>
              </a>
              <a
                href="#sandbox-stage"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <Smartphone size={13} className="text-[var(--mot7km-glow)]" aria-hidden="true" />
                <span>{isRtl ? "منظور العميل والمالك" : "Guest & Owner View"}</span>
              </a>
              <a
                href="#templates-gallery"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <QrCode size={13} className="text-[var(--teal-soft)]" aria-hidden="true" />
                <span>{isRtl ? "أكواد QR الجاهزة" : "Ready QR Samples"}</span>
              </a>
            </div>
          </motion.div>
        </ResponsiveContainer>
      </section>

      {/* =========================================================
          CHAPTER 2: 100% REAL LIVE 10-TEMPLATE MENU STUDIO
          ========================================================= */}
      <section
        id="custom-preview"
        className="relative pb-16 sm:pb-24 overflow-x-clip scroll-mt-24"
      >
        <ResponsiveContainer size="wide">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-9">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-3">
              <Store
                size={13}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "استوديو المعاينة الحقيقي 100%" : "100% REAL LIVE MENU STUDIO"}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.45rem,2.6vw,2.25rem)] heading-metallic text-balance mb-2 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.14] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  صمّم وبدّل بين{" "}
                  <span className="text-accent-sky">كل القوالب الـ 10</span>{" "}
                  ببيانات مطعمك
                </>
              ) : (
                <>
                  Customize &amp; switch across{" "}
                  <span className="text-accent-sky">all 10 real templates</span>
                </>
              )}
            </h2>

            <p className="text-sm text-[var(--text-secondary)]">
              {isRtl
                ? "الموبايل شغال بنفس محرك menu.mot7km.store الحقيقي — أي تغيير في الاسم أو الشعار أو الألوان أو الأصناف بيظهر لحظياً."
                : "Powered by the exact live menu.mot7km.store renderer — every edit updates in real time."}
            </p>
          </div>

          <LiveMenuStudio isRtl={isRtl} />
        </ResponsiveContainer>

        <ScrollHorizonDivider variant="gold" />
      </section>

      {/* =========================================================
          CHAPTER 2: DUAL-PERSPECTIVE INTERACTIVE SANDBOX
          ========================================================= */}
      <section
        id="sandbox-stage"
        className="relative pb-20 sm:pb-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="wide">
          {/* Perspective Switcher Pill (Overflow-safe on 320px/375px) */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <div
              className="w-full sm:w-auto rounded-2xl sm:rounded-full p-[1px] shadow-[0_14px_38px_rgba(2,6,23,0.65)]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
              }}
            >
              <div
                role="tablist"
                aria-label={isRtl ? "منظور المعاينة" : "Preview perspective"}
                className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1.5 rounded-2xl sm:rounded-full backdrop-blur-2xl"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
                }}
              >
                {(
                  [
                    {
                      id: "guest" as const,
                      icon: Smartphone,
                      shortAr: "منيو العميل (QR)",
                      shortEn: "Guest Menu",
                      ar: "تجربة العميل (QR Menu)",
                      en: "Guest View (QR Menu)",
                    },
                    {
                      id: "owner" as const,
                      icon: LayoutDashboard,
                      shortAr: "لوحة المالك",
                      shortEn: "Owner Panel",
                      ar: "لوحة المالك وتطبيق الإدارة",
                      en: "Owner Dashboard & App",
                    },
                  ] as const
                ).map((tab) => {
                  const active = perspective === tab.id;
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPerspective(tab.id)}
                      className={`relative inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-3 sm:px-5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? "text-white"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="demo-perspective-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-xl sm:rounded-full ring-1 ring-inset ring-[#38BDF8]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(16,107,163,0.48) 0%, rgba(24,138,194,0.28) 100%)",
                          }}
                        />
                      )}
                      <TabIcon
                        size={14.5}
                        className="relative z-10 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 sm:hidden truncate">
                        {isRtl ? tab.shortAr : tab.shortEn}
                      </span>
                      <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                        {isRtl ? tab.ar : tab.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <motion.div
            ref={stageSectionRef}
            style={{ y: stageY, scale: stageScale }}
            className="will-change-transform"
          >
            <AnimatePresence mode="wait">
              {perspective === "guest" ? (
                <motion.div
                  key="perspective-guest"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                >
                  <TemplatesTabs
                    isRtl={isRtl}
                    activeIndex={activeIndex}
                    onSelect={setActiveIndex}
                    layoutId="demo-page-tpl-tab"
                  />

                  <SpotlightCard
                    variant="sky"
                    radiusClass="rounded-[28px]"
                    innerRadiusClass="rounded-[26.5px]"
                    innerClassName="p-6 sm:p-9 lg:p-11"
                  >
                    {!prefersReducedMotion && (
                      <motion.span
                        key={activeTemplate.id}
                        aria-hidden="true"
                        initial={{ opacity: 0.9, scaleX: 0.2 }}
                        animate={{ opacity: 0, scaleX: 1 }}
                        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] z-20 origin-center"
                        style={{
                          background: `linear-gradient(to right, transparent, rgba(${activeTemplate.accentRgb}, 0.88), transparent)`,
                        }}
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 end-0 w-[520px] h-[440px] transition-all duration-700"
                      style={{
                        background: `radial-gradient(ellipse 65% 65% at 60% 42%, rgba(${activeTemplate.accentRgb}, 0.22) 0%, transparent 72%)`,
                      }}
                    />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      {/* Template Info + QR Pass */}
                      <div className="lg:col-span-6 flex flex-col items-start text-start">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeTemplate.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                            className="w-full"
                          >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] mb-4">
                              <ActiveIcon
                                size={13.5}
                                style={{ color: activeTemplate.accentVar }}
                                aria-hidden="true"
                              />
                              <span>
                                {isRtl
                                  ? activeTemplate.nameAr
                                  : activeTemplate.nameEn}
                              </span>
                              <span aria-hidden="true" className="opacity-35">
                                •
                              </span>
                              <LtrNumber className="text-[11px] text-[var(--text-muted)]">
                                {isRtl
                                  ? activeTemplate.layoutAr
                                  : activeTemplate.layoutEn}
                              </LtrNumber>
                            </div>

                            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-3">
                              {isRtl
                                ? activeTemplate.sampleBrandAr
                                : activeTemplate.sampleBrandEn}
                            </h2>

                            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch] mb-5">
                              {isRtl
                                ? activeTemplate.descAr
                                : activeTemplate.descEn}
                            </p>

                            <div className="flex flex-wrap items-center gap-2 mb-7">
                              {(isRtl ? highlights.ar : highlights.en).map(
                                (chip) => (
                                  <span
                                    key={chip}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.035] border border-white/[0.08] text-xs font-medium text-[var(--text-secondary)]"
                                  >
                                    <Sparkles
                                      size={11}
                                      style={{
                                        color: activeTemplate.accentVar,
                                      }}
                                      aria-hidden="true"
                                    />
                                    <span>{chip}</span>
                                  </span>
                                )
                              )}
                            </div>

                            <div className="w-full max-w-lg rounded-2xl bg-[#040813]/78 backdrop-blur-md border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 flex flex-col md:flex-row items-center gap-4 md:gap-5">
                              {/* Adaptive: hide scan-on-same-screen QR on mobile; show on Tablet/Desktop */}
                              <div className="hidden md:block shrink-0">
                                <QrSvg
                                  url={activeTemplate.url}
                                  label={
                                    isRtl
                                      ? `كود QR لمعاينة منيو ${activeTemplate.sampleBrandAr}`
                                      : `QR code for ${activeTemplate.sampleBrandEn} live menu`
                                  }
                                />
                              </div>

                              <div className="flex flex-col items-center md:items-start gap-2 flex-1 min-w-0 w-full text-center md:text-start">
                                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sky-soft)]">
                                  <Smartphone
                                    size={13.5}
                                    className="shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="md:hidden">
                                    {isRtl
                                      ? "جرّب المنيو الحيّ مباشرة على موبايلك"
                                      : "Open the live menu directly on your phone"}
                                  </span>
                                  <span className="hidden md:inline">
                                    {isRtl
                                      ? "امسح الكود بكاميرا موبايلك"
                                      : "Scan with your phone camera"}
                                  </span>
                                </div>

                                <LtrNumber className="text-xs text-[var(--text-muted)] break-all">
                                  {activeTemplate.url.replace("https://", "")}
                                </LtrNumber>

                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-2 mt-1 w-full md:w-auto">
                                  <a
                                    href={activeTemplate.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs whitespace-nowrap"
                                  >
                                    <span>
                                      {isRtl
                                        ? "افتح المنيو الحيّ"
                                        : "Open Live Menu"}
                                    </span>
                                    <ExternalLink
                                      size={12.5}
                                      className="shrink-0"
                                      aria-hidden="true"
                                    />
                                  </a>

                                  <button
                                    type="button"
                                    onClick={handleCopyTemplateUrl}
                                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-white/[0.045] hover:bg-white/[0.10] border border-white/[0.12] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                                  >
                                    {copiedUrl ? (
                                      <>
                                        <Check
                                          size={13}
                                          className="text-[var(--teal-soft)]"
                                          aria-hidden="true"
                                        />
                                        <span className="text-[var(--teal-soft)]">
                                          {isRtl ? "تم النسخ" : "Copied"}
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy size={13} aria-hidden="true" />
                                        <span>
                                          {isRtl ? "نسخ الرابط" : "Copy URL"}
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* 3-Phone Gallery with 3D Tilt & Template Horizon Beam */}
                      <div
                        ref={phoneStageRef}
                        onPointerMove={handlePhonePointerMove}
                        onPointerLeave={handlePhonePointerLeave}
                        style={{ perspective: "1100px" }}
                        className="lg:col-span-6 relative flex items-center justify-center min-h-[26rem] sm:min-h-[30rem]"
                      >
                        <div className="absolute top-0 end-0 z-30 inline-flex items-center gap-1.5">
                          <LtrNumber className="text-[11px] font-bold text-[var(--text-muted)] me-1">
                            {`${String(activeIndex + 1).padStart(2, "0")} / ${String(
                              count
                            ).padStart(2, "0")}`}
                          </LtrNumber>
                          <button
                            type="button"
                            onClick={() => setActiveIndex(prevIndex)}
                            aria-label={
                              isRtl ? "القالب السابق" : "Previous template"
                            }
                            className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] rounded-full bg-white/[0.04] hover:bg-white/[0.11] border border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                          >
                            {isRtl ? (
                              <ChevronRight size={15} />
                            ) : (
                              <ChevronLeft size={15} />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveIndex(nextIndex)}
                            aria-label={
                              isRtl ? "القالب التالي" : "Next template"
                            }
                            className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] rounded-full bg-white/[0.04] hover:bg-white/[0.11] border border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                          >
                            {isRtl ? (
                              <ChevronLeft size={15} />
                            ) : (
                              <ChevronRight size={15} />
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveIndex(prevIndex)}
                          aria-label={
                            isRtl
                              ? `عرض قالب ${prevTemplate.nameAr}`
                              : `View ${prevTemplate.nameEn} template`
                          }
                          className="hidden sm:block absolute start-2 xl:start-6 w-[10.5rem] xl:w-[12rem] opacity-30 hover:opacity-55 transition-all duration-300 -rotate-6 scale-90 hover:scale-95 cursor-pointer z-10 rounded-3xl"
                        >
                          <Image
                            src={prevTemplate.image}
                            alt=""
                            width={600}
                            height={1200}
                            sizes="192px"
                            className="w-full h-auto drop-shadow-[0_20px_40px_rgba(2,6,23,0.85)]"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => setActiveIndex(nextIndex)}
                          aria-label={
                            isRtl
                              ? `عرض قالب ${nextTemplate.nameAr}`
                              : `View ${nextTemplate.nameEn} template`
                          }
                          className="hidden sm:block absolute end-2 xl:end-6 w-[10.5rem] xl:w-[12rem] opacity-30 hover:opacity-55 transition-all duration-300 rotate-6 scale-90 hover:scale-95 cursor-pointer z-10 rounded-3xl"
                        >
                          <Image
                            src={nextTemplate.image}
                            alt=""
                            width={600}
                            height={1200}
                            sizes="192px"
                            className="w-full h-auto drop-shadow-[0_20px_40px_rgba(2,6,23,0.85)]"
                          />
                        </button>

                        <motion.div
                          style={
                            allowTilt
                              ? {
                                  rotateX: phoneRotateX,
                                  rotateY: phoneRotateY,
                                  transformStyle: "preserve-3d",
                                }
                              : undefined
                          }
                          className="relative z-20 w-[14.5rem] sm:w-[16rem] xl:w-[17.5rem] will-change-transform"
                        >
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeTemplate.id}
                              initial={{ opacity: 0, y: 12, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.96 }}
                              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                            >
                              <Image
                                src={activeTemplate.image}
                                alt={
                                  isRtl
                                    ? `نموذج منيو ${activeTemplate.sampleBrandAr}`
                                    : `${activeTemplate.sampleBrandEn} mobile menu`
                                }
                                width={600}
                                height={1200}
                                sizes="(max-width: 640px) 232px, 280px"
                                className="w-full h-auto drop-shadow-[0_32px_68px_rgba(2,6,23,0.95)]"
                              />
                            </motion.div>
                          </AnimatePresence>
                        </motion.div>

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-1 inset-x-6 z-0 flex flex-col items-center"
                        >
                          <div
                            className="w-[78%] h-8 -mb-4 rounded-full blur-xl transition-all duration-500"
                            style={{
                              background: `radial-gradient(ellipse 70% 100% at 50% 50%, rgba(${activeTemplate.accentRgb}, 0.28) 0%, transparent 76%)`,
                            }}
                          />
                          <div
                            className="h-px w-full transition-all duration-500"
                            style={{
                              background: `linear-gradient(to right, transparent, rgba(${activeTemplate.accentRgb}, 0.68), transparent)`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ) : (
                <motion.div
                  key="perspective-owner"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                >
                  <SpotlightCard
                    variant="sky"
                    radiusClass="rounded-[28px]"
                    innerRadiusClass="rounded-[26.5px]"
                    innerClassName="p-6 sm:p-9 lg:p-11"
                    topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -10%, rgba(24, 138, 194, 0.24) 0%, transparent 74%)"
                  >
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center">
                      <div className="lg:col-span-5 space-y-5">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38BDF8]/14 border border-[#38BDF8]/35 text-xs font-bold text-[#7DD3FC]">
                          <LayoutDashboard size={13.5} aria-hidden="true" />
                          <span>
                            {isRtl
                              ? "مركز تحكم المالك"
                              : "Owner Command Center"}
                          </span>
                        </div>

                        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-snug">
                          {isRtl
                            ? "تحكّم كامل في الأسعار والأصناف من اللابتوب أو الموبايل"
                            : "Full price and menu control from web or mobile"}
                        </h2>

                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72]">
                          {isRtl
                            ? "أي تعديل بتعمله في لوحة التحكم أو تطبيق المالك بيظهر فوراً لكل عميل بيمسح الـ QR بدون إعادة طباعة."
                            : "Every edit inside your dashboard or mobile app updates every guest table QR instantly without reprinting."}
                        </p>

                        <div className="space-y-3">
                          {[
                            {
                              icon: SlidersHorizontal,
                              ar: "تعديل أسعار جماعي بضغطة مع Undo 24h",
                              en: "One-click bulk price edits with 24h Undo",
                            },
                            {
                              icon: EyeOff,
                              ar: "إخفاء الأصناف المنتهية مؤقتاً من المطبخ فوراً",
                              en: "Hide sold-out dishes from guest menus instantly",
                            },
                            {
                              icon: TrendingUp,
                              ar: "متابعة المشاهدات وطلبات واتساب بـ 0% عمولة",
                              en: "Track views and direct 0% fee WhatsApp orders",
                            },
                          ].map((row) => {
                            const RowIcon = row.icon;
                            return (
                              <div
                                key={row.en}
                                className="flex items-center gap-3 p-3 rounded-xl bg-[#040813]/72 border border-white/[0.08]"
                              >
                                <span className="w-8 h-8 rounded-lg bg-[var(--brand-ocean)]/26 border border-[#38BDF8]/35 text-[var(--sky-soft)] flex items-center justify-center shrink-0">
                                  <RowIcon size={15} aria-hidden="true" />
                                </span>
                                <span className="text-xs sm:text-sm font-medium text-white">
                                  {isRtl ? row.ar : row.en}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
                          <a
                            href={BRAND.adminDomain}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs sm:text-sm whitespace-nowrap"
                          >
                            <span>
                              {isRtl
                                ? "افتح لوحة التحكم"
                                : "Open Owner Dashboard"}
                            </span>
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>

                          <a
                            href={buildWhatsAppUrl(trialMsg)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleTrialClick}
                            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl btn-secondary font-display font-semibold text-xs sm:text-sm whitespace-nowrap"
                          >
                            <span>
                              {isRtl
                                ? "جرّب 14 يوم مجاناً"
                                : "Try 14 Days Free"}
                            </span>
                          </a>
                        </div>
                      </div>

                      {/* Official web-assets Owner Dashboard + Mobile App Stage */}
                      <div className="lg:col-span-7 relative pb-8 sm:pb-10">
                        <div className="relative z-10 w-[92%] sm:w-[86%] mx-auto">
                          <Image
                            src="/hero-admin-dashboard.webp"
                            alt={
                              isRtl
                                ? "لوحة تحكم متحكم لإدارة منيو مطعمك"
                                : "Mot7km cloud owner dashboard"
                            }
                            width={1280}
                            height={800}
                            sizes="(max-width: 1023px) 92vw, 52vw"
                            className="w-full h-auto drop-shadow-[0_30px_64px_rgba(2,6,23,0.92)]"
                          />
                        </div>

                        <div className="hidden sm:block absolute bottom-2 end-2 w-[26%] max-w-[10.5rem] z-20">
                          <Image
                            src="/templates/app-dashboard.webp"
                            alt={
                              isRtl
                                ? "تطبيق مالك المطعم على الموبايل"
                                : "Mot7km owner mobile app"
                            }
                            width={600}
                            height={1200}
                            sizes="165px"
                            className="w-full h-auto drop-shadow-[0_26px_52px_rgba(2,6,23,0.95)]"
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className="pointer-events-none h-px w-[84%] mx-auto mt-5 bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent shadow-[0_0_16px_rgba(56,189,248,0.48)]"
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 3: 4-TEMPLATE SIDE-BY-SIDE GALLERY
          ========================================================= */}
      <section
        id="templates-gallery"
        className="relative py-20 sm:py-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="wide">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2
              className={`font-display font-extrabold text-[clamp(1.55rem,3vw,2.5rem)] heading-metallic text-balance mb-3.5 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  قارن بين القوالب الـ{" "}
                  <LtrNumber variant="display" className="text-accent-sky">
                    4
                  </LtrNumber>{" "}
                  بنظرة واحدة
                </>
              ) : (
                <>
                  Compare all{" "}
                  <span className="text-accent-sky">4 industry layouts</span>{" "}
                  side by side
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {isRtl
                ? "كل قالب مصمم خصيصاً لطريقة عرض الأصناف وإضافات كل قطاع."
                : "Each preset is tuned for the ordering habits of its hospitality category."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LIVE_TEMPLATES.map((tpl, idx) => {
              const Icon = TEMPLATE_ICONS[tpl.id];
              const list = isRtl
                ? TEMPLATE_HIGHLIGHTS[tpl.id].ar.slice(0, 2)
                : TEMPLATE_HIGHLIGHTS[tpl.id].en.slice(0, 2);
              return (
                <SpotlightCard
                  key={tpl.id}
                  variant={activeIndex === idx ? "sky" : "default"}
                  radiusClass="rounded-[22px]"
                  innerRadiusClass="rounded-[20.5px]"
                  innerClassName="p-4 sm:p-5 flex flex-col gap-4"
                >
                  <div className="relative z-10 rounded-2xl bg-[#040813]/88 border border-white/[0.08] py-5 px-4 flex items-center justify-center overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at 50% 55%, rgba(${tpl.accentRgb}, 0.22) 0%, transparent 70%)`,
                      }}
                    />
                    <Image
                      src={tpl.image}
                      alt={isRtl ? tpl.sampleBrandAr : tpl.sampleBrandEn}
                      width={600}
                      height={1200}
                      sizes="(max-width: 639px) 60vw, (max-width: 1023px) 30vw, 180px"
                      className="relative z-10 w-[9.5rem] h-auto drop-shadow-[0_18px_36px_rgba(2,6,23,0.9)]"
                    />
                  </div>

                  <div className="relative z-10 flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
                        <Icon
                          size={13}
                          style={{ color: tpl.accentVar }}
                          aria-hidden="true"
                        />
                        <span>{isRtl ? tpl.nameAr : tpl.nameEn}</span>
                      </span>
                      <LtrNumber className="text-[var(--text-muted)]">
                        {isRtl ? tpl.layoutAr : tpl.layoutEn}
                      </LtrNumber>
                    </div>

                    <h3 className="font-display font-bold text-base text-white">
                      {isRtl ? tpl.sampleBrandAr : tpl.sampleBrandEn}
                    </h3>

                    <ul className="space-y-1.5 text-xs text-[var(--text-muted)] pt-1">
                      {list.map((point) => (
                        <li key={point} className="flex items-center gap-1.5">
                          <Check
                            size={12}
                            style={{ color: tpl.accentVar }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-2.5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => selectTemplateAndScroll(idx)}
                      className="min-h-[40px] inline-flex items-center text-xs font-semibold text-[var(--sky-soft)] hover:text-white transition-colors cursor-pointer"
                    >
                      {isRtl ? "معاينة فوق" : "Preview above"}
                    </button>
                    <a
                      href={tpl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1 text-xs font-display font-bold text-white hover:text-[var(--sky-soft)] transition-colors"
                    >
                      <span>{isRtl ? "افتح النموذج" : "Open Live"}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <Footer />
    </main>
  );
}
