"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  ALL_CHAPTERS,
  EASE_OUT_EXPO,
  FeaturesBottomCta,
  FeaturesHeader,
  renderStageWidget,
} from "./shared";

/**
 * Mobile Features (< 768px — iPhone 7 tuned).
 * Clean single interactive studio with horizontal pill tabs (01-06, >= 44px tap targets)
 * and Prev/Next thumb controls instead of two long sticky scroll acts.
 */
export default function FeaturesMobile() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const isOnFeaturesPage = usePathname() === "/features";
  const [activeIndex, setActiveIndex] = useState(0);

  const activeChapter = ALL_CHAPTERS[activeIndex] ?? ALL_CHAPTERS[0];
  const ActiveIcon = activeChapter.icon;

  return (
    <section
      id="features"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 sm:py-20 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="default">
        <FeaturesHeader isRtl={isRtl} />

        {/* Horizontal Snap-Scroll Pill Selector */}
        <div className="-mx-4 mob-lg:-mx-5 px-4 mob-lg:px-5 mb-5 overflow-x-auto hide-scrollbar">
          <div className="inline-flex items-center gap-2 pb-1">
            {ALL_CHAPTERS.map((ch, idx) => {
              const Icon = ch.icon;
              const selected = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selected
                      ? "bg-white/[0.12] text-white border border-[var(--mot7km-glow)]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      : "bg-white/[0.035] text-[var(--text-muted)] border border-white/[0.09]"
                  }`}
                >
                  <LtrNumber
                    className={`text-[10px] font-bold ${
                      selected ? "text-[var(--sky-soft)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {ch.num}
                  </LtrNumber>
                  <Icon
                    size={13.5}
                    className={
                      selected ? "text-[var(--mot7km-glow)]" : "text-[var(--text-muted)]"
                    }
                    aria-hidden="true"
                  />
                  <span>{isRtl ? ch.shortAr : ch.shortEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Focused Interactive Studio Card */}
        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[22px]"
          innerRadiusClass="rounded-[20.5px]"
          topGlowGradient="radial-gradient(ellipse 65% 40% at 50% -6%, rgba(56, 189, 248, 0.16) 0%, transparent 78%)"
        >
          <div className="flex items-center justify-between gap-2.5 px-4 py-3 border-b border-white/[0.08] bg-white/[0.015]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--brand-ocean)]/25 border border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] shrink-0">
                <ActiveIcon size={15} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-display font-bold text-white truncate">
                  {isRtl ? activeChapter.titleAr : activeChapter.titleEn}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">
                  {isRtl ? activeChapter.badgeAr : activeChapter.badgeEn}
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + ALL_CHAPTERS.length) % ALL_CHAPTERS.length)
                }
                aria-label={isRtl ? "السابق" : "Previous"}
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-[var(--text-secondary)] active:bg-white/[0.12] cursor-pointer"
              >
                {isRtl ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % ALL_CHAPTERS.length)
                }
                aria-label={isRtl ? "التالي" : "Next"}
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-[var(--text-secondary)] active:bg-white/[0.12] cursor-pointer"
              >
                {isRtl ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
              </button>
            </div>
          </div>

          <div className="p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              >
                {renderStageWidget(activeChapter.id, isRtl)}
              </motion.div>
            </AnimatePresence>

            <p className="mt-4 pt-3.5 border-t border-white/[0.07] text-[13px] text-[var(--text-secondary)] leading-relaxed">
              {isRtl ? activeChapter.descAr : activeChapter.descEn}
            </p>
          </div>

          <div className="px-4 py-2 border-t border-white/[0.07] bg-white/[0.015] flex items-center justify-between">
            <div className="flex items-center">
              {ALL_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={isRtl ? ch.titleAr : ch.titleEn}
                  className="min-w-[28px] min-h-[28px] inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-6 bg-[var(--mot7km-glow)]"
                        : "w-1.5 bg-white/[0.28]"
                    }`}
                  />
                </button>
              ))}
            </div>
            <LtrNumber className="text-[11px] font-medium text-[var(--text-muted)]">
              {activeChapter.num} / 06
            </LtrNumber>
          </div>
        </SpotlightCard>

        <FeaturesBottomCta isRtl={isRtl} isOnFeaturesPage={isOnFeaturesPage} />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
