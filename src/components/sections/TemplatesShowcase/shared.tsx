"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Coffee,
  Croissant,
  Flame,
  UtensilsCrossed,
  QrCode,
  ArrowRight,
} from "lucide-react";
import { LIVE_TEMPLATES } from "@/lib/constants";
import { generateQrMatrix } from "@/lib/qr";
import LtrNumber from "@/components/ui/LtrNumber";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TEMPLATE_ICONS = {
  cafe: Coffee,
  bakery: Croissant,
  qsr: Flame,
  dining: UtensilsCrossed,
} as const;

export const TEMPLATE_HIGHLIGHTS = {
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

export function QrSvg({
  url,
  label,
  sizeClass = "w-24 h-24 sm:w-28 sm:h-28",
}: {
  url: string;
  label: string;
  sizeClass?: string;
}) {
  const matrix = useMemo(() => generateQrMatrix(url), [url]);
  const size = matrix.length;
  const quiet = 2;
  const total = size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={label}
      className={`${sizeClass} rounded-xl bg-white p-1.5 shadow-[0_10px_28px_rgba(2,6,23,0.45)] shrink-0`}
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

export function TemplatesHeader({ isRtl }: { isRtl: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="text-center max-w-3xl mx-auto mb-8 sm:mb-11"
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

      <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
        {isRtl
          ? "بدّل بين القوالب وجرّب المنيو الحيّ فوراً بدون تنزيل أي تطبيق."
          : "Switch between industry presets and experience a live app-less storefront immediately."}
      </p>
    </motion.div>
  );
}

export function TemplatesTabs({
  isRtl,
  activeIndex,
  onSelect,
  layoutId,
}: {
  isRtl: boolean;
  activeIndex: number;
  onSelect: (idx: number) => void;
  layoutId: string;
}) {
  return (
    <div className="flex justify-center mb-8 sm:mb-10">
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
                onClick={() => onSelect(idx)}
                className={`relative inline-flex items-center gap-2 min-h-[42px] sm:min-h-[40px] px-4 sm:px-5 rounded-full text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                  selected
                    ? "font-semibold text-white"
                    : "font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={layoutId}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.28), inset 0 0 0 1px rgba(${tpl.accentRgb}, 0.44), 0 4px 16px rgba(2,6,23,0.48)`,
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
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-px"
                      style={{
                        background: `linear-gradient(to right, transparent, rgba(${tpl.accentRgb}, 0.92), transparent)`,
                      }}
                    />
                  </motion.span>
                )}

                <Icon
                  size={14.5}
                  aria-hidden="true"
                  className="relative z-10 shrink-0"
                  style={{ color: selected ? tpl.accentVar : undefined }}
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
  );
}

export function TemplatesDemoLink({
  isRtl,
  isOnDemoPage,
}: {
  isRtl: boolean;
  isOnDemoPage: boolean;
}) {
  if (isOnDemoPage) return null;
  return (
    <div className="mt-9 sm:mt-10 flex justify-center">
      <Link
        href="/demo"
        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.10] hover:border-[#38BDF8]/40 text-xs sm:text-sm font-display font-semibold text-[var(--sky-soft)] hover:text-white transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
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
  );
}
