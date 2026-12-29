"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Calculator, TrendingUp, Sparkles } from "lucide-react";
import { formatEgp } from "@/lib/constants";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";

const TICKET_PRESETS = [150, 220, 300, 400] as const;
const AVG_COMMISSION_RATE = 0.18;
const PRO_MONTHLY_EGP = 950;

export default function RoiCalculator() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [ordersPerDay, setOrdersPerDay] = useState(20);
  const [avgTicket, setAvgTicket] = useState<number>(220);

  const dailySavings = Math.round(ordersPerDay * avgTicket * AVG_COMMISSION_RATE);
  const monthlySavings = dailySavings * 30;
  const annualSavings = monthlySavings * 12;
  const paybackDays = Math.max(1, Math.ceil(PRO_MONTHLY_EGP / Math.max(1, dailySavings)));

  const sliderPct = ((ordersPerDay - 5) / (100 - 5)) * 100;

  return (
    <SpotlightCard
      variant="sky"
      radiusClass="rounded-[24px]"
      innerRadiusClass="rounded-[22.5px]"
      topGlowGradient="radial-gradient(ellipse 68% 55% at 50% -10%, rgba(24, 138, 194, 0.18) 0%, transparent 74%)"
      className="mb-8"
      innerClassName="p-6 sm:p-8"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/30 text-[11px] font-bold text-[#7DD3FC] mb-3">
              <Calculator size={12.5} aria-hidden="true" />
              <span>
                {isRtl
                  ? "حاسبة توفير عمولات الطلبات"
                  : "ZERO-COMMISSION ROI CALCULATOR"}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white leading-snug">
              {isRtl ? (
                <>
                  احسب كام هتوفر شهرياً مع{" "}
                  <span className="text-accent-sky">طلبات واتساب 0% عمولة</span>
                </>
              ) : (
                <>
                  See how much you keep with{" "}
                  <span className="text-accent-sky">0% WhatsApp orders</span>
                </>
              )}
            </h3>
          </div>

          {/* Orders/Day Slider */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <label
                htmlFor="roi-orders-slider"
                className="font-medium text-[var(--text-secondary)]"
              >
                {isRtl
                  ? "متوسط طلباتك المباشرة يومياً"
                  : "Average direct orders per day"}
              </label>
              <span className="px-3 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.12] font-bold text-white">
                <LtrNumber variant="display" className="text-[var(--sky-soft)]">
                  {ordersPerDay}
                </LtrNumber>{" "}
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  {isRtl ? "طلب / يوم" : "orders / day"}
                </span>
              </span>
            </div>

            <div className="relative flex items-center py-1">
              <input
                id="roi-orders-slider"
                type="range"
                min={5}
                max={100}
                step={5}
                value={ordersPerDay}
                onChange={(e) => setOrdersPerDay(Number(e.target.value))}
                dir="ltr"
                className="roi-slider w-full h-2 rounded-full appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                style={{
                  background: `linear-gradient(90deg, #106BA3 0%, #38BDF8 ${sliderPct}%, rgba(255,255,255,0.10) ${sliderPct}%)`,
                }}
              />
            </div>

            <div
              dir="ltr"
              className="flex items-center justify-between text-[10.5px] num-mono text-[var(--text-subtle)]"
            >
              <span>5</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
          </div>

          {/* Average Ticket Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs sm:text-[13px] font-medium text-[var(--text-secondary)]">
              {isRtl ? "متوسط قيمة الأوردر:" : "Average order value:"}
            </span>

            <div className="inline-flex items-center gap-1.5 flex-wrap">
              {TICKET_PRESETS.map((ticket) => {
                const active = avgTicket === ticket;
                return (
                  <button
                    key={ticket}
                    type="button"
                    onClick={() => setAvgTicket(ticket)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--brand-ocean)]/45 border border-[#38BDF8]/50 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        : "bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-[var(--text-muted)] hover:text-white"
                    }`}
                  >
                    <LtrNumber variant="display">
                      {ticket} {isRtl ? "ج.م" : "EGP"}
                    </LtrNumber>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Savings Result Card (5 cols) */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-[#040813]/82 border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--teal-soft)]">
                <TrendingUp size={14} aria-hidden="true" />
                {isRtl ? "توفيرك الشهري التقديري" : "Est. monthly savings"}
              </span>
              <span className="text-[10.5px] text-[var(--text-subtle)]">
                {isRtl ? "عند عمولة 18%" : "at 18% avg fee"}
              </span>
            </div>

            {/* Animated Monthly Savings Figure */}
            <div className="flex items-baseline gap-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={monthlySavings}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                >
                  <LtrNumber
                    variant="display"
                    className="text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.02em] leading-none"
                  >
                    {formatEgp(monthlySavings)}
                  </LtrNumber>
                </motion.div>
              </AnimatePresence>
              <span className="text-sm font-semibold text-[var(--sky-soft)]">
                {isRtl ? "ج.م / شهر" : "EGP / mo"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.08] text-xs">
              <span className="text-[var(--text-muted)]">
                {isRtl ? "التوفير السنوي:" : "Annual savings:"}
              </span>
              <LtrNumber
                variant="display"
                className="font-bold text-[var(--teal-soft)]"
              >
                {formatEgp(annualSavings)} {isRtl ? "ج.م / سنة" : "EGP / yr"}
              </LtrNumber>
            </div>

            {/* Payback Anchor Pill */}
            <div className="px-3.5 py-2.5 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/25 flex items-center gap-2 text-xs text-[var(--text-primary)]">
              <Sparkles
                size={14}
                className="text-[#38BDF8] shrink-0"
                aria-hidden="true"
              />
              <span>
                {isRtl ? (
                  <>
                    اشتراك{" "}
                    <span
                      dir="ltr"
                      className="font-latin font-bold inline-block [unicode-bidi:isolate]"
                    >
                      Pro Brand
                    </span>{" "}
                    بيرجع تمنه من توفير{" "}
                    <strong className="text-[#7DD3FC]">
                      {paybackDays === 1
                        ? "يوم واحد بس"
                        : paybackDays === 2
                        ? "يومين بس"
                        : `${paybackDays} أيام بس`}
                    </strong>
                    !
                  </>
                ) : (
                  <>
                    <strong>Pro Brand</strong> pays for itself in just{" "}
                    <strong className="text-[#7DD3FC]">
                      {paybackDays} {paybackDays === 1 ? "day" : "days"}
                    </strong>
                    !
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
