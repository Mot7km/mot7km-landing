"use client";

import { useRef, useState, useCallback, type PointerEvent } from "react";
import Image from "next/image";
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
import {
  ExternalLink,
  Smartphone,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { LIVE_TEMPLATES } from "@/lib/constants";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import { useViewport } from "@/lib/responsive/useViewport";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  EASE_OUT_EXPO,
  QrSvg,
  TEMPLATE_HIGHLIGHTS,
  TEMPLATE_ICONS,
  TemplatesDemoLink,
  TemplatesHeader,
  TemplatesTabs,
} from "./shared";

/**
 * Desktop TemplatesShowcase (>= 1024px through 4K UHD).
 * Full 3-phone scroll-depth gallery with clickable adjacent template peeks,
 * dynamic ambient glow, highlights, and scannable SVG QR pass.
 */
export default function TemplatesShowcaseDesktop() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const isOnDemoPage = usePathname() === "/demo";
  const prefersReducedMotion = useReducedMotion();
  const { canHover } = useViewport();
  const allowTilt = canHover && !prefersReducedMotion;

  const sectionRef = useRef<HTMLElement>(null);
  const phoneStageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const tiltX = useSpring(rawX, { stiffness: 160, damping: 24, mass: 0.4 });
  const tiltY = useSpring(rawY, { stiffness: 160, damping: 24, mass: 0.4 });
  const phoneRotateY = useTransform(tiltX, [-0.5, 0.5], [-6, 6]);
  const phoneRotateX = useTransform(tiltY, [-0.5, 0.5], [5, -5]);

  const handlePhonePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!allowTilt || event.pointerType === "touch") return;
      const el = phoneStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      rawX.set((event.clientX - rect.left) / rect.width - 0.5);
      rawY.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [allowTilt, rawX, rawY]
  );

  const handlePhonePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  const stageY = useTransform(smoothScroll, [0, 0.45], prefersReducedMotion ? [0, 0] : [28, 0]);
  const stageScale = useTransform(smoothScroll, [0, 0.45], prefersReducedMotion ? [1, 1] : [0.97, 1]);
  const activePhoneY = useTransform(smoothScroll, [0, 1], prefersReducedMotion ? [0, 0] : [18, -18]);
  const sidePhonesY = useTransform(smoothScroll, [0, 1], prefersReducedMotion ? [0, 0] : [32, -10]);

  const count = LIVE_TEMPLATES.length;
  const activeTemplate = LIVE_TEMPLATES[activeIndex] ?? LIVE_TEMPLATES[0];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const prevTemplate = LIVE_TEMPLATES[prevIndex];
  const nextTemplate = LIVE_TEMPLATES[nextIndex];
  const ActiveIcon = TEMPLATE_ICONS[activeTemplate.id];
  const highlights = TEMPLATE_HIGHLIGHTS[activeTemplate.id];

  return (
    <section
      ref={sectionRef}
      id="templates"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[920px] h-[540px] -z-10 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 62% 55% at 50% 52%, rgba(${activeTemplate.accentRgb}, 0.16) 0%, rgba(24, 138, 194, 0.07) 45%, transparent 76%)`,
        }}
      />

      <ResponsiveContainer size="wide" className="relative z-10">
        <TemplatesHeader isRtl={isRtl} />
        <TemplatesTabs
          isRtl={isRtl}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          layoutId="templates-tab-desktop"
        />

        <motion.div style={{ y: stageY, scale: stageScale }} className="w-full">
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[28px]"
            innerRadiusClass="rounded-[26.5px]"
            innerClassName="p-9 lg:p-11"
          >
            {/* Template-Colored Top Transition Pulse */}
            {!prefersReducedMotion && (
              <motion.span
                key={activeTemplate.id}
                aria-hidden="true"
                initial={{ opacity: 0.9, scaleX: 0.2 }}
                animate={{ opacity: 0, scaleX: 1 }}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] z-20 origin-center"
                style={{
                  background: `linear-gradient(to right, transparent, rgba(${activeTemplate.accentRgb}, 0.88), transparent)`,
                }}
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 end-0 w-[520px] h-[440px] transition-all duration-700"
              style={{
                background: `radial-gradient(ellipse 65% 65% at 60% 42%, rgba(${activeTemplate.accentRgb}, 0.22) 0%, transparent 72%)`,
              }}
            />

            <div className="relative z-10 grid grid-cols-12 gap-8 items-center">
              <div className="col-span-6 flex flex-col items-start text-start">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTemplate.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="w-full flex flex-col items-start"
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] mb-4">
                      <ActiveIcon
                        size={13.5}
                        style={{ color: activeTemplate.accentVar }}
                        aria-hidden="true"
                      />
                      <span>{isRtl ? activeTemplate.nameAr : activeTemplate.nameEn}</span>
                      <span aria-hidden="true" className="opacity-35">
                        •
                      </span>
                      <LtrNumber className="text-[11px] text-[var(--text-muted)]">
                        {isRtl ? activeTemplate.layoutAr : activeTemplate.layoutEn}
                      </LtrNumber>
                    </div>

                    <h3 className="font-display font-extrabold text-3xl text-white mb-3">
                      {isRtl
                        ? activeTemplate.sampleBrandAr
                        : activeTemplate.sampleBrandEn}
                    </h3>

                    <p className="text-base text-[var(--text-secondary)] leading-[1.7] max-w-[44ch] mb-5">
                      {isRtl ? activeTemplate.descAr : activeTemplate.descEn}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mb-7">
                      {(isRtl ? highlights.ar : highlights.en).map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.035] border border-white/[0.08] text-xs font-medium text-[var(--text-secondary)]"
                        >
                          <Sparkles
                            size={11}
                            style={{ color: activeTemplate.accentVar }}
                            aria-hidden="true"
                          />
                          <span>{chip}</span>
                        </span>
                      ))}
                    </div>

                    <div className="w-full max-w-md rounded-2xl bg-[#040813]/75 backdrop-blur-md border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 flex items-center gap-5">
                      <QrSvg
                        url={activeTemplate.url}
                        label={
                          isRtl
                            ? `كود QR لمعاينة منيو ${activeTemplate.sampleBrandAr}`
                            : `QR code for ${activeTemplate.sampleBrandEn} live menu`
                        }
                      />

                      <div className="flex flex-col items-start gap-2 flex-1 min-w-0">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sky-soft)]">
                          <Smartphone size={13.5} className="shrink-0" aria-hidden="true" />
                          <span>
                            {isRtl
                              ? "امسح الكود بكاميرا موبايلك"
                              : "Scan with your phone camera"}
                          </span>
                        </div>

                        <LtrNumber className="text-xs text-[var(--text-muted)] break-all">
                          {activeTemplate.url.replace("https://", "")}
                        </LtrNumber>

                        <a
                          href={activeTemplate.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-2 h-9 px-4 rounded-xl btn-primary font-display font-bold text-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                        >
                          <span>{isRtl ? "افتح المنيو الحيّ" : "Open Live Menu"}</span>
                          <ExternalLink size={12.5} className="shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div
                ref={phoneStageRef}
                onPointerMove={handlePhonePointerMove}
                onPointerLeave={handlePhonePointerLeave}
                style={{ perspective: "1100px" }}
                className="col-span-6 relative flex items-center justify-center min-h-[29rem] xl:min-h-[31rem]"
              >
                {/* Compact Counter + Prev/Next Controls */}
                <div className="absolute top-0 end-0 z-30 inline-flex items-center gap-1.5">
                  <LtrNumber className="text-[11px] font-bold text-[var(--text-muted)] me-1">
                    {`${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`}
                  </LtrNumber>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(prevIndex)}
                    aria-label={isRtl ? "القالب السابق" : "Previous template"}
                    className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.11] border border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(nextIndex)}
                    aria-label={isRtl ? "القالب التالي" : "Next template"}
                    className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.11] border border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
                  </button>
                </div>

                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(prevIndex)}
                  aria-label={
                    isRtl
                      ? `عرض قالب ${prevTemplate.nameAr}`
                      : `View ${prevTemplate.nameEn} template`
                  }
                  style={{ y: sidePhonesY }}
                  className="absolute start-2 xl:start-6 w-[11rem] xl:w-[12.5rem] opacity-30 hover:opacity-55 transition-all duration-300 -rotate-6 scale-90 hover:scale-95 cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-3xl"
                >
                  <Image
                    src={prevTemplate.image}
                    alt=""
                    width={600}
                    height={1200}
                    sizes="200px"
                    loading="lazy"
                    className="w-full h-auto drop-shadow-[0_20px_40px_rgba(2,6,23,0.85)]"
                  />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(nextIndex)}
                  aria-label={
                    isRtl
                      ? `عرض قالب ${nextTemplate.nameAr}`
                      : `View ${nextTemplate.nameEn} template`
                  }
                  style={{ y: sidePhonesY }}
                  className="absolute end-2 xl:end-6 w-[11rem] xl:w-[12.5rem] opacity-30 hover:opacity-55 transition-all duration-300 rotate-6 scale-90 hover:scale-95 cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-3xl"
                >
                  <Image
                    src={nextTemplate.image}
                    alt=""
                    width={600}
                    height={1200}
                    sizes="200px"
                    loading="lazy"
                    className="w-full h-auto drop-shadow-[0_20px_40px_rgba(2,6,23,0.85)]"
                  />
                </motion.button>

                <motion.div
                  style={
                    allowTilt
                      ? {
                          y: activePhoneY,
                          rotateX: phoneRotateX,
                          rotateY: phoneRotateY,
                          transformStyle: "preserve-3d",
                        }
                      : { y: activePhoneY }
                  }
                  className="relative z-20 w-[16rem] xl:w-[17.5rem] will-change-transform"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTemplate.id}
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    >
                      <Image
                        src={activeTemplate.image}
                        alt={
                          isRtl
                            ? `نموذج منيو ${activeTemplate.sampleBrandAr} على الموبايل`
                            : `${activeTemplate.sampleBrandEn} mobile menu preview`
                        }
                        width={600}
                        height={1200}
                        sizes="280px"
                        loading="lazy"
                        className="w-full h-auto drop-shadow-[0_32px_68px_rgba(2,6,23,0.95)]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Dynamic Template-Colored Horizon Floor Beam & Reflection Pool */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 inset-x-6 z-0 flex flex-col items-center"
                >
                  <div
                    className="w-[78%] h-8 -mb-4 rounded-full blur-xl transition-all duration-500"
                    style={{
                      background: `radial-gradient(ellipse 70% 100% at 50% 50%, rgba(${activeTemplate.accentRgb}, 0.28) 0%, transparent 76%)`,
                    }}
                  />
                  <div
                    className="h-px w-full transition-all duration-500"
                    style={{
                      background: `linear-gradient(to right, transparent, rgba(${activeTemplate.accentRgb}, 0.68), transparent)`,
                    }}
                  />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        <TemplatesDemoLink isRtl={isRtl} isOnDemoPage={isOnDemoPage} />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
