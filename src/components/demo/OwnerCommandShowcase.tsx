"use client";

import { useState, useCallback, type MouseEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  EyeOff,
  LayoutDashboard,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const OWNER_SCENARIOS = [
  {
    id: "bulk",
    num: "01",
    icon: SlidersHorizontal,
    titleAr: "تعديل أسعار جماعي مع Undo 24h",
    titleEn: "Bulk Price Editor with 24h Undo",
    descAr:
      "ارفع أو خفّض أسعار قسم كامل بنسبة أو قيمة مع تقريب تلقائي لأقرب 5 ج.م، ولو حبيت ترجع في قرارك بضغطة واحدة خلال 24 ساعة.",
    descEn:
      "Adjust an entire category by percentage or fixed amount with auto-rounding, plus safe one-click 24-hour Undo.",
    badgeAr: "+10% قسم القهوة • تقريب 5 ج.م",
    badgeEn: "+10% Coffee • Round to 5 EGP",
    statusAr: "تراجع متاح خلال 24 ساعة",
    statusEn: "24h instant rollback active",
    statusIcon: RotateCcw,
    accent: "text-[var(--sky-soft)]",
  },
  {
    id: "hide",
    num: "02",
    icon: EyeOff,
    titleAr: "إخفاء الأصناف المنتهية من المطبخ فوراً",
    titleEn: "Hide Sold-Out Dishes in Real Time",
    descAr:
      "لو صنف خلص في وسط الزحمة، اقفله من تطبيق المالك على موبايلك — بيختفي من كل ترابيزات الـ QR في أقل من ثانية بدون إحراج مع العميل.",
    descEn:
      "Out of an ingredient during dinner rush? Toggle it off from your mobile app and every table QR updates in under a second.",
    badgeAr: "كرواسون لوز محمّص — غير متاح مؤقتاً",
    badgeEn: "Almond Croissant — Temporarily hidden",
    statusAr: "مزامنة لحظية على كل الترابيزات",
    statusEn: "Synced live across all tables",
    statusIcon: CheckCircle2,
    accent: "text-[var(--teal-soft)]",
  },
  {
    id: "schedule",
    num: "03",
    icon: CalendarClock,
    titleAr: "جدولة عروض Happy Hour ورمضان تلقائياً",
    titleEn: "Scheduled Happy Hour & Ramadan Promos",
    descAr:
      "حدّد وقت ظهور عروض الفطار أو السحور أو Happy Hour مرة واحدة — المنيو بيعرض البانر تلقائياً في الميعاد ويشيله لما يخلص.",
    descEn:
      "Schedule Iftar, Suhoor, or Happy Hour banners once — your storefront activates and hides offers automatically on Cairo time.",
    badgeAr: "عرض Happy Hour • 4:00 م – 8:00 م",
    badgeEn: "Happy Hour • 4:00 PM – 8:00 PM",
    statusAr: "مجدول تلقائياً بتوقيت القاهرة",
    statusEn: "Auto-scheduled on Cairo time",
    statusIcon: Sparkles,
    accent: "text-[var(--founding-gold)]",
  },
] as const;

export default function OwnerCommandShowcase({ isRtl }: { isRtl: boolean }) {
  const [activeId, setActiveId] =
    useState<(typeof OWNER_SCENARIOS)[number]["id"]>("bulk");

  const activeScenario =
    OWNER_SCENARIOS.find((s) => s.id === activeId) ?? OWNER_SCENARIOS[0];
  const StatusIcon = activeScenario.statusIcon;

  const trialMsg = isRtl
    ? "أهلاً متحكم، عايز أجرب لوحة التحكم وتطبيق المالك 14 يوم مجاناً"
    : "Hello Mot7km, I want to try the Owner Dashboard and mobile app free for 14 days";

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
    <section
      id="owner-experience"
      className="relative py-16 sm:py-24 overflow-x-clip scroll-mt-24"
    >
      <ResponsiveContainer size="wide">
        {/* Start-Aligned Editorial Header (Alternating Rhythm per DESIGN.md) */}
        <div className="max-w-3xl mb-8 sm:mb-11 text-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] mb-4">
            <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
              02
            </LtrNumber>
            <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
            <LayoutDashboard
              size={13}
              className="text-[var(--mot7km-glow)] shrink-0"
              aria-hidden="true"
            />
            <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
              {isRtl ? "مركز تحكم المالك" : "OWNER COMMAND CENTER"}
            </span>
          </div>

          <h2
            className={`font-display font-extrabold text-[clamp(1.6rem,3vw,2.55rem)] heading-metallic text-balance mb-3 ${
              isRtl
                ? "leading-[1.24] tracking-normal"
                : "leading-[1.12] tracking-[-0.025em]"
            }`}
          >
            {isRtl ? (
              <>
                ومن ناحية المالك:{" "}
                <span className="text-accent-sky">تحكّم لحظي</span> في كل فرع
                وصنف
              </>
            ) : (
              <>
                Behind the menu:{" "}
                <span className="text-accent-sky">instant owner control</span>{" "}
                from web or mobile
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[56ch]">
            {isRtl
              ? "اللي شفته فوق هو تجربة العميل — وهنا شغلك أنت كمالك مطعم: أي تعديل في الأسعار أو الأصناف أو العروض بينعكس على كل الـ QR فوراً بدون إعادة طباعة."
              : "Above is what your guests see — here is how you run operations: every price, item, or promo update reflects across every table QR immediately."}
          </p>
        </div>

        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[28px]"
          innerRadiusClass="rounded-[26.5px]"
          innerClassName="p-5 sm:p-8 lg:p-10"
          topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -10%, rgba(24, 138, 194, 0.22) 0%, transparent 74%)"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center">
            {/* Start Column: Interactive 3-Scenario Selector + CTAs (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div
                role="tablist"
                aria-label={
                  isRtl ? "سيناريوهات تحكم المالك" : "Owner control scenarios"
                }
                className="space-y-2.5"
              >
                {OWNER_SCENARIOS.map((scenario) => {
                  const Icon = scenario.icon;
                  const active = scenario.id === activeId;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveId(scenario.id)}
                      className={`relative w-full text-start p-4 rounded-2xl border transition-colors cursor-pointer ${
                        active
                          ? "border-[#38BDF8]/55 bg-[#040813]/90"
                          : "border-white/[0.08] bg-[#040813]/55 hover:bg-white/[0.04] hover:border-white/[0.16]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="demo-owner-scenario-beam"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="pointer-events-none absolute inset-y-3 start-0 w-[3px] rounded-full bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                        />
                      )}

                      <div className="flex items-start gap-3">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                            active
                              ? "bg-[var(--brand-ocean)]/32 border-[#38BDF8]/45 text-[#7DD3FC]"
                              : "bg-white/[0.04] border-white/[0.10] text-[var(--text-muted)]"
                          }`}
                        >
                          <Icon size={16} aria-hidden="true" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display font-bold text-sm text-white">
                              {isRtl ? scenario.titleAr : scenario.titleEn}
                            </span>
                            <LtrNumber className="text-[10.5px] font-bold text-[var(--text-muted)] shrink-0">
                              {scenario.num}
                            </LtrNumber>
                          </div>

                          <p className="text-xs text-[var(--text-secondary)] leading-[1.68] mt-1.5">
                            {isRtl ? scenario.descAr : scenario.descEn}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                <a
                  href={BRAND.adminDomain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs sm:text-sm whitespace-nowrap"
                >
                  <span>
                    {isRtl ? "افتح لوحة التحكم" : "Open Owner Dashboard"}
                  </span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl(trialMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleTrialClick}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl btn-secondary font-display font-semibold text-xs sm:text-sm whitespace-nowrap"
                >
                  <span>
                    {isRtl ? "جرّب 14 يوم مجاناً" : "Try 14 Days Free"}
                  </span>
                </a>
              </div>
            </div>

            {/* End Column: Official Web Dashboard + Mobile App Horizon Stage (7 cols) */}
            <div className="lg:col-span-7 relative flex flex-col items-center">
              {/* Contextual Live Action Callout Synced to Active Scenario */}
              <div className="w-full max-w-xl mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScenario.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="rounded-xl bg-[#040813]/88 border border-white/[0.12] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-[0_12px_32px_rgba(2,6,23,0.65)]"
                  >
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-white">
                      <span
                        className="w-2 h-2 rounded-full bg-[var(--teal-soft)] animate-pulse shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {isRtl ? activeScenario.badgeAr : activeScenario.badgeEn}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${activeScenario.accent}`}
                    >
                      <StatusIcon size={12.5} aria-hidden="true" />
                      <span>
                        {isRtl
                          ? activeScenario.statusAr
                          : activeScenario.statusEn}
                      </span>
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Layered Dashboard + Owner App Mockups */}
              <div className="relative w-full pb-6 sm:pb-8">
                <div className="relative z-10 w-[94%] sm:w-[88%] mx-auto">
                  <Image
                    src="/hero-admin-dashboard.webp"
                    alt={
                      isRtl
                        ? "لوحة تحكم متحكم لإدارة منيو مطعمك والأسعار والعروض"
                        : "Mot7km cloud owner dashboard for menus, prices, and promos"
                    }
                    width={1280}
                    height={800}
                    sizes="(max-width: 1023px) 94vw, 52vw"
                    className="w-full h-auto drop-shadow-[0_30px_64px_rgba(2,6,23,0.92)]"
                  />
                </div>

                <div className="hidden sm:block absolute bottom-1 end-2 w-[25%] max-w-[10.5rem] z-20">
                  <Image
                    src="/templates/app-dashboard.webp"
                    alt={
                      isRtl
                        ? "تطبيق مالك المطعم على الموبايل"
                        : "Mot7km owner mobile app"
                    }
                    width={600}
                    height={1200}
                    sizes="168px"
                    className="w-full h-auto drop-shadow-[0_26px_52px_rgba(2,6,23,0.95)]"
                  />
                </div>

                {/* Luminous Horizon Floor Beam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none h-px w-[86%] mx-auto mt-4 bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent shadow-[0_0_18px_rgba(56,189,248,0.5)]"
                />
              </div>
            </div>
          </div>
        </SpotlightCard>
      </ResponsiveContainer>

      <ScrollHorizonDivider variant="gold" />
    </section>
  );
}
