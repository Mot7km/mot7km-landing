"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import {
  ComparisonEyebrow,
  ComparisonHeadline,
  LegacyPaperLayer,
  MORPH_ROWS,
  MorphRowsList,
  Mot7kmLiveLayer,
} from "./shared";

/**
 * Tablet ProblemSolution (768px – 1023px).
 * Interactive slider-scrubbed morph card + synced 4-row narrative side-by-side.
 */
export default function ProblemSolutionTablet() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const [sliderPct, setSliderPct] = useState(100);
  const [priceBumped, setPriceBumped] = useState(false);

  const progress = useMotionValue(100);
  const smooth = useSpring(progress, { stiffness: 220, damping: 32, mass: 0.25 });
  const beforeClipPath = useTransform(smooth, (pct) => `inset(${pct}% 0% 0% 0%)`);
  const beamTop = useTransform(smooth, (pct) => `${pct}%`);
  const beamOpacity = useTransform(smooth, [0, 5, 95, 100], [0, 1, 1, 0]);

  const handleRange = (value: number) => {
    setSliderPct(value);
    progress.set(value);
  };

  const completedCount = MORPH_ROWS.filter((r) => sliderPct / 100 >= r.threshold).length;

  return (
    <section
      id="compare"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="default">
        <div className="max-w-2xl mb-8">
          <ComparisonEyebrow isRtl={isRtl} />
          <ComparisonHeadline isRtl={isRtl} />
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-5">
            <div className="mb-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                <span>{isRtl ? "قبل متحكم" : "Before"}</span>
                <span className="text-[var(--sky-soft)]">
                  {isRtl ? "اسحب للمقارنة" : "Drag to compare"}
                </span>
                <span>{isRtl ? "بعد متحكم" : "After"}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPct}
                onChange={(e) => handleRange(Number(e.target.value))}
                aria-label={isRtl ? "مقارنة قبل وبعد متحكم" : "Compare before and after Mot7km"}
                dir="ltr"
                className="roi-slider w-full h-2.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(90deg, #106BA3 0%, #38BDF8 ${sliderPct}%, rgba(255,255,255,0.10) ${sliderPct}%)`,
                }}
              />
            </div>

            <MorphRowsList isRtl={isRtl} completedCount={completedCount} />
          </div>

          <div className="col-span-7">
            <SpotlightCard
              variant="sky"
              radiusClass="rounded-[24px]"
              innerRadiusClass="rounded-[22.5px]"
            >
              <div className="relative">
                <Mot7kmLiveLayer
                  isRtl={isRtl}
                  priceBumped={priceBumped}
                  onToggleBump={() => setPriceBumped((p) => !p)}
                />
                <motion.div
                  style={{ clipPath: beforeClipPath }}
                  aria-hidden={sliderPct >= 60}
                  className="absolute inset-0 z-20 pointer-events-none select-none"
                >
                  <LegacyPaperLayer isRtl={isRtl} />
                </motion.div>
                <motion.div
                  aria-hidden="true"
                  style={{ top: beamTop, opacity: beamOpacity }}
                  className="pointer-events-none absolute inset-x-0 z-30 -translate-y-1/2"
                >
                  <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent shadow-[0_0_18px_rgba(56,189,248,0.95)]" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-[#060C1B]/95 border border-[#7DD3FC]/55 flex items-center gap-1">
                    <Sparkles size={10.5} className="text-[#7DD3FC]" />
                    <span className="font-latin text-[10px] font-bold text-white uppercase">
                      Mot7km AI
                    </span>
                  </div>
                </motion.div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
