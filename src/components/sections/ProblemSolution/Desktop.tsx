"use client";

import { useRef, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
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
 * Desktop ProblemSolution (>= 1024px through 4K UHD).
 * Full scroll-driven Mot7km AI Sky scanline morph synced to 4 flipping narrative rows.
 */
export default function ProblemSolutionDesktop() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const sectionRef = useRef<HTMLElement>(null);
  const [completedCount, setCompletedCount] = useState(0);
  const [priceBumped, setPriceBumped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.3,
  });

  const revealPct = useTransform(smoothProgress, [0.08, 0.88], [0, 100], {
    clamp: true,
  });

  const beforeClipPath = useTransform(revealPct, (pct) => `inset(${pct}% 0% 0% 0%)`);
  const beamTop = useTransform(revealPct, (pct) => `${pct}%`);
  const beamOpacity = useTransform(revealPct, [0, 4, 94, 100], [0, 1, 1, 0]);
  const stageRotateX = useTransform(revealPct, [0, 100], [3, 0]);
  const stageScale = useTransform(revealPct, [0, 100], [0.985, 1]);
  const skyGlowOpacity = useTransform(revealPct, [0, 100], [0.2, 1]);
  const progressBarScaleX = useTransform(revealPct, [0, 100], [0, 1]);

  useMotionValueEvent(revealPct, "change", (latestPct) => {
    const ratio = latestPct / 100;
    let count = 0;
    for (const row of MORPH_ROWS) {
      if (ratio >= row.threshold) count += 1;
    }
    setCompletedCount((prev) => (prev === count ? prev : count));
  });

  const isAfterDominant = completedCount >= 2;

  const jumpToStage = useCallback((target: "before" | "after") => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const topY = window.scrollY + rect.top;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const destination = target === "before" ? topY : topY + scrollable * 0.96;
    window.scrollTo({ top: destination, behavior: "smooth" });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="compare"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative bg-transparent overflow-x-clip min-h-[168dvh]"
    >
      <motion.div
        aria-hidden="true"
        style={{ opacity: skyGlowOpacity }}
        className="pointer-events-none sticky top-0 h-0 overflow-visible -z-10"
      >
        <div
          className="absolute top-[18vh] end-[4%] w-[640px] h-[540px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 58% at 50% 45%, rgba(24, 138, 194, 0.22) 0%, rgba(16, 107, 163, 0.08) 45%, transparent 75%)",
          }}
        />
      </motion.div>

      <div className="sticky top-0 min-h-[100dvh] flex items-center py-20">
        <ResponsiveContainer size="default" className="relative z-10">
          <div className="grid grid-cols-12 gap-10 xl:gap-12 items-center">
            {/* START COLUMN (5 cols) */}
            <div className="col-span-5 flex flex-col">
              <ComparisonEyebrow isRtl={isRtl} showScrollHint />
              <ComparisonHeadline isRtl={isRtl} />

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
                    aria-label={isRtl ? "حالة المقارنة" : "Comparison state"}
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

                <div className="flex items-center gap-2 flex-1 max-w-[140px]">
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

              <MorphRowsList isRtl={isRtl} completedCount={completedCount} />
            </div>

            {/* END COLUMN (7 cols): Scroll-Driven Machined Glass Morph Stage */}
            <div className="col-span-7 relative" style={{ perspective: "1300px" }}>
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
                  <div className="relative">
                    <Mot7kmLiveLayer
                      isRtl={isRtl}
                      priceBumped={priceBumped}
                      onToggleBump={() => setPriceBumped((prev) => !prev)}
                    />

                    <motion.div
                      style={{ clipPath: beforeClipPath }}
                      aria-hidden={isAfterDominant}
                      className="absolute inset-0 z-20 pointer-events-none select-none"
                    >
                      <LegacyPaperLayer isRtl={isRtl} />
                    </motion.div>

                    <motion.div
                      aria-hidden="true"
                      style={{ top: beamTop, opacity: beamOpacity }}
                      className="pointer-events-none absolute inset-x-0 z-30 -translate-y-1/2"
                    >
                      <div
                        className="absolute inset-x-0 -top-9 h-[72px]"
                        style={{
                          background:
                            "linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.18) 50%, transparent 100%)",
                        }}
                      />
                      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent shadow-[0_0_20px_rgba(56,189,248,0.95)]" />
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
        </ResponsiveContainer>
      </div>

      <ScrollHorizonDivider />
    </section>
  );
}
