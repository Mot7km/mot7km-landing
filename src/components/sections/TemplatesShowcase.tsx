"use client";

import { useRef, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Coffee,
  Croissant,
  Flame,
  UtensilsCrossed,
  ExternalLink,
  Smartphone,
  ArrowRight,
  QrCode,
  Sparkles,
} from "lucide-react";
import { LIVE_TEMPLATES } from "@/lib/constants";
import { generateQrMatrix } from "@/lib/qr";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TEMPLATE_ICONS = {
  cafe: Coffee,
  bakery: Croissant,
  qsr: Flame,
  dining: UtensilsCrossed,
} as const;

const TEMPLATE_HIGHLIGHTS = {
  cafe: {
    ar: ["خيارات ساخن / بارد", "أحجام S / M / L", "إضافات الحليب والسيروب"],
    en: ["Hot / Iced toggles", "S / M / L sizing", "Milk & syrup add-ons"],
  },
  bakery: {
    ar: ["حجم التورتة وعدد الأفراد", "وقت تجهيز الطلب المسبق", "صور عالية الدقة"],
    en: ["Cake serving sizes", "Pre-order lead time", "High-res pastry view"],
  },
  qsr: {
    ar: ["أسعار قبل وبعد الخصم", "شريط إضافات وكومبو", "طلب سريع بضغطة"],
    en: ["Compare-at pricing", "Combo upsell strip", "One-tap quick add"],
  },
  dining: {
    ar: ["وسم اختيارات الشيف", "تنبيهات الحساسية والمكونات", "تنسيق تحريري راقٍ"],
    en: ["Chef's Choice tags", "Allergen & dietary badges", "Editorial list flow"],
  },
} as const;

function QrSvg({ url, label }: { url: string; label: string }) {
  const matrix = useMemo(() => generateQrMatrix(url), [url]);
  const size = matrix.length;
  const quiet = 2;
  const total = size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={label}
      className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white p-1.5 shadow-[0_10px_28px_rgba(2,6,23,0.45)] shrink-0"
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width={1}
              height={1}
              fill="#050914"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function TemplatesShowcase() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Smooth scroll-linked 3D stage elevation & phone parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  const stageY = useTransform(
    smoothScroll,
    [0, 0.45],
    prefersReducedMotion ? [0, 0] : [28, 0]
  );
  const stageScale = useTransform(
    smoothScroll,
    [0, 0.45],
    prefersReducedMotion ? [1, 1] : [0.97, 1]
  );
  const activePhoneY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -18]
  );
  const sidePhonesY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [32, -10]
  );

  const count = LIVE_TEMPLATES.length;
  const activeTemplate = LIVE_TEMPLATES[activeIndex] ?? LIVE_TEMPLATES[0];
  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const prevTemplate = LIVE_TEMPLATES[prevIndex];
  const nextTemplate = LIVE_TEMPLATES[nextIndex];

  const ActiveIcon = TEMPLATE_ICONS[activeTemplate.id];
  const highlights = TEMPLATE_HIGHLIGHTS[activeTemplate.id];
  const isOnDemoPage = pathname === "/demo";

  return (
    <section
      ref={sectionRef}
      id="templates"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      {/* Dynamic Template-Matched Volumetric Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[920px] h-[540px] -z-10 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 62% 55% at 50% 52%, rgba(${activeTemplate.accentRgb}, 0.16) 0%, rgba(24, 138, 194, 0.07) 45%, transparent 76%)`,
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10">
        {/* Centered Editorial Header (Intentional contrast after Start-Aligned Phases 3 & 4) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="text-center max-w-3xl mx-auto mb-9 sm:mb-11"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
            <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
              03
            </LtrNumber>
            <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
            <QrCode
              size={13}
              className="text-[var(--mot7km-glow)] shrink-0"
              aria-hidden="true"
            />
            <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
              {isRtl ? "نماذج حيّة تفاعلية" : "LIVE STOREFRONT TEMPLATES"}
            </span>
          </div>

          <h2
            className={`font-display font-extrabold text-[clamp(1.65rem,3.1vw,2.65rem)] heading-metallic mb-3.5 ${
              isRtl
                ? "leading-[1.26] tracking-normal"
                : "leading-[1.12] tracking-[-0.025em]"
            }`}
          >
            {isRtl ? (
              <>
                اختار القالب اللي يناسب{" "}
                <span className="text-accent-sky">هوية مطعمك</span>
              </>
            ) : (
              <>
                Pick a template tailored to{" "}
                <span className="text-accent-sky">your venue</span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
            {isRtl
              ? "بدّل بين القوالب أو امسح كود الـ QR بموبايلك وجرّب المنيو الحيّ فوراً بدون تنزيل أي تطبيق."
              : "Switch between industry presets or scan the live QR code with your phone to experience an app-less storefront."}
          </p>
        </motion.div>

        {/* Navbar-Matched Machined Specular Glass Category Switcher */}
        <div className="flex justify-center mb-10">
          <div
            className="inline-block max-w-full rounded-full p-[1px] shadow-[0_14px_38px_rgba(2,6,23,0.65)]"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.03) 100%)",
            }}
          >
            <div
              role="tablist"
              aria-label={isRtl ? "قوالب المنيو" : "Menu templates"}
              className="flex items-center gap-0.5 p-1.5 rounded-full backdrop-blur-2xl overflow-x-auto hide-scrollbar"
              style={{
                background:
                  "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
              }}
            >
              {LIVE_TEMPLATES.map((tpl, idx) => {
                const Icon = TEMPLATE_ICONS[tpl.id];
                const selected = idx === activeIndex;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13.5px] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                      selected
                        ? "font-semibold text-white"
                        : "font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="templates-machined-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-inset ring-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_4px_14px_rgba(2,6,23,0.48)]"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background: `radial-gradient(75% 95% at 50% 0%, rgba(${tpl.accentRgb}, 0.30) 0%, transparent 75%)`,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
                        />
                      </motion.span>
                    )}

                    <Icon
                      size={14.5}
                      aria-hidden="true"
                      className="relative z-10 shrink-0"
                      style={{
                        color: selected ? tpl.accentVar : undefined,
                      }}
                    />
                    <span className="relative z-10">
                      {isRtl ? tpl.nameAr : tpl.nameEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll-Driven Machined Frosted Obsidian Showcase Panel */}
        <motion.div
          style={{ y: stageY, scale: stageScale }}
          className="max-w-6xl mx-auto"
        >
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[28px]"
            innerRadiusClass="rounded-[26.5px]"
            innerClassName="p-6 sm:p-8 lg:p-11"
          >
            {/* Soft Inner Template-Color Studio Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 end-0 w-[520px] h-[440px] transition-all duration-700"
              style={{
                background: `radial-gradient(ellipse 65% 65% at 60% 42%, rgba(${activeTemplate.accentRgb}, 0.22) 0%, transparent 72%)`,
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* START COLUMN (6 cols): Editorial Template Info + Scannable QR Pass */}
              <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-start">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTemplate.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="w-full flex flex-col items-center lg:items-start"
                  >
                    {/* Category & Layout Pill */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] mb-4">
                      <ActiveIcon
                        size={13.5}
                        style={{ color: activeTemplate.accentVar }}
                        aria-hidden="true"
                      />
                      <span>
                        {isRtl ? activeTemplate.nameAr : activeTemplate.nameEn}
                      </span>
                      <span aria-hidden="true" className="opacity-35">
                        •
                      </span>
                      <LtrNumber className="text-[11px] text-[var(--text-muted)]">
                        {isRtl
                          ? activeTemplate.layoutAr
                          : activeTemplate.layoutEn}
                      </LtrNumber>
                    </div>

                    {/* Sample Venue Title */}
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-3">
                      {isRtl
                        ? activeTemplate.sampleBrandAr
                        : activeTemplate.sampleBrandEn}
                    </h3>

                    <p className="text-sm sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.7] max-w-[44ch] mb-5">
                      {isRtl ? activeTemplate.descAr : activeTemplate.descEn}
                    </p>

                    {/* Tailored Feature Chips */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-7">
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

                    {/* Machined Frosted QR Pass Card */}
                    <div className="w-full max-w-md rounded-2xl bg-[#040813]/75 backdrop-blur-md border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
                      <QrSvg
                        url={activeTemplate.url}
                        label={
                          isRtl
                            ? `كود QR لمعاينة منيو ${activeTemplate.sampleBrandAr}`
                            : `QR code for ${activeTemplate.sampleBrandEn} live menu`
                        }
                      />

                      <div className="flex flex-col items-center sm:items-start text-center sm:text-start gap-2 flex-1 min-w-0">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sky-soft)]">
                          <Smartphone
                            size={13.5}
                            className="shrink-0"
                            aria-hidden="true"
                          />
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
                          <span>
                            {isRtl ? "افتح المنيو الحيّ" : "Open Live Menu"}
                          </span>
                          <ExternalLink
                            size={12.5}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* END COLUMN (6 cols): 3-Phone Depth Gallery Stage with Clickable Adjacent Peeks */}
              <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
                {/* Previous Template Peek (Clickable Back-Start Phone) */}
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(prevIndex)}
                  aria-label={
                    isRtl
                      ? `عرض قالب ${prevTemplate.nameAr}`
                      : `View ${prevTemplate.nameEn} template`
                  }
                  style={{ y: sidePhonesY }}
                  className="hidden sm:block absolute start-2 xl:start-4 w-36 sm:w-44 opacity-30 hover:opacity-55 transition-all duration-300 -rotate-6 scale-90 hover:scale-95 cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-3xl"
                >
                  <Image
                    src={prevTemplate.image}
                    alt=""
                    width={600}
                    height={1200}
                    sizes="176px"
                    loading="lazy"
                    className="w-full h-auto drop-shadow-[0_20px_40px_rgba(2,6,23,0.85)]"
                  />
                </motion.button>

                {/* Next Template Peek (Clickable Back-End Phone) */}
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(nextIndex)}
                  aria-label={
                    isRtl
                      ? `عرض قالب ${nextTemplate.nameAr}`
                      : `View ${nextTemplate.nameEn} template`
                  }
                  style={{ y: sidePhonesY }}
                  className="hidden sm:block absolute end-2 xl:end-4 w-36 sm:w-44 opacity-30 hover:opacity-55 transition-all duration-300 rotate-6 scale-90 hover:scale-95 cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-3xl"
                >
                  <Image
                    src={nextTemplate.image}
                    alt=""
                    width={600}
                    height={1200}
                    sizes="176px"
                    loading="lazy"
                    className="w-full h-auto drop-shadow-[0_20px_40px_rgba(2,6,23,0.85)]"
                  />
                </motion.button>

                {/* Active Hero Phone (Front-Center with Scroll Parallax) */}
                <motion.div
                  style={{ y: activePhoneY }}
                  className="relative z-20 w-[215px] sm:w-[248px]"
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
                        sizes="(max-width: 640px) 215px, 248px"
                        loading="lazy"
                        className="w-full h-auto drop-shadow-[0_32px_68px_rgba(2,6,23,0.95)]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Quiet Editorial Link to /demo (Luxury Restraint — avoids repeating heavy CTA bar) */}
        {!isOnDemoPage && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.10] hover:border-[#38BDF8]/40 text-xs sm:text-sm font-display font-semibold text-[var(--sky-soft)] hover:text-white transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
            >
              <span>
                {isRtl
                  ? "شاهد كل القوالب الـ 10 والنماذج الحيّة"
                  : "Explore all 10 templates & live demos"}
              </span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0"
              />
            </Link>
          </div>
        )}
      </div>

      {/* Hairline Section Divider */}
      <div className="divider-hairline absolute bottom-0 inset-x-0" />
    </section>
  );
}
