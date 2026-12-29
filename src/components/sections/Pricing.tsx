"use client";

import { useRef, useState, useCallback, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import {
  Check,
  Crown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Copy,
} from "lucide-react";
import {
  BRAND,
  PRICING_PLANS,
  buildWhatsAppUrl,
  formatEgp,
} from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";
import RoiCalculator from "@/components/ui/RoiCalculator";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FoundingMetalCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.4 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ["-18%", "18%"]);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={cardRef}
      dir="ltr"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: "1000px" }}
      className="w-full max-w-[400px] mx-auto"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[1.586/1] w-full rounded-[20px] p-[1.5px] bg-[linear-gradient(135deg,rgba(243,217,139,0.72)_0%,rgba(255,255,255,0.22)_46%,rgba(212,175,55,0.62)_100%)] shadow-[0_28px_70px_rgba(2,6,23,0.9),0_0_40px_-14px_rgba(212,175,55,0.28)] select-none will-change-transform"
      >
        <div
          className="relative w-full h-full rounded-[18.5px] p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #0D162C 0%, #080E1E 48%, #0E1529 100%)",
          }}
        >
          {/* Subtle top-edge specular metal reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#F3D98B]/80 to-transparent"
          />

          {/* Interactive diagonal brushed gold metallic sheen */}
          <motion.div
            aria-hidden="true"
            style={{ x: sheenX }}
            className="pointer-events-none absolute -inset-y-8 -inset-x-12"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  "linear-gradient(118deg, transparent 34%, rgba(243,217,139,0.11) 47%, rgba(255,255,255,0.06) 51%, transparent 63%)",
              }}
            />
          </motion.div>

          {/* Subtle ambient gold vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 85% 15%, rgba(243,217,139,0.14) 0%, transparent 68%), radial-gradient(ellipse 55% 50% at 15% 90%, rgba(24,138,194,0.12) 0%, transparent 70%)",
            }}
          />

          {/* ROW 1: Brushed Gold EMV Chip (Left) + VIP Offer Header (Right) */}
          <div className="flex items-start justify-between gap-3 relative z-10">
            {/* Realistic Brushed Metallic EMV Chip */}
            <div className="w-11 h-8 rounded-[7px] bg-[linear-gradient(135deg,#F7E3A3_0%,#D4AF37_52%,#A68221_100%)] p-[1px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_4px_10px_rgba(0,0,0,0.45)] flex items-center justify-center">
              <div className="w-full h-full rounded-[6px] bg-[linear-gradient(145deg,#F3D98B_0%,#CFA335_55%,#B88C24_100%)] relative overflow-hidden flex items-center justify-center">
                <span className="w-5 h-3.5 rounded-[3px] border border-[#6E4F0E]/45 block" />
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#6E4F0E]/30" />
                <span className="absolute inset-y-0 left-1/3 w-px bg-[#6E4F0E]/25" />
                <span className="absolute inset-y-0 right-1/3 w-px bg-[#6E4F0E]/25" />
              </div>
            </div>

            <div className="text-right leading-tight">
              <div className="font-latin text-[11px] sm:text-xs font-extrabold tracking-[0.16em] text-[#F3D98B] uppercase">
                VIP FOUNDING OFFER
              </div>
              <div className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.1em] text-[var(--text-muted)] mt-1 uppercase">
                30% OFF + FREE MENU SETUP
              </div>
            </div>
          </div>

          {/* ROW 2: Signature FOUNDING 30 Wordmark + 01 / 30 Cohort Number */}
          <div className="flex items-baseline justify-between gap-3 relative z-10 my-auto py-2">
            <div className="font-latin font-extrabold text-[26px] sm:text-[31px] tracking-[0.04em] leading-none">
              <span className="text-white">FOUNDING </span>
              <span className="text-gradient-gold">30</span>
            </div>

            <span className="num-mono text-xs sm:text-sm font-semibold tracking-[0.18em] text-[var(--text-secondary)] shrink-0">
              01 / 30
            </span>
          </div>

          {/* ROW 3: Hairline Divider + MOT7KM EGYPT / PRIORITY COHORT */}
          <div className="pt-3 border-t border-white/[0.12] flex items-center justify-between gap-2 relative z-10">
            <span className="num-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              MOT7KM • EGYPT
            </span>
            <span className="num-mono text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-[#F3D98B] uppercase">
              PRIORITY COHORT
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function InstaPayBadge() {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] shrink-0">
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="24" height="24" rx="6" fill="#5B21B6" />
        <path d="M7 12.5L11.5 8L13.5 10L9 14.5L7 12.5Z" fill="#FFFFFF" />
        <path d="M10.5 14L15 9.5L17 11.5L12.5 16L10.5 14Z" fill="#F97316" />
      </svg>
      <span dir="ltr" className="font-latin text-xs font-bold text-white">
        InstaPay
      </span>
    </span>
  );
}

export default function Pricing() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const cardsRef = useRef<HTMLDivElement>(null);
  const [annual, setAnnual] = useState(false);
  const [copied, setCopied] = useState(false);

  // Unified synchronized scroll lift so all 3 cards stay perfectly level on one baseline
  const { scrollYProgress } = useScroll({
    target: cardsRef,
    offset: ["start end", "center 78%"],
  });
  const smoothEnter = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
  });

  const gridY = useTransform(
    smoothEnter,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, 0]
  );
  const gridOpacity = useTransform(
    smoothEnter,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.45, 0.9, 1]
  );

  const handlePlanClick = useCallback(
    (message: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(message, refCode);
      }
    },
    []
  );

  const handleCopyInstaPay = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRAND.instapayNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }, []);

  const foundingMessage = isRtl
    ? "أهلاً متحكم، عايز أحجز مكان في عرض Founding 30 (خصم 30% - 665 ج.م/شهر لباقة Pro Brand + تجهيز مجاني)"
    : "Hello Mot7km, I want to reserve a spot in Founding 30 (30% off - 665 EGP/mo for Pro Brand + free setup)";

  const isOnPricingPage = pathname === "/pricing";

  return (
    <section
      id="pricing"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      {/* Subtle Ambient Glow Behind Pricing Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[24%] left-1/2 -translate-x-1/2 w-[92%] max-w-[1040px] h-[500px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 50% 42%, rgba(24, 138, 194, 0.14) 0%, rgba(212, 175, 55, 0.06) 46%, transparent 76%)",
        }}
      />

      <ResponsiveContainer size="wide" className="relative z-10">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
            <LtrNumber className="text-[10.5px] font-bold text-[var(--founding-gold)]">
              05
            </LtrNumber>
            <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
            <Sparkles
              size={13}
              className="text-[var(--founding-gold)] shrink-0"
              aria-hidden="true"
            />
            <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
              {isRtl ? "الأسعار بالجنيه المصري" : "TRANSPARENT EGP PRICING"}
            </span>
          </div>

          <h2
            className={`font-display font-extrabold text-[clamp(1.65rem,3.1vw,2.65rem)] heading-metallic mb-3.5 ${
              isRtl
                ? "leading-[1.26] tracking-normal"
                : "leading-[1.12] tracking-[-0.025em]"
            }`}
          >
            {isRtl ? (
              <>
                باقات <span className="text-accent-sky">متحكم</span> الواضحة —{" "}
                <LtrNumber variant="display" className="font-extrabold">
                  0%
                </LtrNumber>{" "}
                عمولة على طلباتك
              </>
            ) : (
              <>
                Clear <span className="text-accent-sky">Mot7km</span> plans — 0%
                commission on your orders
              </>
            )}
          </h2>

          <p className="text-sm sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.7] max-w-[58ch] mx-auto mb-8">
            {isRtl
              ? "ابدأ بـ 14 يوم تجربة مجانية لباقة Pro بدون بطاقة • والسنوي = 10 شهور فقط (شهرين هدية)."
              : "Start with a 14-day free Pro Brand trial with no card • Annual billing = 10 months only (2 months free)."}
          </p>

          {/* Navbar-Matched Machined Glass Monthly / Annual Toggle */}
          <div
            className="inline-block rounded-full p-[1px] shadow-[0_12px_34px_rgba(2,6,23,0.6)]"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.03) 100%)",
            }}
          >
            <div
              role="group"
              aria-label={isRtl ? "دورة الدفع" : "Billing cycle"}
              className="inline-flex items-center gap-1 p-1.5 rounded-full backdrop-blur-2xl"
              style={{
                background:
                  "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
              }}
            >
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`relative px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  !annual
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                {!annual && (
                  <motion.span
                    layoutId="pricing-billing-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-inset ring-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                    }}
                  />
                )}
                <span className="relative z-10">
                  {isRtl ? "شهري" : "Monthly"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`relative inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  annual
                    ? "text-white"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                {annual && (
                  <motion.span
                    layoutId="pricing-billing-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-inset ring-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                    }}
                  />
                )}
                <span className="relative z-10">
                  {isRtl ? "سنوي" : "Annual"}
                </span>
                <span className="relative z-10 px-2 py-0.5 rounded-full bg-[var(--growth-teal)]/18 border border-[var(--growth-teal)]/35 text-[10.5px] font-bold text-[var(--teal-soft)]">
                  {isRtl ? "شهرين هدية" : "2 mo free"}
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* =========================================================
            3 PRECISION-ALIGNED COLOR-CODED OBSIDIAN PRICING CARDS
            (Slate Free · Sky Starter · Champagne Gold Pro Brand ★)
            ========================================================= */}
        <motion.div
          ref={cardsRef}
          style={{ y: gridY, opacity: gridOpacity }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 xl:gap-6 items-stretch mb-10 will-change-transform"
        >
          {PRICING_PLANS.map((plan) => {
            const isFree = plan.id === "free";
            const isStarter = plan.id === "starter";
            const isPro = plan.id === "pro";

            const displayedPrice = annual ? plan.annualEgp : plan.monthlyEgp;
            const unit = isFree
              ? isRtl
                ? "ج.م / للأبد"
                : "EGP / forever"
              : annual
              ? isRtl
                ? "ج.م / سنة"
                : "EGP / yr"
              : isRtl
              ? "ج.م / شهر"
              : "EGP / mo";

            const planMsg = isPro
              ? foundingMessage
              : isRtl
              ? `أهلاً متحكم، عايز أشترك في الباقة ${plan.nameAr} (${
                  isFree ? "مجاناً" : annual ? "سنوي" : "شهري"
                }) لمنيو مطعمي`
              : `Hello Mot7km, I want to start the ${plan.nameEn} (${
                  isFree ? "free" : annual ? "annual" : "monthly"
                }) plan`;

            const topGlowGradient = isPro
              ? "radial-gradient(ellipse 85% 42% at 50% -4%, rgba(212, 175, 55, 0.16) 0%, transparent 72%)"
              : isStarter
              ? "radial-gradient(ellipse 85% 42% at 50% -4%, rgba(24, 138, 194, 0.18) 0%, transparent 72%)"
              : "radial-gradient(ellipse 80% 38% at 50% -4%, rgba(255, 255, 255, 0.05) 0%, transparent 70%)";

            const topCornerBadge = isStarter
              ? annual
                ? isRtl
                  ? "وفر 1,180 ج.م"
                  : "Save 1,180 EGP"
                : isRtl
                ? "5,900/سنة"
                : "5,900/yr"
              : isRtl
              ? plan.badgeAr
              : plan.badgeEn;

            return (
              <SpotlightCard
                key={plan.id}
                variant={isPro ? "gold" : isStarter ? "sky" : "default"}
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                topGlowGradient={topGlowGradient}
                className="flex transition-transform duration-250 hover:-translate-y-1"
                innerClassName="p-6 sm:p-7 flex flex-col"
              >

                {/* ROW 1 (Fixed height h-7): Latin Eyebrow + Corner Pill (Never squeezes Title!) */}
                <div className="flex items-center justify-between gap-2 h-7 mb-2.5 relative z-10">
                  <span
                    dir="ltr"
                    className={`font-latin text-xs font-extrabold tracking-[0.12em] uppercase inline-block [unicode-bidi:isolate] ${
                      isPro
                        ? "text-[#F3D98B]"
                        : isStarter
                        ? "text-[#38BDF8]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {plan.eyebrow}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 ${
                      isPro
                        ? "bg-[#F3D98B] text-[#050914] shadow-[0_6px_18px_rgba(212,175,55,0.32)]"
                        : isStarter
                        ? "bg-[#38BDF8]/14 border border-[#38BDF8]/35 text-[#7DD3FC]"
                        : "bg-white/[0.06] border border-white/[0.12] text-[var(--text-secondary)]"
                    }`}
                  >
                    {topCornerBadge}
                  </span>
                </div>

                {/* ROW 2 (Full-width Title — Guaranteed Same Height Across All 3 Cards) */}
                <h3 className="font-display font-extrabold text-[22px] sm:text-2xl text-white leading-tight min-h-[34px] flex flex-wrap items-baseline gap-1.5 mb-5 relative z-10">
                  <span>{isRtl ? plan.nameAr : plan.nameEn}</span>
                  {"diffPerDayEgp" in plan && (
                    <span className="text-xs font-bold text-[#F3D98B] whitespace-nowrap">
                      {isRtl ? (
                        <>
                          (فرق{" "}
                          <LtrNumber variant="display">
                            {plan.diffPerDayEgp}
                          </LtrNumber>{" "}
                          ج.م/يوم!)
                        </>
                      ) : (
                        <>
                          (+<LtrNumber variant="display">{plan.diffPerDayEgp}</LtrNumber>{" "}
                          EGP/day!)
                        </>
                      )}
                    </span>
                  )}
                </h3>

                {/* ROW 3 (Big Price Baseline — Pixel-Aligned Horizontally Across All 3 Cards!) */}
                <div className="flex items-baseline justify-between gap-2 mb-7 relative z-10">
                  <div className="flex items-baseline gap-2">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={displayedPrice}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      >
                        <LtrNumber
                          variant="display"
                          className={`font-extrabold text-[42px] sm:text-[46px] leading-none tracking-[-0.025em] ${
                            isPro
                              ? "text-[#F3D98B]"
                              : isStarter
                              ? "text-[#38BDF8]"
                              : "text-white"
                          }`}
                        >
                          {formatEgp(displayedPrice)}
                        </LtrNumber>
                      </motion.div>
                    </AnimatePresence>
                    <span className="text-sm font-medium text-[var(--text-muted)]">
                      {unit}
                    </span>
                  </div>

                  {isPro && (
                    <span className="text-xs font-semibold text-[#F3D98B]/90 whitespace-nowrap">
                      {annual ? (
                        isRtl ? (
                          <>
                            وفر{" "}
                            <LtrNumber variant="display">1,900</LtrNumber> ج.م
                          </>
                        ) : (
                          <>
                            Save <LtrNumber variant="display">1,900</LtrNumber>
                          </>
                        )
                      ) : isRtl ? (
                        <>
                          <LtrNumber variant="display">9,500</LtrNumber> ج.م
                          سنوياً
                        </>
                      ) : (
                        <>
                          <LtrNumber variant="display">9,500</LtrNumber> / yr
                        </>
                      )}
                    </span>
                  )}
                </div>

                {/* ROW 4: Crisp Feature Checklist (No harsh middle divider, generous spacing) */}
                <ul className="space-y-3 mb-8 flex-1 relative z-10">
                  {(isRtl ? plan.featuresAr : plan.featuresEn).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[13.5px] sm:text-sm text-[var(--text-primary)]/90 leading-relaxed"
                    >
                      <Check
                        size={15.5}
                        aria-hidden="true"
                        className={`mt-1 shrink-0 ${
                          isPro
                            ? "text-[#F3D98B]"
                            : isStarter
                            ? "text-[#38BDF8]"
                            : "text-[var(--text-muted)]"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* ROW 5: Clean Single-Line Full-Width Rounded-XL Action Button */}
                <a
                  href={buildWhatsAppUrl(planMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handlePlanClick(planMsg)}
                  className={`w-full h-[46px] px-4 rounded-xl font-display font-bold text-xs sm:text-[13.5px] inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 active:scale-[0.98] relative z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                    isPro
                      ? "btn-shimmer bg-[linear-gradient(135deg,#E5C158_0%,#F3D98B_100%)] hover:brightness-105 text-[#050914] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-8px_rgba(212,175,55,0.45)]"
                      : isStarter
                      ? "btn-shimmer bg-[linear-gradient(135deg,#0D5A8A_0%,#188AC2_100%)] hover:brightness-110 text-white border border-[#38BDF8]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-8px_rgba(24,138,194,0.48)]"
                      : "bg-white/[0.10] hover:bg-white/[0.16] text-white border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                  }`}
                >
                  {isPro
                    ? isRtl
                      ? "عرض Founding 30 — 665 ج.م/شهر"
                      : "Founding 30 — 665 EGP/mo"
                    : isStarter
                    ? isRtl
                      ? "جرّب 14 يوم مجاناً"
                      : "Try 14 Days Free"
                    : isRtl
                    ? "ابدأ مجاناً"
                    : "Start Free"}
                </a>
              </SpotlightCard>
            );
          })}
        </motion.div>

        {/* Interactive Zero-Commission ROI Savings Calculator (Stripe / Shopify Conversion Anchor) */}
        <RoiCalculator />

        {/* =========================================================
            FOUNDING 30 VIP LAUNCH PASS — Native Bilingual Metallic Glass Banner
            ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mb-6"
        >
          <SpotlightCard
            variant="gold"
            radiusClass="rounded-[26px]"
            innerRadiusClass="rounded-[24.5px]"
            topGlowGradient="radial-gradient(ellipse 68% 75% at 50% -10%, rgba(212, 175, 55, 0.14) 0%, transparent 74%)"
            innerClassName="p-6 sm:p-8 lg:p-10"
          >

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
              <div className="lg:col-span-7 text-center lg:text-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--founding-gold-deep)]/16 border border-[var(--founding-gold)]/38 mb-4">
                  <Crown
                    size={13}
                    className="text-[var(--founding-gold)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="eyebrow-latin text-[11px] font-bold text-[var(--founding-gold)]">
                    <span
                      dir="ltr"
                      className="inline-block [unicode-bidi:isolate]"
                    >
                      FOUNDING 30
                    </span>{" "}
                    • {isRtl ? "عرض الإطلاق الحصري" : "VIP LAUNCH OFFER"}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-snug mb-3">
                  {isRtl ? (
                    <>
                      خصم{" "}
                      <LtrNumber
                        variant="display"
                        className="text-gradient-gold"
                      >
                        30%
                      </LtrNumber>{" "}
                      ثابت لأول{" "}
                      <LtrNumber variant="display">30</LtrNumber> مطعم وكافيه
                    </>
                  ) : (
                    <>
                      Locked{" "}
                      <LtrNumber
                        variant="display"
                        className="text-gradient-gold"
                      >
                        30%
                      </LtrNumber>{" "}
                      off for the first{" "}
                      <LtrNumber variant="display">30</LtrNumber> venues
                    </>
                  )}
                </h3>

                <p className="text-sm sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.7] mb-6 max-w-[50ch] mx-auto lg:mx-0">
                  {isRtl ? (
                    <>
                      احصل على باقة{" "}
                      <span
                        dir="ltr"
                        className="font-latin font-semibold text-white inline-block [unicode-bidi:isolate]"
                      >
                        Pro Brand
                      </span>{" "}
                      بسعر{" "}
                      <LtrNumber
                        variant="display"
                        className="font-extrabold text-[var(--founding-gold)]"
                      >
                        665
                      </LtrNumber>{" "}
                      ج.م/شهر بدلاً من{" "}
                      <LtrNumber
                        variant="display"
                        className="line-through text-[var(--text-subtle)]"
                      >
                        950
                      </LtrNumber>{" "}
                      ج.م مع تجهيز منيو مطعمك بالكامل مجاناً وتجربة 14 يوم.
                    </>
                  ) : (
                    <>
                      Lock in{" "}
                      <strong className="text-white">Pro Brand</strong> at{" "}
                      <LtrNumber
                        variant="display"
                        className="font-extrabold text-[var(--founding-gold)]"
                      >
                        665
                      </LtrNumber>{" "}
                      EGP/mo instead of{" "}
                      <LtrNumber
                        variant="display"
                        className="line-through text-[var(--text-subtle)]"
                      >
                        950
                      </LtrNumber>{" "}
                      EGP, plus free done-for-you onboarding and a 14-day free
                      trial.
                    </>
                  )}
                </p>

                <a
                  href={buildWhatsAppUrl(foundingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handlePlanClick(foundingMessage)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 rounded-xl btn-vip-gold font-display font-bold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--founding-gold)]"
                >
                  <span>
                    {isRtl
                      ? "احجز مكانك في Founding 30"
                      : "Claim Your Founding 30 Spot"}
                  </span>
                  <ArrowRight
                    size={15}
                    className="rtl:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Interactive 3D Metallic VIP Card (EMV Gold Chip + FOUNDING 30 + 01 / 30) */}
              <div className="lg:col-span-5 flex justify-center">
                <FoundingMetalCard />
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Frosted Glass InstaPay Manual Payment Strip */}
        <div className="glass-bezel rounded-2xl max-w-5xl mx-auto">
          <div className="glass-obsidian rounded-[15px] px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <InstaPayBadge />

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                <ShieldCheck
                  size={15}
                  className="text-[var(--teal-soft)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {isRtl ? "تحويل يدوي آمن عبر" : "Manual transfer via"}{" "}
                  <strong className="text-white">InstaPay:</strong>{" "}
                  <LtrNumber className="font-bold text-white">
                    {BRAND.instapayNumber}
                  </LtrNumber>
                </span>

                <button
                  type="button"
                  onClick={handleCopyInstaPay}
                  aria-label={
                    isRtl ? "نسخ رقم إنستاباي" : "Copy InstaPay number"
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.12] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        size={12}
                        className="text-[var(--teal-soft)]"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--teal-soft)]">
                        {isRtl ? "تم النسخ" : "Copied"}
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
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-[13px] text-[var(--text-muted)] shrink-0">
              <Clock
                size={14}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span>
                {isRtl ? (
                  <>
                    التفعيل خلال{" "}
                    <LtrNumber
                      variant="display"
                      className="text-white font-semibold"
                    >
                      15–30
                    </LtrNumber>{" "}
                    دقيقة
                  </>
                ) : (
                  <>
                    Activation in{" "}
                    <LtrNumber
                      variant="display"
                      className="text-white font-semibold"
                    >
                      15–30
                    </LtrNumber>{" "}
                    min
                  </>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Link to /pricing (Luxury Restraint — avoids redundant heavy box) */}
        {!isOnPricingPage && (
          <div className="mt-9 flex justify-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.10] hover:border-[#38BDF8]/40 text-xs sm:text-sm font-display font-semibold text-[var(--sky-soft)] hover:text-white transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
            >
              <span>
                {isRtl
                  ? "استعرض صفحة الأسعار الكاملة ومقارنة الفروع"
                  : "View full pricing page & branch comparison"}
              </span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0"
              />
            </Link>
          </div>
        )}
      </ResponsiveContainer>

      {/* Hairline Section Divider */}
      <div className="divider-hairline absolute bottom-0 inset-x-0" />
    </section>
  );
}
