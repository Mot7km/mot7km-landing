"use client";

import {
  useRef,
  useState,
  useCallback,
  type FormEvent,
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
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  SlidersHorizontal,
  EyeOff,
  TrendingUp,
  Plus,
  Store,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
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

const VENUE_TYPES = [
  {
    id: "cafe",
    ar: "كافيه / قهوة مختصة",
    en: "Specialty Cafe",
    sampleAr: "روستري كافيه",
    sampleEn: "Roastery Cafe",
    items: [
      { ar: "آيس سبانيش لاتيه", en: "Iced Spanish Latte", price: 115 },
      { ar: "فلات وايت إثيوبي", en: "Ethiopian Flat White", price: 90 },
      { ar: "كرواسون زبدة فرنسية", en: "Butter Croissant", price: 85 },
    ],
  },
  {
    id: "restaurant",
    ar: "مطعم / جريل",
    en: "Restaurant / Grill",
    sampleAr: "ميزون جريل",
    sampleEn: "Maison Grill",
    items: [
      { ar: "ستيك ريب آي مشوي", en: "Grilled Ribeye Steak", price: 460 },
      { ar: "شيش طاووق على الفحم", en: "Charcoal Shish Tawook", price: 245 },
      { ar: "بطاطس ترافل بالجبنة", en: "Truffle Cheese Fries", price: 110 },
    ],
  },
  {
    id: "qsr",
    ar: "برجر / وجبات سريعة",
    en: "Burger / QSR",
    sampleAr: "أنجوس سماش هاوس",
    sampleEn: "Angus Smash House",
    items: [
      { ar: "سماش برجر أنجوس دبل", en: "Double Angus Smash", price: 245 },
      { ar: "تشيكن كريسبي سبايسي", en: "Spicy Crispy Chicken", price: 185 },
      { ar: "كومبو فرايز + صودا", en: "Combo Fries + Drink", price: 95 },
    ],
  },
  {
    id: "bakery",
    ar: "مخبز / حلويات",
    en: "Bakery & Pastry",
    sampleAr: "لو بريوش بيكري",
    sampleEn: "Le Brioche Bakery",
    items: [
      { ar: "سان سيباستيان فستق", en: "Pistachio San Sebastian", price: 165 },
      { ar: "كرواسون لوز محمّص", en: "Toasted Almond Croissant", price: 95 },
      { ar: "تورتة شوكولاتة بلجيكي", en: "Belgian Chocolate Cake", price: 540 },
    ],
  },
  {
    id: "juice",
    ar: "عصائر / هيلثي",
    en: "Juice & Healthy",
    sampleAr: "فريش لاب",
    sampleEn: "Fresh Lab",
    items: [
      { ar: "سموذي مانجو وباشن", en: "Mango Passion Smoothie", price: 95 },
      { ar: "أساي بول بالمكسرات", en: "Nutty Acai Bowl", price: 160 },
      { ar: "سلطة سيزر بالدجاج", en: "Chicken Caesar Salad", price: 155 },
    ],
  },
] as const;

const BRAND_COLORS = [
  { id: "sky", ar: "أزرق متحكم", en: "Ocean Sky", hex: "#188AC2", soft: "#7DD3FC", rgb: "24, 138, 194" },
  { id: "gold", ar: "ذهبي فاخر", en: "Champagne Gold", hex: "#D4AF37", soft: "#F3D98B", rgb: "212, 175, 55" },
  { id: "amber", ar: "كهرماني دافئ", en: "Warm Amber", hex: "#D97706", soft: "#FCD34D", rgb: "217, 119, 6" },
  { id: "teal", ar: "زمردي عصري", en: "Fresh Teal", hex: "#14B8A6", soft: "#5EEAD4", rgb: "20, 184, 166" },
] as const;

export default function DemoPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { canHover } = useViewport();
  const allowTilt = canHover && !prefersReducedMotion;

  const [perspective, setPerspective] = useState<Perspective>("guest");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Live Brand Simulator state
  const [venueName, setVenueName] = useState("");
  const [venueTypeId, setVenueTypeId] =
    useState<(typeof VENUE_TYPES)[number]["id"]>("cafe");
  const [colorIdx, setColorIdx] = useState<0 | 1 | 2 | 3>(0);
  const [branches, setBranches] = useState("1");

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

  const selectedVenue =
    VENUE_TYPES.find((v) => v.id === venueTypeId) ?? VENUE_TYPES[0];
  const selectedColor = BRAND_COLORS[colorIdx];
  const previewBrandName =
    venueName.trim() ||
    (isRtl ? selectedVenue.sampleAr : selectedVenue.sampleEn);
  const monogram = previewBrandName.trim().charAt(0).toUpperCase() || "M";

  const handleRequestPreview = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const cleanName = venueName.trim();
      const msg = isRtl
        ? `أهلاً متحكم، عايز أجهّز معاينة حيّة مجانية لمنيو مطعمي${
            cleanName ? ` (${cleanName})` : ""
          } — النشاط: ${selectedVenue.ar} — اللون المفضل: ${
            selectedColor.ar
          } — عدد الفروع: ${branches}`
        : `Hello Mot7km, I want a free live menu preview${
            cleanName ? ` for ${cleanName}` : ""
          } — Category: ${selectedVenue.en} — Color: ${
            selectedColor.en
          } — Branches: ${branches}`;

      window.open(
        buildWhatsAppUrl(msg, getActiveRefCode()),
        "_blank",
        "noopener,noreferrer"
      );
    },
    [venueName, selectedVenue, selectedColor, branches, isRtl]
  );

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
      <section className="relative pt-14 sm:pt-20 pb-10 sm:pb-12 overflow-x-clip">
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
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-5">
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
                <LtrNumber>4</LtrNumber>{" "}
                {isRtl ? "نماذج للمسح" : "Live Menus"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.6vw,3rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  جرّب تجربة{" "}
                  <span className="text-accent-sky">منيو مطعمك الحيّ</span> من
                  عين العميل والمالك
                </>
              ) : (
                <>
                  Experience{" "}
                  <span className="text-accent-sky">your live QR menu</span> as
                  guest and owner
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-[58ch] mx-auto mb-7">
              {isRtl
                ? "امسح الأكواد التفاعلية، قارن بين القوالب الـ 4، أو اكتب اسم مطعمك تحت وشوف شكل المنيو بألوانك لايف قبل ما تبدأ."
                : "Scan live QR codes, compare all 4 hospitality layouts, or type your own venue name below to preview your menu instantly."}
            </p>

            {/* Quick-Jump Section Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="#sandbox-stage"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <Smartphone size={13} className="text-[var(--mot7km-glow)]" aria-hidden="true" />
                <span>{isRtl ? "منظور العميل والمالك" : "Guest & Owner View"}</span>
              </a>
              <a
                href="#templates-gallery"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <QrCode size={13} className="text-[var(--teal-soft)]" aria-hidden="true" />
                <span>{isRtl ? "مقارنة القوالب الـ 4" : "Compare 4 Templates"}</span>
              </a>
              <a
                href="#custom-preview"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-[var(--brand-ocean)]/24 hover:bg-[var(--brand-ocean)]/38 border border-[#38BDF8]/40 text-xs font-bold text-[#7DD3FC] hover:text-white transition-colors"
              >
                <Sparkles size={13} aria-hidden="true" />
                <span>{isRtl ? "جرّب اسم مطعمك لايف" : "Live Brand Simulator"}</span>
              </a>
            </div>
          </motion.div>
        </ResponsiveContainer>
      </section>

      {/* =========================================================
          CHAPTER 2: DUAL-PERSPECTIVE INTERACTIVE SANDBOX
          ========================================================= */}
      <section
        id="sandbox-stage"
        className="relative pb-20 sm:pb-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="wide">
          {/* Perspective Switcher Pill */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <div
              className="inline-block rounded-full p-[1px] shadow-[0_14px_38px_rgba(2,6,23,0.65)]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
              }}
            >
              <div
                role="tablist"
                aria-label={isRtl ? "منظور المعاينة" : "Preview perspective"}
                className="inline-flex items-center gap-1 p-1.5 rounded-full backdrop-blur-2xl"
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
                      ar: "تجربة العميل (QR Menu)",
                      en: "Guest View (QR Menu)",
                    },
                    {
                      id: "owner" as const,
                      icon: LayoutDashboard,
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
                      className={`relative inline-flex items-center gap-2 min-h-[42px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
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
                          className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#38BDF8]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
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
                      <span className="relative z-10">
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

                            <div className="w-full max-w-lg rounded-2xl bg-[#040813]/78 backdrop-blur-md border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 flex flex-col sm:flex-row items-center gap-5">
                              <QrSvg
                                url={activeTemplate.url}
                                label={
                                  isRtl
                                    ? `كود QR لمعاينة منيو ${activeTemplate.sampleBrandAr}`
                                    : `QR code for ${activeTemplate.sampleBrandEn} live menu`
                                }
                              />

                              <div className="flex flex-col items-center sm:items-start gap-2 flex-1 min-w-0 text-center sm:text-start">
                                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sky-soft)]">
                                  <Smartphone
                                    size={13.5}
                                    className="shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {isRtl
                                      ? "امسح الكود بكاميرا موبايلك"
                                      : "Scan with your phone camera"}
                                  </span>
                                </div>

                                <LtrNumber className="text-xs text-[var(--text-muted)] break-all">
                                  {activeTemplate.url.replace("https://", "")}
                                </LtrNumber>

                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1">
                                  <a
                                    href={activeTemplate.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs whitespace-nowrap"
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
                                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-white/[0.045] hover:bg-white/[0.10] border border-white/[0.12] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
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
                            className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.11] border border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                          >
                            {isRtl ? (
                              <ChevronRight size={14} />
                            ) : (
                              <ChevronLeft size={14} />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveIndex(nextIndex)}
                            aria-label={
                              isRtl ? "القالب التالي" : "Next template"
                            }
                            className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.11] border border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                          >
                            {isRtl ? (
                              <ChevronLeft size={14} />
                            ) : (
                              <ChevronRight size={14} />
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

                        <div className="flex flex-wrap items-center gap-2.5 pt-2">
                          <a
                            href={BRAND.adminDomain}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs sm:text-sm whitespace-nowrap"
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
                            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl btn-secondary font-display font-semibold text-xs sm:text-sm whitespace-nowrap"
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
                        <div className="relative z-10 w-[88%] sm:w-[86%] mx-auto">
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

                        <div className="hidden sm:block absolute bottom-2 end-2 w-[26%] max-w-[165px] z-20">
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
              className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.5rem)] heading-metallic mb-3.5 ${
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
                      <LtrNumber className="text-[var(--text-subtle)]">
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

                  <div className="relative z-10 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => selectTemplateAndScroll(idx)}
                      className="text-xs font-semibold text-[var(--sky-soft)] hover:text-white transition-colors cursor-pointer"
                    >
                      {isRtl ? "معاينة فوق" : "Preview above"}
                    </button>
                    <a
                      href={tpl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-display font-bold text-white hover:text-[var(--sky-soft)] transition-colors"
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

        <ScrollHorizonDivider variant="gold" />
      </section>

      {/* =========================================================
          CHAPTER 4: LIVE BRAND NAME & COLOR SIMULATOR + REQUEST
          ========================================================= */}
      <section
        id="custom-preview"
        className="relative py-20 sm:py-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="default">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
              <Store
                size={13}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "معاينة فورية باسم مطعمك" : "LIVE BRAND SIMULATOR"}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.55rem)] heading-metallic mb-3.5 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  شوف شكل{" "}
                  <span className="text-accent-sky">منيو مطعمك الحقيقي</span>{" "}
                  الآن
                </>
              ) : (
                <>
                  Preview{" "}
                  <span className="text-accent-sky">your real venue menu</span>{" "}
                  live right now
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {isRtl
                ? "اكتب اسم مكانك واختار اللون والنشاط، وشاهد الموبايل يتحدث فوراً — وبعدها اطلب المعاينة الكاملة مجاناً على واتساب."
                : "Type your venue name, pick your accent color and category, watch the phone update live, then request your full free setup."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center">
            {/* Builder Form (7 cols) */}
            <div className="lg:col-span-7">
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[26px]"
                innerRadiusClass="rounded-[24.5px]"
                topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(24, 138, 194, 0.18) 0%, transparent 74%)"
                innerClassName="p-6 sm:p-8"
              >
                <form
                  onSubmit={handleRequestPreview}
                  className="space-y-5 relative z-10"
                >
                  <div>
                    <label
                      htmlFor="demo-venue-name"
                      className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                    >
                      {isRtl
                        ? "اسم المطعم أو الكافيه"
                        : "Restaurant or Cafe Name"}
                    </label>
                    <input
                      id="demo-venue-name"
                      type="text"
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      placeholder={
                        isRtl ? "مثال: روستري كافيه" : "e.g., Roastery Cafe"
                      }
                      className="w-full min-h-[48px] px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                      {isRtl ? "نوع النشاط" : "Venue Type"}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {VENUE_TYPES.map((type) => {
                        const selected = venueTypeId === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setVenueTypeId(type.id)}
                            className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? "bg-[var(--brand-ocean)]/40 border border-[#38BDF8]/55 text-white"
                                : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[var(--text-secondary)]"
                            }`}
                          >
                            {selected && (
                              <Check
                                size={12.5}
                                className="text-[#7DD3FC]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{isRtl ? type.ar : type.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                      {isRtl ? "لون هوية البراند" : "Brand Accent Color"}
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {BRAND_COLORS.map((color, idx) => {
                        const selected = colorIdx === idx;
                        return (
                          <button
                            key={color.id}
                            type="button"
                            onClick={() => setColorIdx(idx as 0 | 1 | 2 | 3)}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                              selected
                                ? "bg-white/[0.10] border-white/50 text-white"
                                : "bg-white/[0.03] border-white/[0.10] text-[var(--text-secondary)] hover:bg-white/[0.07]"
                            }`}
                          >
                            <span
                              className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center shrink-0"
                              style={{ backgroundColor: color.hex }}
                            >
                              {selected && (
                                <Check
                                  size={10}
                                  className="text-white"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span>{isRtl ? color.ar : color.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                      {isRtl ? "عدد الفروع" : "Number of Branches"}
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { val: "1", ar: "فرع واحد", en: "1 Branch" },
                        { val: "2", ar: "فرعين", en: "2 Branches" },
                        { val: "3+", ar: "3 فروع فأكثر", en: "3+ Branches" },
                      ].map((opt) => {
                        const selected = branches === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setBranches(opt.val)}
                            className={`min-h-[44px] rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              selected
                                ? "bg-[var(--brand-ocean)]/40 border border-[#38BDF8]/55 text-white"
                                : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[var(--text-secondary)]"
                            }`}
                          >
                            {isRtl ? opt.ar : opt.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-6 rounded-xl btn-whatsapp-solid font-display font-bold text-sm inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>
                      {isRtl
                        ? "اطلب معاينة منيو مطعمك الكاملة مجاناً على واتساب"
                        : "Request Full Free Preview on WhatsApp"}
                    </span>
                    <ArrowRight
                      size={15}
                      className="rtl:rotate-180 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              </SpotlightCard>
            </div>

            {/* Real-Time Coded Obsidian Phone Simulator (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center gap-5">
              <div
                className="w-full max-w-[330px] rounded-[34px] p-[1.5px] shadow-[0_32px_80px_rgba(2,6,23,0.92)]"
                style={{
                  background: `linear-gradient(160deg, rgba(${selectedColor.rgb}, 0.65) 0%, rgba(255,255,255,0.16) 45%, rgba(255,255,255,0.06) 100%)`,
                }}
              >
                <div className="rounded-[32.5px] bg-[#060B18] p-4 space-y-4 overflow-hidden">
                  {/* Phone Notch */}
                  <div
                    aria-hidden="true"
                    className="w-20 h-1.5 rounded-full bg-white/[0.14] mx-auto"
                  />

                  {/* Dynamic Branded Header */}
                  <div
                    className="rounded-2xl p-4 border transition-colors duration-300"
                    style={{
                      borderColor: `rgba(${selectedColor.rgb}, 0.42)`,
                      background: `linear-gradient(135deg, rgba(${selectedColor.rgb}, 0.24) 0%, rgba(7, 13, 29, 0.94) 100%)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2.5 mb-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-extrabold text-base text-white shrink-0 transition-colors duration-300"
                          style={{ backgroundColor: selectedColor.hex }}
                        >
                          {monogram}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display font-extrabold text-sm text-white truncate">
                            {previewBrandName}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)] truncate">
                            {isRtl ? selectedVenue.ar : selectedVenue.en}
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--whatsapp-green)]/16 border border-[var(--whatsapp-green)]/40 text-[10px] font-bold text-[var(--color-whatsapp)] shrink-0">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[var(--color-whatsapp)]"
                        />
                        {isRtl ? "مفتوح" : "Open"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10.5px]">
                      <span
                        className="px-2.5 py-1 rounded-full font-bold text-white transition-colors duration-300"
                        style={{ backgroundColor: selectedColor.hex }}
                      >
                        {isRtl ? "الأكثر طلباً" : "Popular"}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/[0.06] text-[var(--text-secondary)]">
                        {isRtl ? "العروض" : "Offers"}
                      </span>
                    </div>
                  </div>

                  {/* Dynamic Industry Dishes */}
                  <div className="space-y-2.5">
                    {selectedVenue.items.map((item) => (
                      <div
                        key={item.en}
                        className="rounded-xl bg-white/[0.035] border border-white/[0.08] px-3 py-2.5 flex items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="font-display font-bold text-xs text-white truncate">
                            {isRtl ? item.ar : item.en}
                          </div>
                          <div className="text-[11px] font-bold mt-0.5">
                            <span style={{ color: selectedColor.soft }}>
                              <LtrNumber variant="display">
                                {item.price}
                              </LtrNumber>
                            </span>{" "}
                            <span className="text-[var(--text-muted)] font-normal">
                              {isRtl ? "ج.م" : "EGP"}
                            </span>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 transition-colors duration-300"
                          style={{
                            backgroundColor: `rgba(${selectedColor.rgb}, 0.28)`,
                            border: `1px solid rgba(${selectedColor.rgb}, 0.5)`,
                          }}
                        >
                          <Plus size={13.5} />
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom 0% Commission WhatsApp Bar */}
                  <div className="rounded-xl bg-[var(--whatsapp-green)]/16 border border-[var(--whatsapp-green)]/40 py-2.5 px-3 flex items-center justify-center gap-2 text-xs font-bold text-[var(--color-whatsapp)]">
                    <MessageCircle size={13.5} aria-hidden="true" />
                    <span>
                      {isRtl
                        ? "اطلب عبر واتساب • 0% عمولة"
                        : "Order on WhatsApp • 0% Fee"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Sparkles
                    size={12}
                    className="text-[var(--sky-soft)]"
                    aria-hidden="true"
                  />
                  {isRtl ? "تجهيز مجاني بالـ AI" : "Free AI setup"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock
                    size={12}
                    className="text-[var(--teal-soft)]"
                    aria-hidden="true"
                  />
                  {isRtl ? "خلال 15–30 دقيقة" : "In 15–30 min"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck
                    size={12}
                    className="text-[var(--founding-gold)]"
                    aria-hidden="true"
                  />
                  {isRtl ? "14 يوم بدون بطاقة" : "14-day free trial"}
                </span>
              </div>
            </div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <Footer />
    </main>
  );
}
