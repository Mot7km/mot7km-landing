"use client";

import { useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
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
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  ACT_ONE_CHAPTERS,
  ACT_TWO_CHAPTERS,
  EASE_OUT_EXPO,
  FeaturesBottomCta,
  FeaturesHeader,
  renderStageWidget,
  type ChapterItem,
} from "./shared";

function FeatureShowcaseAct({
  actId,
  eyebrowAr,
  eyebrowEn,
  chapters,
  flipLayout,
  isRtl,
}: {
  actId: string;
  eyebrowAr: string;
  eyebrowEn: string;
  chapters: readonly ChapterItem[];
  flipLayout: boolean;
  isRtl: boolean;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 62%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  });

  const railScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const stageScale = useTransform(smoothProgress, [0, 0.25, 1], [0.985, 1, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.floor(clamped * chapters.length);
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const selectChapter = useCallback((idx: number) => {
    setActiveIndex(idx);
    itemRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, []);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const ActiveIcon = activeChapter.icon;

  return (
    <div className="relative">
      <div
        className={`flex items-center gap-3 mb-6 ${
          flipLayout ? "justify-end" : "justify-start"
        }`}
      >
        <span className="h-px w-8 bg-gradient-to-r from-[var(--mot7km-glow)]/70 to-transparent" />
        <span className="eyebrow-latin text-[11px] font-bold text-[var(--sky-soft)]/90">
          {isRtl ? eyebrowAr : eyebrowEn}
        </span>
      </div>

      <div className="grid grid-cols-12 gap-10 xl:gap-12 items-start">
        <div
          ref={railRef}
          className={`col-span-5 relative ${
            flipLayout ? "order-2 pe-6" : "order-1 ps-6"
          }`}
        >
          <div
            aria-hidden="true"
            className={`absolute top-4 bottom-4 w-[2px] rounded-full bg-white/[0.08] overflow-hidden ${
              flipLayout ? "end-0" : "start-0"
            }`}
          >
            <motion.div
              style={{ scaleY: railScaleY, transformOrigin: "50% 0%" }}
              className="w-full h-full rounded-full bg-gradient-to-b from-[var(--brand-ocean)] via-[var(--mot7km-glow)] to-[var(--teal-soft)]"
            />
          </div>

          <div className="space-y-3">
            {chapters.map((chapter, idx) => {
              const Icon = chapter.icon;
              const active = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => selectChapter(idx)}
                  aria-current={active ? "step" : undefined}
                  className="relative w-full text-start p-6 rounded-2xl transition-all duration-300 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                >
                  {active && (
                    <motion.span
                      layoutId={`feature-act-active-${actId}`}
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[linear-gradient(180deg,rgba(13,22,42,0.92)_0%,rgba(7,11,22,0.96)_100%)] backdrop-blur-xl border-[1.5px] border-[#38BDF8]/50 shadow-[inset_0_1px_0_rgba(125,211,252,0.28),0_16px_40px_rgba(2,6,23,0.62),0_0_30px_-14px_rgba(24,138,194,0.32)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/90 to-transparent"
                      />
                    </motion.span>
                  )}

                  <div
                    className={`relative z-10 transition-opacity duration-300 ${
                      active ? "opacity-100" : "opacity-50 hover:opacity-85"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span
                        className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-all duration-300 shrink-0 ${
                          active
                            ? "bg-[var(--brand-ocean)]/28 border-[var(--mot7km-glow)]/45 text-[var(--sky-soft)] shadow-[0_0_14px_rgba(56,189,248,0.25)]"
                            : "bg-white/[0.03] border-white/[0.09] text-[var(--text-muted)]"
                        }`}
                      >
                        <Icon size={15} aria-hidden="true" />
                      </span>

                      <LtrNumber
                        className={`text-[11px] font-bold ${
                          active ? "text-[var(--sky-soft)]" : "text-[var(--text-subtle)]"
                        }`}
                      >
                        {chapter.num}
                      </LtrNumber>

                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10.5px] font-semibold text-[var(--text-secondary)]">
                        {isRtl ? chapter.badgeAr : chapter.badgeEn}
                      </span>
                    </div>

                    <h3
                      className={`font-display font-bold text-[1.1875rem] leading-snug mb-1.5 transition-colors duration-200 ${
                        active
                          ? "text-white"
                          : "text-[var(--text-secondary)] group-hover:text-white"
                      }`}
                    >
                      {isRtl ? chapter.titleAr : chapter.titleEn}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-[1.68]">
                      {isRtl ? chapter.descAr : chapter.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          style={{ scale: stageScale }}
          className={`col-span-7 sticky top-[110px] ${
            flipLayout ? "order-1" : "order-2"
          }`}
        >
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[26px]"
            innerRadiusClass="rounded-[24.5px]"
            topGlowGradient="radial-gradient(ellipse 65% 40% at 50% -6%, rgba(56, 189, 248, 0.16) 0%, transparent 78%)"
          >
            <div className="relative flex items-center justify-between gap-3 px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.015] z-10">
              {!prefersReducedMotion && (
                <motion.span
                  key={activeChapter.id}
                  aria-hidden="true"
                  initial={{ opacity: 0.92, scaleX: 0.15 }}
                  animate={{ opacity: 0, scaleX: 1 }}
                  transition={{ duration: 0.62, ease: EASE_OUT_EXPO }}
                  className="pointer-events-none absolute -bottom-px inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent origin-center"
                />
              )}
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
                <div className="text-sm font-display font-bold text-white truncate">
                  {isRtl ? activeChapter.titleAr : activeChapter.titleEn}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <LtrNumber className="hidden xl:inline-block px-2.5 py-0.5 rounded-full bg-[#040813]/80 border border-white/[0.08] text-[10.5px] text-[var(--text-muted)]">
                  {activeChapter.routeSlug}
                </LtrNumber>

                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      selectChapter((activeIndex - 1 + chapters.length) % chapters.length)
                    }
                    aria-label={isRtl ? "السابق" : "Previous"}
                    className="w-7 h-7 rounded-full bg-white/[0.04] hover:bg-white/[0.10] border border-white/[0.09] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => selectChapter((activeIndex + 1) % chapters.length)}
                    aria-label={isRtl ? "التالي" : "Next"}
                    className="w-7 h-7 rounded-full bg-white/[0.04] hover:bg-white/[0.10] border border-white/[0.09] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 min-h-[350px] flex flex-col justify-center relative z-10 overflow-hidden">
              {/* Engraved Subtle Chapter Watermark (01..06) */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-1 end-4 z-0"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeChapter.num}
                    dir="ltr"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 10 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                    }
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="block font-latin font-extrabold text-[clamp(4.25rem,7vw,6.75rem)] leading-none tracking-[-0.04em] bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(186,230,253,0.085) 0%, rgba(56,189,248,0.025) 75%, transparent 100%)",
                    }}
                  >
                    {activeChapter.num}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 12, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    {renderStageWidget(activeChapter.id, isRtl)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="px-6 py-2 border-t border-white/[0.07] bg-white/[0.015] flex items-center justify-between gap-3 relative z-10">
              <div className="flex items-center">
                {chapters.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(idx)}
                    aria-label={isRtl ? ch.titleAr : ch.titleEn}
                    className="group/dot min-w-[28px] min-h-[28px] inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-7 bg-[var(--mot7km-glow)]"
                          : "w-1.5 bg-white/[0.24] group-hover/dot:bg-white/[0.45]"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
                <LtrNumber>{activeChapter.num} / 06</LtrNumber>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Desktop Features (>= 1024px through 4K UHD).
 * 2-Act Alternating 3 + 3 Sticky Scroll Showcase with vertical progress rails.
 */
export default function FeaturesDesktop() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const isOnFeaturesPage = usePathname() === "/features";

  return (
    <section
      id="features"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] end-[-6%] w-[560px] h-[480px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 64% 58% at 50% 50%, rgba(24, 138, 194, 0.15) 0%, transparent 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[14%] start-[-6%] w-[560px] h-[480px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 64% 58% at 50% 50%, rgba(20, 184, 166, 0.11) 0%, rgba(24, 138, 194, 0.08) 46%, transparent 74%)",
        }}
      />

      <ResponsiveContainer size="wide" className="relative z-10">
        <FeaturesHeader isRtl={isRtl} />

        <FeatureShowcaseAct
          actId="act-1"
          eyebrowAr="01 — 03 • بناء وتخصيص منيو مطعمك"
          eyebrowEn="01 — 03 • BUILD & BRAND YOUR MENU"
          chapters={ACT_ONE_CHAPTERS}
          flipLayout={false}
          isRtl={isRtl}
        />

        <div className="my-20 lg:my-24 divider-hairline opacity-75" />

        <FeatureShowcaseAct
          actId="act-2"
          eyebrowAr="04 — 06 • زيادة الطلبات والنمو المباشر"
          eyebrowEn="04 — 06 • ORDERS & DIRECT GROWTH"
          chapters={ACT_TWO_CHAPTERS}
          flipLayout={true}
          isRtl={isRtl}
        />

        <FeaturesBottomCta isRtl={isRtl} isOnFeaturesPage={isOnFeaturesPage} />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
