"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  animate,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  X,
  Check,
  Sparkles,
  RotateCcw,
  MessageCircle,
  Clock,
  FileWarning,
  ScanLine,
} from "lucide-react";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MORPH_ROWS = [
  {
    key: "pricing",
    threshold: 0.22,
    labelAr: "تحديث الأسعار",
    labelEn: "Price Updates",
    beforeAr: "إعادة طباعة المنيو مع كل تغيير أسعار وتكلفة متكررة",
    beforeEn: "Reprinting paper menus on every price shift",
    afterAr: "تعديل قسم كامل بضغطة وتقريب لأقرب 5 ج.م مع Undo 24h",
    afterEn: "One-click category bulk edits with smart rounding & 24h Undo",
  },
  {
    key: "brand",
    threshold: 0.44,
    labelAr: "الهوية البصرية",
    labelEn: "Brand Presence",
    beforeAr: "ستيكر أبيض وشطب يدوي بيضعف شكل المكان قدام العميل",
    beforeEn: "Price stickers and crossed-out ink cheapen your brand",
    afterAr: "منيو ديجيتال مصمم تلقائياً بألوان اللوجو وهوية مطعمك",
    afterEn: "Luxury digital storefront auto-matched to your logo colors",
  },
  {
    key: "experience",
    threshold: 0.66,
    labelAr: "سرعة التصفح",
    labelEn: "Guest Speed",
    beforeAr: "ملف PDF تقيل وبطيء العميل يضطر يكبّر فيه بصعوبة",
    beforeEn: "Heavy 18 MB PDFs forcing guests to pinch-zoom on mobile",
    afterAr: "منيو QR فوري يفتح في أقل من ثانية بدون تنزيل تطبيق",
    afterEn: "Instant app-less QR menu opening smoothly in under a second",
  },
  {
    key: "orders",
    threshold: 0.84,
    labelAr: "استقبال الطلبات",
    labelEn: "Direct Orders",
    beforeAr: "مكالمات غير واضحة وأخطاء متكررة في الأصناف والإضافات",
    beforeEn: "Unclear phone orders and recurring modifier mistakes",
    afterAr: "طلبات واتساب مرتّبة بكل التفاصيل والإضافات بـ 0% عمولة",
    afterEn: "Structured WhatsApp orders with add-ons at 0% commission",
  },
] as const;

const MENU_ITEMS = [
  {
    nameAr: "آيس سبانيش لاتيه",
    nameEn: "Iced Spanish Latte",
    catAr: "قهوة باردة",
    catEn: "Iced Coffee",
    oldPrices: ["85", "95"],
    basePrice: 115,
    bumpedPrice: 125,
    stickerClass: "-rotate-2 bg-[#FEF08A] text-[#050914]",
  },
  {
    nameAr: "سماش برجر أنجوس",
    nameEn: "Angus Smash Burger",
    catAr: "برجر",
    catEn: "Burgers",
    oldPrices: ["180"],
    basePrice: 220,
    bumpedPrice: 240,
    stickerClass: "rotate-1 bg-slate-100 text-[#050914]",
  },
  {
    nameAr: "كروسان زبدة فرنسية",
    nameEn: "French Butter Croissant",
    catAr: "مخبوزات",
    catEn: "Bakery",
    oldPrices: [],
    basePrice: 95,
    bumpedPrice: 105,
    soldOutBefore: true,
    stickerClass: "",
  },
] as const;

export default function ProblemSolution() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const sectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const [completedCount, setCompletedCount] = useState(0);
  const [mobileMode, setMobileMode] = useState<"before" | "after">("after");
  const [priceBumped, setPriceBumped] = useState(false);

  // Detect desktop breakpoint so desktop uses scroll-linked morph and mobile uses crisp tap toggle
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Desktop scroll progress across the sticky stage
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Mobile manual animated progress (0 = Before, 1 = After)
  const manualProgress = useMotionValue(1);

  useEffect(() => {
    if (isDesktop) return;
    const controls = animate(manualProgress, mobileMode === "after" ? 1 : 0, {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
    });
    setCompletedCount(mobileMode === "after" ? MORPH_ROWS.length : 0);
    return () => controls.stop();
  }, [mobileMode, isDesktop, manualProgress]);

  // Unified smoothed progress (0 -> 1)
  const rawActiveProgress = isDesktop ? scrollYProgress : manualProgress;
  const smoothProgress = useSpring(rawActiveProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.3,
  });

  // Map scroll window [0.08, 0.88] -> reveal percentage [0, 100]
  const revealPct = useTransform(smoothProgress, [0.08, 0.88], [0, 100], {
    clamp: true,
  });

  // Clip-path wipes away the top "Before" layer from top -> bottom as scanline descends
  const beforeClipPath = useTransform(
    revealPct,
    (pct) => `inset(${pct}% 0% 0% 0%)`
  );

  // Luminous scanline beam tracks exact wipe line and fades cleanly at 0% & 100%
  const beamTop = useTransform(revealPct, (pct) => `${pct}%`);
  const beamOpacity = useTransform(
    revealPct,
    [0, 4, 94, 100],
    [0, 1, 1, 0]
  );

  // Subtle 3D architectural perspective & Sky glow intensification during morph
  const stageRotateX = useTransform(revealPct, [0, 100], [3, 0]);
  const stageScale = useTransform(revealPct, [0, 100], [0.985, 1]);
  const skyGlowOpacity = useTransform(revealPct, [0, 100], [0.2, 1]);
  const progressBarScaleX = useTransform(revealPct, [0, 100], [0, 1]);

  // Update discrete row completion count ONLY when thresholds cross (zero wasted renders)
  useMotionValueEvent(revealPct, "change", (latestPct) => {
    if (!isDesktop) return;
    const ratio = latestPct / 100;
    let count = 0;
    for (const row of MORPH_ROWS) {
      if (ratio >= row.threshold) count += 1;
    }
    setCompletedCount((prev) => (prev === count ? prev : count));
  });

  const isAfterDominant = completedCount >= 2;

  const jumpToStage = useCallback(
    (target: "before" | "after") => {
      if (!isDesktop) {
        setMobileMode(target);
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const topY = window.scrollY + rect.top;
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      const destination =
        target === "before" ? topY : topY + scrollable * 0.96;
      window.scrollTo({ top: destination, behavior: "smooth" });
    },
    [isDesktop]
  );

  return (
    <section
      ref={sectionRef}
      id="compare"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative bg-transparent overflow-x-clip py-20 sm:py-24 lg:py-0 lg:min-h-[168vh]"
    >
      {/* Ambient Directional Ocean Studio Glow (Intensifies with Scroll Morph) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: skyGlowOpacity }}
        className="pointer-events-none lg:sticky lg:top-0 h-0 overflow-visible -z-10"
      >
        <div
          className="absolute top-[18vh] end-[4%] w-[640px] h-[540px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 58% at 50% 45%, rgba(24, 138, 194, 0.22) 0%, rgba(16, 107, 163, 0.08) 45%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* Sticky Architectural Stage (Desktop) / Natural Flow (Mobile) */}
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-0 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center">
            {/* =========================================================
                START COLUMN (5 cols): Editorial Narrative + Live Rows
                ========================================================= */}
            <div className="lg:col-span-5 flex flex-col">
              {/* Eyebrow Pill with Architectural Index 01 */}
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md">
                  <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                    01
                  </LtrNumber>
                  <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                  <ScanLine
                    size={13}
                    className="text-[var(--mot7km-glow)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                    {isRtl ? "التحوّل مع متحكم" : "THE TRANSFORMATION"}
                  </span>
                </div>

                <span className="hidden lg:inline-flex items-center text-[11.5px] font-medium text-[var(--text-subtle)]">
                  {isRtl ? "اسكرول لتشاهد التحوّل" : "Scroll to transform"}
                </span>
              </div>

              {/* Clean Two-Tone Metallic Editorial Headline */}
              <h2
                className={`font-display font-extrabold text-[clamp(1.65rem,2.85vw,2.45rem)] heading-metallic mb-3.5 ${
                  isRtl
                    ? "leading-[1.28] tracking-normal"
                    : "leading-[1.12] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    من المنيو الورقي المكلف
                    <br />
                    <span className="text-accent-sky">
                      إلى منيو رقمي بضغطة واحدة
                    </span>
                  </>
                ) : (
                  <>
                    From costly paper menus
                    <br />
                    <span className="text-accent-sky">
                      to instant digital control
                    </span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.7] mb-6 max-w-[44ch]">
                {isRtl
                  ? "شوف إزاي منيو مطعمك بيتحول من ورق وستيكرات وPDF بطيء لواجهة ديجيتال فاخرة تتحكم فيها من موبايلك."
                  : "Watch a cluttered paper & PDF menu transform in real time into a fast, branded digital storefront you control from your phone."}
              </p>

              {/* Clickable Synchronized Before / After Machined Glass Switcher */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="inline-block rounded-full p-[1px]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 100%)",
                  }}
                >
                  <div
                    role="tablist"
                    aria-label={
                      isRtl ? "حالة المقارنة" : "Comparison state"
                    }
                    className="flex items-center gap-0.5 p-1 rounded-full bg-[#060B18]/92 backdrop-blur-xl"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={!isAfterDominant}
                      onClick={() => jumpToStage("before")}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        !isAfterDominant
                          ? "text-white"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      {!isAfterDominant && (
                        <motion.span
                          layoutId="morph-stage-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full bg-white/[0.10] ring-1 ring-inset ring-white/[0.14]"
                        />
                      )}
                      <span className="relative z-10">
                        {isRtl ? "قبل متحكم" : "Before"}
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={isAfterDominant}
                      onClick={() => jumpToStage("after")}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isAfterDominant
                          ? "text-white"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      {isAfterDominant && (
                        <motion.span
                          layoutId="morph-stage-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-inset ring-white/[0.14]"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{
                              background:
                                "radial-gradient(75% 95% at 50% 0%, rgba(56,189,248,0.28) 0%, transparent 75%)",
                            }}
                          />
                        </motion.span>
                      )}
                      <span className="relative z-10">
                        {isRtl ? "بعد متحكم" : "After Mot7km"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Live Scroll Progress Track (Desktop) */}
                <div className="hidden sm:flex items-center gap-2 flex-1 max-w-[140px]">
                  <div className="h-1 flex-1 rounded-full bg-white/[0.08] overflow-hidden">
                    <motion.div
                      style={{
                        scaleX: progressBarScaleX,
                        transformOrigin: isRtl ? "100% 50%" : "0% 50%",
                      }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-[var(--brand-ocean)] via-[var(--mot7km-glow)] to-[var(--teal-soft)]"
                    />
                  </div>
                </div>
              </div>

              {/* 4 Live Scroll-Synchronized Rows (Flip 1-by-1 as the Sky Beam Sweeps!) */}
              <div className="divide-y divide-white/[0.06]">
                {MORPH_ROWS.map((row, idx) => {
                  const transformed = idx < completedCount;
                  return (
                    <div
                      key={row.key}
                      className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 transition-opacity duration-300"
                    >
                      <span
                        className={`mt-0.5 flex items-center justify-center w-6 h-6 rounded-full border transition-all duration-300 shrink-0 ${
                          transformed
                            ? "bg-[var(--mot7km-glow)]/16 border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] shadow-[0_0_14px_rgba(56,189,248,0.28)]"
                            : "bg-[var(--rose-pain)]/10 border-[var(--rose-pain)]/25 text-[var(--rose-soft)]"
                        }`}
                      >
                        {transformed ? (
                          <Check size={12} aria-hidden="true" />
                        ) : (
                          <X size={12} aria-hidden="true" />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className={`text-[11px] font-semibold transition-colors duration-300 ${
                              transformed
                                ? "text-[var(--sky-soft)]"
                                : "text-[var(--text-subtle)]"
                            }`}
                          >
                            {isRtl ? row.labelAr : row.labelEn}
                          </span>
                        </div>

                        <AnimatePresence mode="wait" initial={false}>
                          <motion.p
                            key={transformed ? "after" : "before"}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                            className={`text-sm leading-relaxed ${
                              transformed
                                ? "text-[var(--text-primary)] font-medium"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {transformed
                              ? isRtl
                                ? row.afterAr
                                : row.afterEn
                              : isRtl
                              ? row.beforeAr
                              : row.beforeEn}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* =========================================================
                END COLUMN (7 cols): Scroll-Driven Machined Glass Morph Stage
                ========================================================= */}
            <div
              className="lg:col-span-7 relative"
              style={{ perspective: "1300px" }}
            >
              <motion.div
                style={{
                  rotateX: stageRotateX,
                  scale: stageScale,
                  transformStyle: "preserve-3d",
                }}
                className="relative"
              >
                <SpotlightCard
                  variant="sky"
                  radiusClass="rounded-[26px]"
                  innerRadiusClass="rounded-[24.5px]"
                >
                  {/* Morph Canvas: Identical Vertical Grid So Both Layers Align Pixel-for-Pixel! */}
                  <div className="relative">
                    {/* -----------------------------------------------------
                        BASE LAYER (Revealed Underneath): AFTER MOT7KM
                        ----------------------------------------------------- */}
                    <div className="p-5 sm:p-7 lg:p-8 relative">
                      {/* Ambient top glow inside After stage */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[420px] h-[180px]"
                        style={{
                          background:
                            "radial-gradient(ellipse 65% 70% at 50% 0%, rgba(56, 189, 248, 0.16) 0%, transparent 78%)",
                        }}
                      />

                      {/* Stage Header Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08] relative z-10 min-h-[56px]">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[linear-gradient(135deg,var(--brand-ocean),var(--brand-sky))] font-latin font-extrabold text-sm text-white shadow-[0_6px_18px_rgba(24,138,194,0.35)] shrink-0">
                            R
                          </span>
                          <div className="leading-tight">
                            <div className="flex items-center gap-2">
                              <span className="font-display font-bold text-sm sm:text-base text-white">
                                {isRtl ? "روستري كافيه" : "Roastery Cafe"}
                              </span>
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.10] text-[10px] font-medium text-[var(--color-success)]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
                                {isRtl ? "مفتوح الآن" : "Live"}
                              </span>
                            </div>
                            <LtrNumber className="text-[11px] text-[var(--text-muted)]">
                              menu.mot7km.store/roastery
                            </LtrNumber>
                          </div>
                        </div>

                        {/* Interactive Bulk +10% Glass Pill */}
                        <button
                          type="button"
                          onClick={() => setPriceBumped((prev) => !prev)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                            priceBumped
                              ? "bg-white/[0.10] hover:bg-white/[0.16] border border-white/[0.18] text-white"
                              : "bg-[var(--brand-ocean)]/30 hover:bg-[var(--brand-ocean)]/45 border border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                          }`}
                        >
                          {priceBumped ? (
                            <>
                              <RotateCcw size={12} aria-hidden="true" />
                              <span>{isRtl ? "تراجع (Undo)" : "Undo 24h"}</span>
                            </>
                          ) : (
                            <>
                              <Sparkles size={12} aria-hidden="true" />
                              <span>
                                {isRtl ? "عدّل الأسعار +10%" : "Bulk Edit +10%"}
                              </span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* 3 Illuminated Digital Dish Tiles */}
                      <div className="space-y-3 mb-5 relative z-10">
                        {MENU_ITEMS.map((item) => {
                          const price = priceBumped
                            ? item.bumpedPrice
                            : item.basePrice;
                          return (
                            <div
                              key={item.nameEn}
                              className="h-[72px] px-4 rounded-2xl bg-[#040813]/72 backdrop-blur-md border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-display font-bold text-sm sm:text-[15px] text-white truncate">
                                    {isRtl ? item.nameAr : item.nameEn}
                                  </span>
                                  <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] text-[var(--text-muted)] shrink-0">
                                    {isRtl ? item.catAr : item.catEn}
                                  </span>
                                </div>
                                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                                  {isRtl
                                    ? "متاح للطلب • تحديث لحظي"
                                    : "Available now • Instant sync"}
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                {priceBumped && (
                                  <span className="px-2 py-0.5 rounded-full bg-[var(--mot7km-glow)]/14 border border-[var(--mot7km-glow)]/28 text-[10.5px] font-bold text-[var(--sky-soft)]">
                                    <LtrNumber variant="display">+10%</LtrNumber>
                                  </span>
                                )}
                                <AnimatePresence mode="wait">
                                  <motion.span
                                    key={price}
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 4 }}
                                    transition={{ duration: 0.16 }}
                                    className="font-extrabold text-base text-[var(--sky-soft)]"
                                  >
                                    <LtrNumber variant="display">
                                      {price} {isRtl ? "ج.م" : "EGP"}
                                    </LtrNumber>
                                  </motion.span>
                                </AnimatePresence>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Digital Footer Bar */}
                      <div className="h-[52px] px-4 rounded-2xl bg-[var(--whatsapp-green)]/12 border border-[var(--whatsapp-green)]/30 flex items-center justify-between gap-3 relative z-10">
                        <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-[var(--color-whatsapp)]">
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>
                            {isRtl
                              ? "اطلب عبر واتساب مباشرة • 0% عمولة"
                              : "Direct WhatsApp Order • 0% Commission"}
                          </span>
                        </div>
                        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] shrink-0">
                          <Clock
                            size={12}
                            className="text-[var(--mot7km-glow)]"
                            aria-hidden="true"
                          />
                          {priceBumped
                            ? isRtl
                              ? "تقريب لأقرب 5 ج.م"
                              : "Rounded to 5 EGP"
                            : isRtl
                            ? "يفتح بدون تطبيق"
                            : "App-less QR"}
                        </span>
                      </div>
                    </div>

                    {/* -----------------------------------------------------
                        OVERLAY LAYER (Wiped Away by Scroll): BEFORE MOT7KM
                        ----------------------------------------------------- */}
                    <motion.div
                      style={{ clipPath: beforeClipPath }}
                      aria-hidden={isAfterDominant}
                      className="absolute inset-0 z-20 p-5 sm:p-7 lg:p-8 pointer-events-none select-none"
                    >
                      {/* Matte recessed background sealing the Before layer cleanly */}
                      <div
                        className="absolute inset-0 -z-10"
                        style={{
                          background:
                            "linear-gradient(180deg, #090E1C 0%, #060914 100%)",
                        }}
                      />

                      {/* Legacy Paper Header (Exact same height as After header) */}
                      <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-dashed border-white/[0.12] min-h-[56px]">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.10] text-[var(--rose-soft)] shrink-0">
                            <FileWarning size={17} aria-hidden="true" />
                          </span>
                          <div className="leading-tight">
                            <div className="font-display font-bold text-sm sm:text-base text-[var(--text-secondary)]">
                              {isRtl
                                ? "قائمة الأسعار المطبوعة"
                                : "Printed Paper Menu"}
                            </div>
                            <LtrNumber className="text-[11px] text-[var(--text-subtle)]">
                              PRINT #3 • menu_final_v4.pdf (18 MB)
                            </LtrNumber>
                          </div>
                        </div>

                        <span className="px-3 py-1 rounded-full bg-[var(--rose-pain)]/12 border border-[var(--rose-pain)]/25 text-[11px] font-semibold text-[var(--rose-soft)] shrink-0">
                          {isRtl ? "قبل متحكم" : "Before Mot7km"}
                        </span>
                      </div>

                      {/* 3 Legacy Sticker / Crossed-out Rows (Exact 72px pixel alignment!) */}
                      <div className="space-y-3 mb-5">
                        {MENU_ITEMS.map((item) => (
                          <div
                            key={item.nameEn}
                            className="h-[72px] px-4 rounded-2xl bg-[#040711]/90 border border-dashed border-white/[0.09] flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div
                                className={`font-display font-semibold text-sm sm:text-[15px] truncate ${
                                  "soldOutBefore" in item && item.soldOutBefore
                                    ? "line-through text-[var(--text-subtle)]"
                                    : "text-[var(--text-secondary)]"
                                }`}
                              >
                                {isRtl ? item.nameAr : item.nameEn}
                              </div>
                              <div className="text-[11px] text-[var(--text-subtle)] mt-0.5">
                                {"soldOutBefore" in item && item.soldOutBefore
                                  ? isRtl
                                    ? "مشطوب بالقلم على الورقة"
                                    : "Crossed out manually by pen"
                                  : isRtl
                                  ? "معدّل بستيكر سعر يدوي"
                                  : "Patched with manual price sticker"}
                              </div>
                            </div>

                            {"soldOutBefore" in item && item.soldOutBefore ? (
                              <span className="px-2.5 py-1 rounded-md bg-[var(--rose-pain)]/14 border border-[var(--rose-pain)]/30 text-xs font-bold text-[var(--rose-soft)] shrink-0">
                                {isRtl ? "خلص النهاردة" : "Sold out"}
                              </span>
                            ) : (
                              <div className="flex items-center gap-2 shrink-0">
                                {item.oldPrices.map((old) => (
                                  <LtrNumber
                                    key={old}
                                    variant="display"
                                    className="text-xs text-[var(--text-subtle)] line-through"
                                  >
                                    {old}
                                  </LtrNumber>
                                ))}
                                <span
                                  className={`inline-block px-2.5 py-1 rounded-[4px] text-xs font-extrabold shadow-md ${item.stickerClass}`}
                                >
                                  <LtrNumber variant="display">
                                    {item.basePrice} {isRtl ? "ج.م" : "EGP"}
                                  </LtrNumber>
                                </span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Legacy Footer Bar (Exact 52px alignment!) */}
                      <div className="h-[52px] px-4 rounded-2xl bg-[var(--rose-pain)]/[0.07] border border-[var(--rose-pain)]/20 flex items-center justify-between gap-3 text-xs text-[var(--rose-soft)]">
                        <span className="font-medium">
                          {isRtl
                            ? "طباعة متكررة + ملف PDF بطيء وزوم مزعج"
                            : "Recurring reprints + slow pinch-zoom PDF"}
                        </span>
                        <span className="hidden sm:inline font-semibold shrink-0">
                          {isRtl ? "بدون طلبات واتساب" : "Manual calls"}
                        </span>
                      </div>
                    </motion.div>

                    {/* -----------------------------------------------------
                        LUMINOUS SCROLL-DRIVEN MOT7KM SKY SCANLINE BEAM
                        ----------------------------------------------------- */}
                    <motion.div
                      aria-hidden="true"
                      style={{ top: beamTop, opacity: beamOpacity }}
                      className="pointer-events-none absolute inset-x-0 z-30 -translate-y-1/2"
                    >
                      {/* Soft cyan volumetric trail above & below beam */}
                      <div
                        className="absolute inset-x-0 -top-9 h-[72px]"
                        style={{
                          background:
                            "linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.18) 50%, transparent 100%)",
                        }}
                      />
                      {/* Razor-thin glowing laser line */}
                      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent shadow-[0_0_20px_rgba(56,189,248,0.95)]" />
                      {/* Minimal floating scanner pill */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-[#060C1B]/95 border border-[#7DD3FC]/55 shadow-[0_0_18px_rgba(56,189,248,0.45)] flex items-center gap-1.5">
                        <Sparkles size={10.5} className="text-[#7DD3FC]" />
                        <span className="font-latin text-[10px] font-bold tracking-wider text-white uppercase">
                          Mot7km AI
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Hairline Section Divider */}
      <div className="divider-hairline absolute bottom-0 inset-x-0" />
    </section>
  );
}
