"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import {
  ComparisonEyebrow,
  ComparisonHeadline,
  EASE_OUT_EXPO,
  LegacyPaperLayer,
  MORPH_ROWS,
  MorphRowsList,
  Mot7kmLiveLayer,
} from "./shared";

/**
 * Mobile ProblemSolution (< 768px — iPhone 7 friendly).
 * Zero sticky scroll lock: instant tap-to-morph segmented toggle with >= 44px targets.
 */
export default function ProblemSolutionMobile() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const [mode, setMode] = useState<"before" | "after">("after");
  const [priceBumped, setPriceBumped] = useState(false);

  const manualProgress = useMotionValue(1);
  useEffect(() => {
    const controls = animate(manualProgress, mode === "after" ? 1 : 0, {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    });
    return () => controls.stop();
  }, [mode, manualProgress]);

  const smooth = useSpring(manualProgress, { stiffness: 180, damping: 28, mass: 0.3 });
  const revealPct = useTransform(smooth, [0, 1], [0, 100]);
  const beforeClipPath = useTransform(revealPct, (pct) => `inset(${pct}% 0% 0% 0%)`);
  const beamTop = useTransform(revealPct, (pct) => `${pct}%`);
  const beamOpacity = useTransform(revealPct, [0, 6, 94, 100], [0, 1, 1, 0]);

  return (
    <section
      id="compare"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 sm:py-20 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="default">
        <ComparisonEyebrow isRtl={isRtl} />
        <ComparisonHeadline isRtl={isRtl} />

        {/* Thumb-friendly 44px Segmented Switch */}
        <div className="mb-5">
          <div
            role="tablist"
            aria-label={isRtl ? "حالة المقارنة" : "Comparison state"}
            className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#060B18]/92 border border-white/[0.12] backdrop-blur-xl"
          >
            {(["before", "after"] as const).map((tab) => {
              const active = mode === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab)}
                  className={`relative min-h-[44px] rounded-xl text-xs font-display font-bold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-[var(--text-muted)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="morph-mobile-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.16]"
                      style={{
                        background:
                          tab === "after"
                            ? "linear-gradient(135deg, rgba(16,107,163,0.55), rgba(24,138,194,0.35))"
                            : "rgba(255,255,255,0.10)",
                      }}
                    />
                  )}
                  <span className="relative z-10">
                    {tab === "before"
                      ? isRtl
                        ? "قبل متحكم"
                        : "Before"
                      : isRtl
                      ? "بعد متحكم"
                      : "After Mot7km"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Morph Card */}
        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[22px]"
          innerRadiusClass="rounded-[20.5px]"
          className="mb-7"
        >
          <div className="relative">
            <Mot7kmLiveLayer
              isRtl={isRtl}
              priceBumped={priceBumped}
              onToggleBump={() => setPriceBumped((p) => !p)}
            />

            <motion.div
              style={{ clipPath: beforeClipPath }}
              aria-hidden={mode === "after"}
              className="absolute inset-0 z-20 pointer-events-none select-none"
            >
              <LegacyPaperLayer isRtl={isRtl} />
            </motion.div>

            <motion.div
              aria-hidden="true"
              style={{ top: beamTop, opacity: beamOpacity }}
              className="pointer-events-none absolute inset-x-0 z-30 -translate-y-1/2"
            >
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent shadow-[0_0_16px_rgba(56,189,248,0.95)]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full bg-[#060C1B]/95 border border-[#7DD3FC]/55 flex items-center gap-1">
                <Sparkles size={10} className="text-[#7DD3FC]" />
                <span className="font-latin text-[9.5px] font-bold text-white uppercase">
                  AI
                </span>
              </div>
            </motion.div>
          </div>
        </SpotlightCard>

        <MorphRowsList
          isRtl={isRtl}
          completedCount={mode === "after" ? MORPH_ROWS.length : 0}
        />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
