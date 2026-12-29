"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  SlidersHorizontal,
  Palette,
  MessageCircle,
  Star,
  QrCode,
  ArrowRight,
  RotateCcw,
  Check,
  Clock,
  Plus,
  Minus,
  ExternalLink,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import LtrNumber from "@/components/ui/LtrNumber";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface ChapterItem {
  id:
    | "ai-importer"
    | "bulk-price"
    | "branding"
    | "whatsapp"
    | "reviews"
    | "standee";
  num: string;
  routeSlug: string;
  icon: LucideIcon;
  shortAr: string;
  shortEn: string;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export const ACT_ONE_CHAPTERS: readonly ChapterItem[] = [
  {
    id: "ai-importer",
    num: "01",
    routeSlug: "admin.mot7km.store/ai-import",
    icon: Sparkles,
    shortAr: "الـ AI",
    shortEn: "AI Import",
    badgeAr: "ذكاء اصطناعي",
    badgeEn: "AI IMPORTER",
    titleAr: "استيراد المنيو الورقي في 3 دقايق",
    titleEn: "AI Menu Importer in 3 Minutes",
    descAr:
      "صوّر المنيو الورقي والذكاء الاصطناعي يستخرج الأقسام والأصناف والأحجام والأسعار عربي وإنجليزي جاهزين للنشر.",
    descEn:
      "Snap your paper menu and AI extracts categories, items, sizes, and prices in Arabic & English ready to publish.",
  },
  {
    id: "bulk-price",
    num: "02",
    routeSlug: "admin.mot7km.store/bulk-pricing",
    icon: SlidersHorizontal,
    shortAr: "الأسعار",
    shortEn: "Bulk Price",
    badgeAr: "Undo 24h",
    badgeEn: "UNDO 24H",
    titleAr: "تعديل أسعار جماعي بضغطة واحدة",
    titleEn: "One-Click Bulk Price Editor",
    descAr:
      "ارفع أو عدّل قسم كامل بنسبة أو قيمة مع تقريب ذكي لأقرب 5 ج.م وإمكانية التراجع الكامل خلال 24 ساعة.",
    descEn:
      "Update entire categories by percentage or fixed amount with smart 5 EGP rounding and a 24-hour full undo safety net.",
  },
  {
    id: "branding",
    num: "03",
    routeSlug: "admin.mot7km.store/brand-studio",
    icon: Palette,
    shortAr: "الهوية",
    shortEn: "Branding",
    badgeAr: "10 قوالب",
    badgeEn: "10 TEMPLATES",
    titleAr: "Branding Studio بألوان اللوجو",
    titleEn: "Branding Studio & 10 Templates",
    descAr:
      "خصص منيو مطعمك بألوان شعارك تلقائياً مع تباين محسوب ومريح للعين عبر 10 قوالب مصممة للضيافة.",
    descEn:
      "Match your logo palette automatically with accessible contrast across 10 templates built for hospitality.",
  },
];

export const ACT_TWO_CHAPTERS: readonly ChapterItem[] = [
  {
    id: "whatsapp",
    num: "04",
    routeSlug: "menu.mot7km.store/whatsapp-order",
    icon: MessageCircle,
    shortAr: "واتساب",
    shortEn: "WhatsApp 0%",
    badgeAr: "0% عمولة",
    badgeEn: "0% FEES",
    titleAr: "طلبات واتساب مباشرة بـ 0% عمولة",
    titleEn: "Zero-Commission WhatsApp Orders",
    descAr:
      "استلم طلبات العملاء مرتّبة بكل التفاصيل والإضافات مباشرةً على واتساب مطعمك واحتفظ بكامل أرباحك.",
    descEn:
      "Receive structured orders with modifiers straight on your WhatsApp and keep 100% of every sale.",
  },
  {
    id: "reviews",
    num: "05",
    routeSlug: "menu.mot7km.store/review-boost",
    icon: Star,
    shortAr: "التقييمات",
    shortEn: "Reviews",
    badgeAr: "متوافق 100%",
    badgeEn: "POLICY SAFE",
    titleAr: "Google Review Boost شفاف",
    titleEn: "Compliant Google Review Boost",
    descAr:
      "رابط تقييم Google Maps يظهر بوضوح لكل عميل بدون أي حجب، مع قناة تواصل داخلية سريعة لتحسين الخدمة.",
    descEn:
      "Displays your Google Maps review link openly to every guest without gating, alongside a direct feedback channel.",
  },
  {
    id: "standee",
    num: "06",
    routeSlug: "admin.mot7km.store/qr-schedule",
    icon: QrCode,
    shortAr: "ستاند QR",
    shortEn: "QR & Promos",
    badgeAr: "جاهز للطباعة",
    badgeEn: "PRINT READY",
    titleAr: "QR Standee وعروض مجدولة",
    titleEn: "QR Standee & Scheduled Promos",
    descAr:
      "ملفات QR Standee PDF عالية الدقة للطاولات مع جدولة تلقائية لعروض Happy Hour والفطار والسحور.",
    descEn:
      "High-res print-ready table QR Standee PDFs plus automated scheduling for Happy Hour, Iftar, and Suhoor.",
  },
];

export const ALL_CHAPTERS: readonly ChapterItem[] = [
  ...ACT_ONE_CHAPTERS,
  ...ACT_TWO_CHAPTERS,
];

const AI_EXTRACTED_ITEMS = [
  {
    ar: "آيس سبانيش لاتيه",
    en: "Iced Spanish Latte",
    metaAr: "قهوة باردة • أحجام S / M / L • إضافات حليب",
    metaEn: "Iced Coffee • Sizes S / M / L • Milk add-ons",
    price: "95 · 115 · 135",
  },
  {
    ar: "سماش برجر أنجوس دبل",
    en: "Angus Double Smash",
    metaAr: "برجر • سنجل / دبل • صوص شيدر وجلابينو",
    metaEn: "Burgers • Single / Double • Cheddar & Jalapeno",
    price: "185 · 245",
  },
  {
    ar: "كروسان زبدة فرنسية",
    en: "French Butter Croissant",
    metaAr: "مخبوزات طازجة • سادة / شوكولاتة / فستق",
    metaEn: "Fresh Bakery • Plain / Chocolate / Pistachio",
    price: "95 · 125",
  },
  {
    ar: "سان سباستيان فستق",
    en: "Pistachio San Sebastian",
    metaAr: "حلويات • صوص شوكولاتة بلجيكي دافئ",
    metaEn: "Desserts • Warm Belgian chocolate pour",
    price: "145",
  },
] as const;

function AiImporterStage({ isRtl }: { isRtl: boolean }) {
  const [langMode, setLangMode] = useState<"dual" | "ar" | "en">("dual");

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sky-soft)]">
          <Sparkles size={13.5} aria-hidden="true" />
          <span>
            {isRtl
              ? "استخراج تلقائي للأقسام والأسعار"
              : "Automatic OCR Menu Extraction"}
          </span>
        </div>

        <div className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-white/[0.04] border border-white/[0.09]">
          {(
            [
              { id: "dual", label: "AR + EN" },
              { id: "ar", label: "عربي" },
              { id: "en", label: "EN" },
            ] as const
          ).map((tab) => {
            const active = langMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLangMode(tab.id)}
                className={`min-h-[32px] px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-white/[0.13] text-white ring-1 ring-inset ring-white/[0.15]"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        {AI_EXTRACTED_ITEMS.map((item, idx) => (
          <motion.div
            key={item.en}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.24,
              delay: idx * 0.035,
              ease: EASE_OUT_EXPO,
            }}
            className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[#040813]/72 border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">
                {langMode === "en" ? item.en : item.ar}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                {langMode === "dual"
                  ? `${item.en} • ${isRtl ? item.metaAr : item.metaEn}`
                  : langMode === "en"
                  ? item.metaEn
                  : item.metaAr}
              </div>
            </div>

            <div className="shrink-0 text-end">
              <LtrNumber
                variant="display"
                className="text-sm font-extrabold text-[var(--sky-soft)]"
              >
                {item.price}
              </LtrNumber>
              <span className="ms-1 text-[11px] text-[var(--text-subtle)]">
                {isRtl ? "ج.م" : "EGP"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5 text-[var(--teal-soft)] font-semibold">
          <Check size={14} aria-hidden="true" />
          {isRtl
            ? "جاهز للمراجعة والنشر بضغطة واحدة"
            : "Structured & ready for one-click publishing"}
        </span>
        <LtrNumber className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[var(--text-secondary)]">
          AR + EN OCR • ~3 MIN
        </LtrNumber>
      </div>
    </div>
  );
}

const BULK_BASE_ITEMS = [
  { ar: "آيس سبانيش لاتيه", en: "Iced Spanish Latte", catAr: "قهوة", catEn: "Coffee", base: 95 },
  { ar: "سماش تشيز برجر", en: "Smash Cheese Burger", catAr: "برجر", catEn: "Burgers", base: 165 },
  { ar: "ماتشا لاتيه بارد", en: "Iced Matcha Latte", catAr: "قهوة", catEn: "Coffee", base: 110 },
  { ar: "تشيز كيك فستق", en: "Pistachio Cheesecake", catAr: "حلويات", catEn: "Desserts", base: 140 },
] as const;

function BulkPriceStage({ isRtl }: { isRtl: boolean }) {
  const [pct, setPct] = useState<0 | 10 | 15 | 20>(15);
  const [roundTo5, setRoundTo5] = useState(true);

  const calcPrice = (base: number) => {
    const raw = base * (1 + pct / 100);
    return roundTo5 ? Math.round(raw / 5) * 5 : Math.round(raw);
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.09]">
          {([0, 10, 15, 20] as const).map((val) => {
            const active = pct === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setPct(val)}
                className={`min-h-[34px] px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--brand-ocean)]/45 text-white ring-1 ring-inset ring-[var(--mot7km-glow)]/40"
                    : "text-[var(--text-muted)] hover:text-white"
                }`}
              >
                <LtrNumber variant="display">
                  {val === 0 ? "0%" : `+${val}%`}
                </LtrNumber>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPct(0)}
          disabled={pct === 0}
          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.10] text-xs font-semibold text-[var(--teal-soft)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <RotateCcw size={12.5} aria-hidden="true" />
          <span>{isRtl ? "تراجع (Undo 24h)" : "Undo (24h)"}</span>
        </button>
      </div>

      <div className="space-y-2">
        {BULK_BASE_ITEMS.map((item) => {
          const next = calcPrice(item.base);
          return (
            <div
              key={item.en}
              className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[#040813]/72 border border-white/[0.08]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-sm font-semibold text-white truncate">
                  {isRtl ? item.ar : item.en}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10.5px] text-[var(--text-muted)] shrink-0">
                  {isRtl ? item.catAr : item.catEn}
                </span>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {pct > 0 && (
                  <LtrNumber
                    variant="display"
                    className="text-xs text-[var(--text-subtle)] line-through"
                  >
                    {item.base}
                  </LtrNumber>
                )}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${next}-${roundTo5}`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.14 }}
                    className="text-sm font-extrabold text-[var(--sky-soft)]"
                  >
                    <LtrNumber variant="display">
                      {next} {isRtl ? "ج.م" : "EGP"}
                    </LtrNumber>
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setRoundTo5((prev) => !prev)}
        className="w-full min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white/[0.035] hover:bg-white/[0.065] border border-white/[0.09] text-xs transition-colors cursor-pointer"
      >
        <span className="text-[var(--text-primary)] font-medium text-start">
          {isRtl
            ? "تقريب تلقائي لأقرب 5 ج.م"
            : "Auto-round to nearest 5 EGP"}
        </span>
        <span
          className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
            roundTo5
              ? "bg-[var(--mot7km-glow)]/45 justify-end"
              : "bg-white/[0.12] justify-start"
          }`}
        >
          <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
        </span>
      </button>
    </div>
  );
}

const BRAND_SWATCHES = [
  {
    id: "ocean",
    nameAr: "متحكم",
    nameEn: "Ocean",
    hex: "#38BDF8",
    onHex: "#050914",
    sampleAr: "روستري كافيه",
    sampleEn: "Roastery Cafe",
    tplAr: "قالب الكافيه المختص",
    tplEn: "Specialty Cafe Template",
  },
  {
    id: "espresso",
    nameAr: "إسبريسو",
    nameEn: "Espresso",
    hex: "#C89B6E",
    onHex: "#050914",
    sampleAr: "إسبريسو لاب",
    sampleEn: "Espresso Lab",
    tplAr: "قالب القهوة المختصة",
    tplEn: "Roastery Grid Layout",
  },
  {
    id: "emerald",
    nameAr: "إيميرالد",
    nameEn: "Emerald",
    hex: "#2DD4BF",
    onHex: "#050914",
    sampleAr: "ميزون جريل",
    sampleEn: "Maison Grill",
    tplAr: "قالب المطعم الفاخر",
    tplEn: "Fine Dining Editorial",
  },
  {
    id: "amber",
    nameAr: "بريوش",
    nameEn: "Brioche",
    hex: "#F59E0B",
    onHex: "#050914",
    sampleAr: "لو بريوش بيكري",
    sampleEn: "Le Brioche Bakery",
    tplAr: "قالب المخبز والحلويات",
    tplEn: "Bakery & Pastry List",
  },
] as const;

function BrandingStudioStage({ isRtl }: { isRtl: boolean }) {
  const [activeId, setActiveId] =
    useState<(typeof BRAND_SWATCHES)[number]["id"]>("ocean");
  const swatch =
    BRAND_SWATCHES.find((s) => s.id === activeId) ?? BRAND_SWATCHES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-medium text-[var(--text-muted)]">
            {isRtl ? "جرّب لون اللوجو:" : "Try logo color:"}
          </span>
          {BRAND_SWATCHES.map((s) => {
            const selected = s.id === activeId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                aria-label={isRtl ? s.nameAr : s.nameEn}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                  selected
                    ? "scale-110 ring-2 ring-white/85 ring-offset-2 ring-offset-[#070D1D]"
                    : "opacity-75 hover:opacity-100"
                }`}
                style={{ backgroundColor: s.hex }}
              >
                {selected && <Check size={13} style={{ color: s.onHex }} />}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-[11px] font-semibold text-[var(--teal-soft)]">
          <ShieldCheck size={12.5} aria-hidden="true" />
          <LtrNumber>WCAG AA Contrast ✓</LtrNumber>
        </span>
      </div>

      <div className="rounded-2xl bg-[#040813]/80 border border-white/[0.09] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center font-latin font-extrabold text-sm transition-colors duration-300 shadow-md shrink-0"
              style={{ backgroundColor: swatch.hex, color: swatch.onHex }}
            >
              M
            </span>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-white truncate">
                {isRtl ? swatch.sampleAr : swatch.sampleEn}
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                {isRtl ? swatch.tplAr : swatch.tplEn}
              </div>
            </div>
          </div>

          <span
            className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors duration-300 shrink-0"
            style={{ backgroundColor: swatch.hex, color: swatch.onHex }}
          >
            {isRtl ? "اطلب الآن" : "Order Now"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(isRtl
            ? ["الأكثر طلباً", "قهوة باردة", "مخبوزات", "حلويات"]
            : ["Popular", "Iced Coffee", "Bakery", "Desserts"]
          ).map((cat, idx) => (
            <span
              key={cat}
              className="px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300"
              style={
                idx === 0
                  ? {
                      backgroundColor: `${swatch.hex}24`,
                      color: swatch.hex,
                      border: `1px solid ${swatch.hex}55`,
                    }
                  : {
                      backgroundColor: "rgba(255,255,255,0.03)",
                      color: "var(--text-muted)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }
              }
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 mob-lg:grid-cols-2 gap-3 pt-1">
          {[
            { ar: "سبانيش لاتيه", en: "Spanish Latte", price: "115" },
            { ar: "كروسان فستق", en: "Pistachio Croissant", price: "125" },
          ].map((dish) => (
            <div
              key={dish.en}
              className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.07] flex items-center justify-between gap-2"
            >
              <span className="text-xs font-semibold text-white truncate">
                {isRtl ? dish.ar : dish.en}
              </span>
              <span
                className="text-xs font-extrabold transition-colors duration-300 shrink-0"
                style={{ color: swatch.hex }}
              >
                <LtrNumber variant="display">
                  {dish.price} {isRtl ? "ج.م" : "EGP"}
                </LtrNumber>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhatsAppOrderStage({ isRtl }: { isRtl: boolean }) {
  const [latteQty, setLatteQty] = useState(2);
  const [burgerQty, setBurgerQty] = useState(1);

  const total = latteQty * 115 + burgerQty * 220;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      <div className="space-y-3 flex flex-col justify-between">
        {[
          {
            ar: "آيس سبانيش لاتيه",
            en: "Iced Spanish Latte",
            metaAr: "حجم كبير • حليب لوز",
            metaEn: "Large • Oat Milk",
            price: 115,
            qty: latteQty,
            setQty: setLatteQty,
          },
          {
            ar: "سماش برجر أنجوس",
            en: "Angus Smash Burger",
            metaAr: "دبل • إكسترا شيدر",
            metaEn: "Double • Extra Cheddar",
            price: 220,
            qty: burgerQty,
            setQty: setBurgerQty,
          },
        ].map((item) => (
          <div
            key={item.en}
            className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#040813]/72 border border-white/[0.08]"
          >
            <div className="min-w-0">
              <div className="text-sm font-bold text-white truncate">
                {isRtl ? item.ar : item.en}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">
                {isRtl ? item.metaAr : item.metaEn}
              </div>
              <LtrNumber
                variant="display"
                className="text-xs font-bold text-[var(--sky-soft)] mt-1"
              >
                {item.price} {isRtl ? "ج.م" : "EGP"}
              </LtrNumber>
            </div>

            <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/[0.10] shrink-0">
              <button
                type="button"
                onClick={() => item.setQty(Math.max(0, item.qty - 1))}
                aria-label={isRtl ? "تقليل الكمية" : "Decrease quantity"}
                className="w-8 h-8 rounded-full hover:bg-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
              >
                <Minus size={13} />
              </button>
              <LtrNumber
                variant="display"
                className="text-xs font-extrabold text-white w-4 text-center"
              >
                {item.qty}
              </LtrNumber>
              <button
                type="button"
                onClick={() => item.setQty(Math.min(9, item.qty + 1))}
                aria-label={isRtl ? "زيادة الكمية" : "Increase quantity"}
                className="w-8 h-8 rounded-full hover:bg-white/[0.10] flex items-center justify-center text-white cursor-pointer"
              >
                <Plus size={13} />
              </button>
            </div>
          </div>
        ))}

        <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[var(--whatsapp-green)]/12 border border-[var(--whatsapp-green)]/28 text-xs">
          <span className="font-semibold text-[var(--color-whatsapp)]">
            {isRtl ? "عمولة المنصة" : "Platform Fee"}
          </span>
          <LtrNumber
            variant="display"
            className="font-extrabold text-[var(--color-whatsapp)]"
          >
            0% (0 {isRtl ? "ج.م" : "EGP"})
          </LtrNumber>
        </div>
      </div>

      <div className="rounded-2xl bg-[#071314]/88 border border-[var(--whatsapp-green)]/28 p-4 flex flex-col justify-between text-xs">
        <div>
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--color-whatsapp)]">
              <MessageCircle size={14} aria-hidden="true" />
              {isRtl ? "رسالة واتساب منظّمة" : "Structured Order"}
            </span>
            <span className="text-[10.5px] text-[var(--text-subtle)]">
              {isRtl ? "مباشرة لرقمك" : "Direct"}
            </span>
          </div>

          <div className="space-y-2 text-[var(--text-secondary)] leading-relaxed">
            {latteQty > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  <LtrNumber variant="display" className="text-white font-bold">
                    {latteQty}x
                  </LtrNumber>{" "}
                  {isRtl ? "آيس سبانيش لاتيه (كبير)" : "Iced Spanish Latte (L)"}
                </span>
                <LtrNumber variant="display" className="text-white font-semibold">
                  {latteQty * 115}
                </LtrNumber>
              </div>
            )}
            {burgerQty > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  <LtrNumber variant="display" className="text-white font-bold">
                    {burgerQty}x
                  </LtrNumber>{" "}
                  {isRtl ? "سماش برجر أنجوس (دبل)" : "Angus Smash Burger (2x)"}
                </span>
                <LtrNumber variant="display" className="text-white font-semibold">
                  {burgerQty * 220}
                </LtrNumber>
              </div>
            )}
            {latteQty === 0 && burgerQty === 0 && (
              <div className="text-[var(--text-subtle)] py-4 text-center">
                {isRtl ? "أضف صنف لتجربة الطلب" : "Add an item to preview ticket"}
              </div>
            )}
          </div>
        </div>

        <div className="pt-3 mt-4 border-t border-white/[0.08] flex items-center justify-between">
          <span className="text-[var(--text-muted)] font-medium">
            {isRtl ? "صافي دخل مطعمك:" : "Your Net Revenue:"}
          </span>
          <LtrNumber
            variant="display"
            className="text-base font-extrabold text-white"
          >
            {total} {isRtl ? "ج.م" : "EGP"}
          </LtrNumber>
        </div>
      </div>
    </div>
  );
}

function GoogleReviewStage({ isRtl }: { isRtl: boolean }) {
  const [stars, setStars] = useState(5);

  return (
    <div className="rounded-2xl bg-[#040813]/75 border border-white/[0.09] p-4 sm:p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/[0.08]">
        <div>
          <div className="text-sm sm:text-base font-bold text-white">
            {isRtl ? "كيف كانت تجربتك اليوم؟" : "How was your visit today?"}
          </div>
          <div className="text-xs text-[var(--text-muted)] mt-0.5">
            {isRtl
              ? "جرّب الضغط على أي تقييم وشوف الشفافية الكاملة"
              : "Tap any star rating to see transparent policy compliance"}
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-[11px] font-semibold text-[var(--teal-soft)]">
          <ShieldCheck size={13} aria-hidden="true" />
          <span>{isRtl ? "متوافق 100% مع Google" : "100% Policy Safe"}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[1, 2, 3, 4, 5].map((value) => {
          const filled = value <= stars;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setStars(value)}
              aria-label={isRtl ? `تقييم ${value} نجوم` : `Rate ${value} stars`}
              className="w-11 h-11 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.07] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
            >
              <Star
                size={21}
                className={
                  filled
                    ? "text-[var(--founding-gold)] fill-[var(--founding-gold)]"
                    : "text-[var(--text-subtle)]"
                }
              />
            </button>
          );
        })}
        <LtrNumber
          variant="display"
          className="ms-2 text-sm font-extrabold text-white"
        >
          {stars}.0 / 5
        </LtrNumber>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-white/[0.06] border border-white/[0.14] flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-white">
              {isRtl ? "قيّمنا على Google Maps" : "Review on Google Maps"}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
              {isRtl ? "متاح دائماً لكل التقييمات" : "Always open for all ratings"}
            </div>
          </div>
          <ExternalLink
            size={15}
            className="text-[var(--sky-soft)] shrink-0"
            aria-hidden="true"
          />
        </div>

        <div
          className={`p-3.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${
            stars <= 3
              ? "bg-[var(--brand-ocean)]/25 border-[var(--mot7km-glow)]/45"
              : "bg-white/[0.025] border-white/[0.08]"
          }`}
        >
          <div>
            <div className="text-xs font-bold text-white">
              {isRtl ? "ملاحظة سريعة للإدارة" : "Direct note to manager"}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
              {isRtl ? "لحل أي مشكلة فوراً" : "Resolve any issue instantly"}
            </div>
          </div>
          <MessageCircle
            size={15}
            className="text-[var(--teal-soft)] shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

const PROMO_SLOTS = [
  {
    id: "happy",
    labelAr: "Happy Hour",
    labelEn: "Happy Hour",
    timeAr: "4:00 م – 8:00 م",
    timeEn: "4:00 PM – 8:00 PM",
    offerAr: "خصم 20% على القهوة الباردة والسموزي",
    offerEn: "20% off all Iced Coffee & Smoothies",
  },
  {
    id: "iftar",
    labelAr: "فطار رمضان",
    labelEn: "Iftar Menu",
    timeAr: "5:00 م – 8:00 م",
    timeEn: "5:00 PM – 8:00 PM",
    offerAr: "قسم صواني وعروض الفطار يظهر تلقائياً",
    offerEn: "Iftar platters section auto-publishes",
  },
  {
    id: "suhoor",
    labelAr: "السحور",
    labelEn: "Suhoor",
    timeAr: "11:00 م – 3:00 ص",
    timeEn: "11:00 PM – 3:00 AM",
    offerAr: "منيو السحور يتفعّل في ميعاده ويختفي تلقائياً",
    offerEn: "Suhoor menu activates & hides on schedule",
  },
] as const;

function StandeePromoStage({ isRtl }: { isRtl: boolean }) {
  const [slotId, setSlotId] =
    useState<(typeof PROMO_SLOTS)[number]["id"]>("happy");
  const slot = PROMO_SLOTS.find((s) => s.id === slotId) ?? PROMO_SLOTS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-white/[0.08]">
        {PROMO_SLOTS.map((s) => {
          const active = s.id === slotId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlotId(s.id)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-white/[0.12] text-white ring-1 ring-inset ring-white/[0.16]"
                  : "text-[var(--text-muted)] hover:text-white bg-white/[0.03] border border-white/[0.07]"
              }`}
            >
              {isRtl ? s.labelAr : s.labelEn}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#040813]/75 border border-white/[0.09] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
        <div className="w-[100px] shrink-0 rounded-2xl bg-white p-3 flex flex-col items-center gap-1.5 shadow-lg">
          <QrCode size={60} className="text-[#050914]" aria-hidden="true" />
          <span className="text-[10px] font-extrabold text-[#050914]">
            {isRtl ? "طاولة 04" : "TABLE 04"}
          </span>
        </div>

        <div className="flex-1 text-center sm:text-start">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--brand-ocean)]/25 border border-[var(--mot7km-glow)]/35 text-xs font-semibold text-[var(--sky-soft)] mb-2.5">
            <Clock size={12.5} aria-hidden="true" />
            <span>{isRtl ? slot.timeAr : slot.timeEn}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.16 }}
              className="font-display font-bold text-base text-white mb-1.5"
            >
              {isRtl ? slot.offerAr : slot.offerEn}
            </motion.div>
          </AnimatePresence>

          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {isRtl
              ? "حمّل ملف QR Standee PDF بدقة الطباعة للطاولات، وجدول عروضك مرة واحدة بتوقيت القاهرة."
              : "Download print-ready QR Standee PDFs for every table and schedule recurring promos in Cairo time."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function renderStageWidget(id: ChapterItem["id"], isRtl: boolean) {
  switch (id) {
    case "ai-importer":
      return <AiImporterStage isRtl={isRtl} />;
    case "bulk-price":
      return <BulkPriceStage isRtl={isRtl} />;
    case "branding":
      return <BrandingStudioStage isRtl={isRtl} />;
    case "whatsapp":
      return <WhatsAppOrderStage isRtl={isRtl} />;
    case "reviews":
      return <GoogleReviewStage isRtl={isRtl} />;
    case "standee":
      return <StandeePromoStage isRtl={isRtl} />;
  }
}

export function FeaturesHeader({ isRtl }: { isRtl: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-9 sm:mb-12 lg:mb-16"
    >
      <div className="lg:col-span-7">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
          <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
            02
          </LtrNumber>
          <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
          <Sparkles
            size={13}
            className="text-[var(--mot7km-glow)] shrink-0"
            aria-hidden="true"
          />
          <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
            {isRtl ? "قدرات النظام" : "PLATFORM CAPABILITIES"}
          </span>
        </div>

        <h2
          className={`font-display font-extrabold text-[clamp(1.6rem,3vw,2.55rem)] heading-metallic ${
            isRtl
              ? "leading-[1.28] tracking-normal"
              : "leading-[1.14] tracking-[-0.025em]"
          }`}
        >
          {isRtl ? (
            <>
              كل أدوات إدارة منيو مطعمك.{" "}
              <span className="heading-metallic-muted">
                في تجربة واحدة متكاملة.
              </span>
            </>
          ) : (
            <>
              Every tool to run your menu.{" "}
              <span className="heading-metallic-muted">
                In one cohesive workspace.
              </span>
            </>
          )}
        </h2>
      </div>

      <div className="lg:col-span-5">
        <p className="text-sm sm:text-[15.5px] text-[var(--text-secondary)] leading-[1.7] max-w-[46ch] lg:ms-auto">
          {isRtl
            ? "اختار أو اسكرول على أي ميزة عشان تستعرضها وتجرّبها بشكل حي جوه الاستوديو الزجاجي."
            : "Tap or scroll any capability to test its live interactive preview inside the frosted studio."}
        </p>
      </div>
    </motion.div>
  );
}

export function FeaturesBottomCta({
  isRtl,
  isOnFeaturesPage,
}: {
  isRtl: boolean;
  isOnFeaturesPage: boolean;
}) {
  if (isOnFeaturesPage) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="mt-12 sm:mt-16 lg:mt-18 flex justify-center"
    >
      <div className="glass-bezel rounded-2xl inline-block w-full sm:w-auto">
        <div className="glass-obsidian rounded-[15px] px-4 py-3 sm:ps-6 sm:pe-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center sm:text-start">
          <span className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
            {isRtl
              ? "عايز تشوف باقي المميزات والتفاصيل الكاملة؟"
              : "Want to explore every feature in full detail?"}
          </span>

          <Link
            href="/features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-5 rounded-xl btn-primary font-display font-bold text-xs sm:text-[13.5px] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
          >
            <span>
              {isRtl ? "استكشف باقي المميزات" : "Explore All Features"}
            </span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
