"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Store,
  QrCode,
  Printer,
  WifiOff,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import InteractiveGrid from "@/components/ui/InteractiveGrid";

const SPONSORS = [
  { name: "Burger Hub", tag: "BURGERS & GRILL", logo: "/sponsors/burger-hub.svg" },
  { name: "Cafe Latte", tag: "SPECIALTY COFFEE", logo: "/sponsors/cafe-latte.svg" },
  { name: "Steak House", tag: "FINE DINING", logo: "/sponsors/steak-house.svg" },
  { name: "Roast & Co.", tag: "ROASTERY", logo: "/sponsors/roast-co.svg" },
  { name: "Juice Lab", tag: "FRESH BAR", logo: "/sponsors/juice-lab.svg" },
  { name: "Bistro Nine", tag: "ALL-DAY DINING", logo: "/sponsors/bistro-nine.svg" },
];

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  // Section-wide smooth mouse parallax + 3D leaning (no hitbox flicker)
  const sectionRef = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });

  // Showcase picture 3D leaning + subtle translation
  const baseLeanY = isRTL ? 7 : -7;
  const showcaseRotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [baseLeanY - 6, baseLeanY + 6]
  );
  const showcaseRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -4]);
  const showcaseX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const showcaseY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  // Opposite-direction parallax for connected satellite nodes
  const nodeNearX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const nodeNearY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const nodeFarX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const nodeFarY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const handleSectionPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleSectionPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const kpis = [
    {
      value: "+1,200",
      label: isRTL ? "مطعم وكافيه" : "Active Venues",
    },
    {
      value: "< 0.8s",
      label: isRTL ? "زمن الفاتورة" : "Checkout Speed",
    },
    {
      value: "100%",
      label: isRTL ? "بدون إنترنت" : "Offline Ready",
    },
    {
      value: "0%",
      label: isRTL ? "عمولة QR" : "QR Fees",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="product"
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className="relative -mt-20 pt-20 overflow-hidden bg-[#F4F6FB] dark:bg-[#040812] border-b border-slate-200/80 dark:border-white/10"
    >
      {/* Interactive Canvas Grid extending seamlessly behind transparent Navbar */}
      <InteractiveGrid />

      {/* Subtle Ambient Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-[-10%] w-[680px] h-[680px] rounded-full opacity-45 dark:opacity-65 blur-[130px] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(22,131,199,0.38) 0%, rgba(6,182,212,0.18) 45%, transparent 75%)",
        }}
      />

      {/* Main Hero Container */}
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT / START: Headline, Copy, CTAs & KPIs */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 backdrop-blur-md mb-6"
            >
              <Layers size={13} className="text-primary dark:text-cyan-400" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {isRTL
                  ? "نظام التشغيل السحابي للمطاعم والكافيهات"
                  : "Cloud Operating System for Hospitality"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="text-4xl sm:text-5xl xl:text-[58px] font-black text-slate-950 dark:text-white leading-[1.08] tracking-tight mb-5"
            >
              <span className="block">{t("hero.title1")}</span>
              <span className="block text-primary dark:text-cyan-400 mt-1">
                {t("hero.title2")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed font-medium mb-8"
            >
              {t("hero.desc")}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-10 w-full sm:w-auto"
            >
              <Link
                href="/demo"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-primary dark:hover:bg-cyan-400 dark:hover:text-slate-950 font-black text-sm sm:text-base transition-colors duration-200 shadow-lg shadow-slate-950/15 dark:shadow-white/10 flex items-center justify-center gap-2.5 group"
              >
                <span>{t("hero.cta1")}</span>
                <ArrowIcon
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </Link>

              <Link
                href="#how-it-works"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/80 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] text-slate-900 dark:text-white font-bold text-sm sm:text-base transition-colors duration-200 border border-slate-200 dark:border-white/15 flex items-center justify-center"
              >
                <span>{t("hero.cta2")}</span>
              </Link>
            </motion.div>

            {/* 4-Item KPI Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="w-full pt-6 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {kpis.map((kpi, idx) => (
                <div key={idx} className="text-center lg:text-start">
                  <div className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white tabular-nums tracking-tight">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                    {kpi.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT / END: Connected Showcase Picture with Smooth Multi-Layer 3D Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 relative"
          >
            <div
              className="relative py-2 sm:py-6 px-0 sm:px-4"
              style={{ perspective: "1300px" }}
            >
              {/* Animated SVG Connection Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                fill="none"
                className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-0"
              >
                <path
                  d="M 130 55 C 210 55, 220 140, 290 155"
                  stroke="url(#hero-conn-grad)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  className="opacity-70"
                />
                <path
                  d="M 670 65 C 590 65, 580 145, 510 160"
                  stroke="url(#hero-conn-grad)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  className="opacity-70"
                />
                <path
                  d="M 140 445 C 220 445, 240 365, 310 350"
                  stroke="url(#hero-conn-grad)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  className="opacity-70"
                />
                <path
                  d="M 660 440 C 580 440, 560 365, 490 350"
                  stroke="url(#hero-conn-grad)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  className="opacity-70"
                />

                <circle r="3.5" fill="#06B6D4">
                  <animateMotion
                    dur="3.2s"
                    repeatCount="indefinite"
                    path="M 130 55 C 210 55, 220 140, 290 155"
                  />
                </circle>
                <circle r="3.5" fill="#1683C7">
                  <animateMotion
                    dur="3.6s"
                    repeatCount="indefinite"
                    path="M 670 65 C 590 65, 580 145, 510 160"
                  />
                </circle>
                <circle r="3.5" fill="#2DD4BF">
                  <animateMotion
                    dur="3.4s"
                    repeatCount="indefinite"
                    path="M 140 445 C 220 445, 240 365, 310 350"
                  />
                </circle>
                <circle r="3.5" fill="#38BDF8">
                  <animateMotion
                    dur="3.8s"
                    repeatCount="indefinite"
                    path="M 660 440 C 580 440, 560 365, 490 350"
                  />
                </circle>

                <defs>
                  <linearGradient
                    id="hero-conn-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1683C7" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Top Connected Nodes (Opposite Parallax) */}
              <div className="hidden md:flex items-center justify-between mb-5 relative z-20 px-2">
                <motion.div
                  style={{ x: nodeNearX, y: nodeNearY }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0B1528]/95 border border-slate-200/90 dark:border-white/12 shadow-lg backdrop-blur-md"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary/10 dark:bg-cyan-400/15 text-primary dark:text-cyan-400 flex items-center justify-center">
                    <Store size={15} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white leading-none">
                      {isRTL ? "كاشير POS" : "POS Cashier"}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {isRTL ? "مزامنة فورية" : "Instant Sync"}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={{ x: nodeFarX, y: nodeNearY }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0B1528]/95 border border-slate-200/90 dark:border-white/12 shadow-lg backdrop-blur-md"
                >
                  <div className="w-7 h-7 rounded-lg bg-teal-500/10 dark:bg-teal-400/15 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                    <QrCode size={15} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white leading-none">
                      {isRTL ? "منيو QR" : "QR Menu"}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {isRTL ? "طلب مباشر" : "Direct Table Order"}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Main Showcase Picture — Smooth Spring 3D Leaning + Parallax */}
              <motion.div
                style={{
                  x: showcaseX,
                  y: showcaseY,
                  rotateX: showcaseRotateX,
                  rotateY: showcaseRotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative z-10 mx-auto max-w-[620px] rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#0A1324] shadow-[0_25px_70px_-20px_rgba(15,23,42,0.22)] dark:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] overflow-hidden"
              >
                <div className="relative w-full aspect-[16/10] bg-slate-100 dark:bg-[#070D1A]">
                  <Image
                    src="/mockups/web_dashboard.png"
                    alt={
                      isRTL
                        ? "لوحة تحكم متحكم السحابية"
                        : "Mot7km Cloud Dashboard"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>

              {/* Bottom Connected Nodes (Opposite Parallax) */}
              <div className="hidden md:flex items-center justify-between mt-5 relative z-20 px-2">
                <motion.div
                  style={{ x: nodeFarX, y: nodeFarY }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0B1528]/95 border border-slate-200/90 dark:border-white/12 shadow-lg backdrop-blur-md"
                >
                  <div className="w-7 h-7 rounded-lg bg-amber-500/10 dark:bg-amber-400/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <WifiOff size={15} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white leading-none">
                      {isRTL ? "وضع الأوفلاين" : "Offline Engine"}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {isRTL ? "حفظ تلقائي" : "Auto-Reconcile"}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  style={{ x: nodeNearX, y: nodeFarY }}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#0B1528]/95 border border-slate-200/90 dark:border-white/12 shadow-lg backdrop-blur-md"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Printer size={15} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900 dark:text-white leading-none">
                      {isRTL ? "مطبخ وطابعات" : "Kitchen Print"}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {isRTL ? "أقل من 0.8 ثانية" : "< 0.8s Routing"}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Moving Sponsors Marquee Divider */}
      <div className="relative border-t border-slate-200/80 dark:border-white/10 bg-white/55 dark:bg-white/[0.015] backdrop-blur-md py-5 overflow-hidden select-none z-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[#F4F6FB] dark:from-[#040812] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[#F4F6FB] dark:from-[#040812] to-transparent z-20"
        />

        <div className="container mx-auto px-4 md:px-8 max-w-7xl mb-3.5 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
          <ShieldCheck size={13} className="text-primary dark:text-cyan-400" />
          <span>{t("hero.trusted")}</span>
        </div>

        <div
          dir="ltr"
          className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-14 px-7 shrink-0">
              {SPONSORS.map((sponsor, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="group flex items-center gap-3 opacity-75 hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
                >
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={32}
                    height={32}
                    className="rounded-lg shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0"
                  />
                  <span className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white">
                    {sponsor.name}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 border-s border-slate-300 dark:border-white/15 ps-2.5">
                    {sponsor.tag}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
