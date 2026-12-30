"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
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
 * Tablet Features (768px – 1023px).
 * Clean 2-column card selector grid directly synced with a spacious interactive preview studio.
 */
export default function FeaturesTablet() {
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
      className="relative py-20 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="default">
        <FeaturesHeader isRtl={isRtl} />

        {/* 2x3 Touch-Friendly Selector Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {ALL_CHAPTERS.map((ch, idx) => {
            const Icon = ch.icon;
            const active = idx === activeIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-start p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? "bg-[linear-gradient(180deg,rgba(13,22,42,0.92)_0%,rgba(7,11,22,0.96)_100%)] border-[#38BDF8]/50 shadow-[inset_0_1px_0_rgba(125,211,252,0.24)]"
                    : "bg-white/[0.025] border-white/[0.08] active:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[var(--brand-ocean)]/28 border-[var(--mot7km-glow)]/45 text-[var(--sky-soft)]"
                        : "bg-white/[0.04] border-white/[0.08] text-[var(--text-muted)]"
                    }`}
                  >
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  <LtrNumber
                    className={`text-[11px] font-bold ${
                      active ? "text-[var(--sky-soft)]" : "text-[var(--text-subtle)]"
                    }`}
                  >
                    {ch.num}
                  </LtrNumber>
                  <span className="ms-auto text-[10.5px] font-semibold text-[var(--text-muted)]">
                    {isRtl ? ch.badgeAr : ch.badgeEn}
                  </span>
                </div>
                <div className="font-display font-bold text-sm text-white truncate">
                  {isRtl ? ch.titleAr : ch.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Frosted Studio Preview */}
        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[24px]"
          innerRadiusClass="rounded-[22.5px]"
          topGlowGradient="radial-gradient(ellipse 65% 40% at 50% -6%, rgba(56, 189, 248, 0.16) 0%, transparent 78%)"
        >
          <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.08] bg-white/[0.015]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[var(--brand-ocean)]/25 border border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] flex items-center justify-center shrink-0">
                <ActiveIcon size={15} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-display font-bold text-white truncate">
                  {isRtl ? activeChapter.titleAr : activeChapter.titleEn}
                </div>
              </div>
            </div>
            <LtrNumber className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#040813]/80 border border-white/[0.08] text-[var(--text-muted)] shrink-0">
              {activeChapter.routeSlug}
            </LtrNumber>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              >
                {renderStageWidget(activeChapter.id, isRtl)}
              </motion.div>
            </AnimatePresence>

            <p className="mt-4 pt-4 border-t border-white/[0.07] text-sm text-[var(--text-secondary)] leading-relaxed">
              {isRtl ? activeChapter.descAr : activeChapter.descEn}
            </p>
          </div>
        </SpotlightCard>

        <FeaturesBottomCta isRtl={isRtl} isOnFeaturesPage={isOnFeaturesPage} />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
