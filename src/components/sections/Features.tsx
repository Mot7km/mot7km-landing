"use client";

import { useState, useMemo, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Quote, ArrowRight, ArrowLeft, Compass } from "lucide-react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import { getFeaturesTabs, getFeaturesContent, type TabId } from "@/data/features";

const FEATURE_ORDER: TabId[] = ["web", "pos", "mobile", "qr"];

export default function Features() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [activeTab, setActiveTab] = useState<TabId>("web");
  const [mobileView, setMobileView] = useState<"text" | "visual">("text");

  const galleryRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const tabs = useMemo(() => getFeaturesTabs(t), [t]);
  const contentMap = useMemo(() => getFeaturesContent(t), [t]);
  const activeContent = contentMap[activeTab];
  const activeTabMeta = tabs.find((tab) => tab.id === activeTab);
  const activeIndex = FEATURE_ORDER.indexOf(activeTab);

  const surfaceMeta: Record<
    TabId,
    { code: string; statValue: string; statLabel: string }
  > = {
    web: {
      code: isRTL ? "01 / لوحة التحكم" : "01 / CLOUD COMMAND",
      statValue: "360°",
      statLabel: isRTL ? "رؤية شاملة للفروع" : "Multi-Branch Visibility",
    },
    pos: {
      code: isRTL ? "02 / نقاط البيع" : "02 / OFFLINE POS",
      statValue: "< 0.8s",
      statLabel: isRTL ? "سرعة إصدار الفاتورة" : "Thermal Receipt Print",
    },
    mobile: {
      code: isRTL ? "03 / تطبيق المدير" : "03 / REMOTE COMMAND",
      statValue: "24/7",
      statLabel: isRTL ? "تنبيهات فورية لحظية" : "Live Exception Alerts",
    },
    qr: {
      code: isRTL ? "04 / منيو QR" : "04 / DIGITAL MENU",
      statValue: "+22%",
      statLabel: isRTL ? "زيادة متوسط الفاتورة" : "Avg. Ticket Lift",
    },
  };

  const currentMeta = surfaceMeta[activeTab];

  // Deterministic scroll-progress mapping
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isProgrammaticScrollRef.current || typeof window === "undefined") return;

    const isMobile = window.innerWidth < 1024;
    if (isMobile) {
      const totalSteps = FEATURE_ORDER.length * 2;
      const step = Math.min(
        totalSteps - 1,
        Math.max(0, Math.floor(latest * totalSteps))
      );
      const nextTab = FEATURE_ORDER[Math.floor(step / 2)];
      const nextView = step % 2 === 0 ? "text" : "visual";
      if (nextTab !== activeTab) setActiveTab(nextTab);
      if (nextView !== mobileView) setMobileView(nextView);
    } else {
      const step = Math.min(
        FEATURE_ORDER.length - 1,
        Math.max(0, Math.floor(latest * FEATURE_ORDER.length))
      );
      const nextTab = FEATURE_ORDER[step];
      if (nextTab && nextTab !== activeTab) {
        setActiveTab(nextTab);
      }
    }
  });

  const scrollToTab = (id: TabId) => {
    const idx = FEATURE_ORDER.indexOf(id);
    if (idx === -1) return;

    isProgrammaticScrollRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

    setActiveTab(id);

    const container = galleryRef.current;
    if (container && typeof window !== "undefined") {
      const isMobile = window.innerWidth < 1024;
      if (isMobile) setMobileView("text");

      const containerTop =
        container.getBoundingClientRect().top + window.scrollY;
      const scrollableDistance = container.offsetHeight - window.innerHeight;
      const targetProgress = isMobile
        ? (idx * 2 + 0.12) / (FEATURE_ORDER.length * 2)
        : (idx + 0.15) / FEATURE_ORDER.length;

      const targetY =
        containerTop + Math.max(0, scrollableDistance) * targetProgress;

      window.scrollTo({ top: targetY, behavior: "smooth" });
    }

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 750);
  };

  return (
    <section
      id="features"
      className="bg-background relative border-b border-slate-200/80 dark:border-white/10"
    >
      {/* CENTERED SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto px-4 pt-16 pb-8 sm:pt-20 sm:pb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.05] border border-slate-200/90 dark:border-white/10 text-xs font-extrabold uppercase tracking-[0.18em] text-primary dark:text-cyan-400 mb-4 backdrop-blur-md">
          <Compass size={13} />
          <span>{t("features.badge")}</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 dark:text-white tracking-tight leading-[1.1] mb-4"
        >
          {t("features.title1")}{" "}
          <span className="text-primary dark:text-cyan-400">
            {t("features.title2")}
          </span>
        </motion.h2>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto font-medium">
          {t("features.desc")}
        </p>
      </div>

      {/* STICKY SCROLL GALLERY */}
      <div ref={galleryRef} className="relative h-[580dvh] lg:h-[340dvh]">
        {/* Sticky viewport anchored cleanly BELOW the 80px (top-20) transparent Navbar */}
        <div className="sticky top-20 h-[calc(100dvh-5rem)] w-full flex flex-col justify-between overflow-x-clip py-3 sm:py-6">
          {/* COHESIVE BRAND-TINTED TAB BAR (Unclipped, active-only label) */}
          <div className="flex-shrink-0 w-full px-3 sm:px-4 z-20 mb-3 sm:mb-4">
            <div className="w-full flex justify-center">
              <div
                role="tablist"
                aria-label={t("features.badge")}
                className="inline-flex items-center gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full bg-white/90 dark:bg-[#091122]/90 border border-slate-200/90 dark:border-white/12 backdrop-blur-xl shadow-[0_12px_36px_-12px_rgba(15,23,42,0.12)] dark:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7)] w-fit max-w-full"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-label={tab.titleDesktop}
                      title={tab.titleDesktop}
                      onClick={() => scrollToTab(tab.id)}
                      className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "text-primary dark:text-cyan-300"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="features-brand-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-primary/10 dark:bg-cyan-500/15 border border-primary/30 dark:border-cyan-400/35 shadow-[0_0_20px_-6px_rgba(6,182,212,0.45)] -z-0"
                        />
                      )}
                      <span
                        className={`relative z-10 [&>svg]:w-4 [&>svg]:h-4 shrink-0 ${
                          isActive
                            ? "text-primary dark:text-cyan-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {tab.icon}
                      </span>
                      {isActive && (
                        <>
                          <span className="relative z-10 hidden sm:inline">
                            {tab.titleDesktop}
                          </span>
                          <span className="relative z-10 sm:hidden truncate max-w-[140px]">
                            {tab.titleMobile}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* STAGE CONTENT */}
          <div className="flex-1 w-full flex items-center justify-center min-h-0">
            <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
                >
                  {/* Redesigned Structured Feature Module (Left Column) */}
                  <div
                    className={`${
                      mobileView === "visual" ? "hidden lg:flex" : "flex"
                    } lg:col-span-5 flex-col`}
                  >
                    {/* Surface Icon + Title */}
                    <div className="flex items-center gap-3 mb-3 sm:mb-4">
                      <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 dark:bg-cyan-400/15 text-primary dark:text-cyan-400 border border-primary/20 dark:border-cyan-400/20 flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                        {activeTabMeta?.icon}
                      </span>
                      <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 dark:text-white">
                        {activeContent.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-[15px] leading-relaxed mb-5 font-medium">
                      {activeContent.desc}
                    </p>

                    {/* Connected Vertical Numbered Rail (Non-clickable progression) */}
                    <div className="relative ps-1 mb-6">
                      {/* Vertical connecting spine */}
                      <div
                        aria-hidden="true"
                        className="absolute start-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-primary/50 via-cyan-400/30 to-transparent"
                      />
                      <ul className="space-y-3.5 relative">
                        {activeContent.bullets.map(
                          (bullet: string, idx: number) => (
                            <li
                              key={idx}
                              className="flex items-center gap-3.5"
                            >
                              <span className="relative z-10 w-7 h-7 rounded-full bg-white dark:bg-[#0A1324] border border-primary/35 dark:border-cyan-400/35 shadow-sm flex items-center justify-center font-mono text-[11px] font-black text-primary dark:text-cyan-400 shrink-0 tabular-nums">
                                0{idx + 1}
                              </span>
                              <span className="text-xs sm:text-sm md:text-[15px] font-bold text-slate-900 dark:text-slate-100 leading-snug">
                                {bullet}
                              </span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Surface KPI Pill + CTA Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/80 dark:border-white/10">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white tabular-nums tracking-tight">
                          {currentMeta.statValue}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {currentMeta.statLabel}
                        </span>
                      </div>

                      <Link
                        href={`/features/${activeTab}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-primary dark:hover:bg-cyan-400 dark:hover:text-slate-950 font-black text-xs sm:text-sm transition-colors duration-200 group"
                      >
                        <span>{t("features.learnMore")}</span>
                        <ArrowIcon
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Visual Column (Right Column) + Floating Quote Card */}
                  <div
                    className={`${
                      mobileView === "text" ? "hidden lg:flex" : "flex"
                    } lg:col-span-7 flex-col items-center justify-center`}
                  >
                    <div className="relative w-full max-w-2xl flex flex-col items-center">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute -inset-4 ${activeContent.glowColor} blur-[80px] rounded-full opacity-40 -z-10`}
                      />
                      <div className="relative w-full aspect-[16/10] max-h-[36dvh] lg:max-h-[48dvh] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#0A1324] shadow-[0_25px_70px_-20px_rgba(15,23,42,0.2)] dark:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)]">
                        <Image
                          src={activeContent.image}
                          alt={activeContent.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover"
                          priority
                        />
                      </div>

                      {/* Floating Quote Card */}
                      <div className="relative z-30 w-[92%] sm:w-[88%] lg:w-[80%] max-w-md -mt-5 sm:-mt-7 lg:-mt-8 bg-white/95 dark:bg-[#0c1626]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-white/15 rounded-2xl p-3.5 sm:p-4 shadow-2xl">
                        <Quote className="w-4 h-4 text-primary dark:text-cyan-400 opacity-80 mb-1.5" />
                        <p className="text-slate-800 dark:text-slate-100 text-xs sm:text-sm leading-relaxed mb-2.5 italic font-semibold line-clamp-3 sm:line-clamp-2">
                          {activeContent.review}
                        </p>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-primary/10 dark:bg-cyan-400/15 text-primary dark:text-cyan-400 flex items-center justify-center font-black text-xs shrink-0">
                            {activeContent.reviewer.charAt(0)}
                          </div>
                          <span className="text-slate-900 dark:text-white text-xs sm:text-sm font-extrabold truncate">
                            {activeContent.reviewer}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtle Step Progress Indicator */}
          <div className="flex-shrink-0 flex items-center justify-center gap-2 pt-2">
            {FEATURE_ORDER.map((id, idx) => (
              <button
                key={id}
                type="button"
                aria-label={id}
                onClick={() => scrollToTab(id)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-8 bg-primary dark:bg-cyan-400"
                    : "w-2 bg-slate-300 dark:bg-white/20 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
