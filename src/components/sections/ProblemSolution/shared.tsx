"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  Sparkles,
  RotateCcw,
  MessageCircle,
  Clock,
  FileWarning,
  ScanLine,
} from "lucide-react";
import LtrNumber from "@/components/ui/LtrNumber";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MORPH_ROWS = [
  {
    key: "pricing",
    threshold: 0.22,
    labelAr: "تحديث الأسعار",
    labelEn: "Price Updates",
    beforeAr: "إعادة طباعة المنيو مع كل تغيير أسعار وتكلفة متكررة",
    beforeEn: "Reprinting paper menus on every price shift",
    afterAr: "تعديل قسم كامل بضغطة وتقريب لأقرب 5 ج.م مع Undo 24h",
    afterEn: "One-click category bulk edits with smart rounding & 24h Undo",
  },
  {
    key: "brand",
    threshold: 0.44,
    labelAr: "الهوية البصرية",
    labelEn: "Brand Presence",
    beforeAr: "ستيكر أبيض وشطب يدوي بيضعف شكل المكان قدام العميل",
    beforeEn: "Price stickers and crossed-out ink cheapen your brand",
    afterAr: "منيو ديجيتال مصمم تلقائياً بألوان اللوجو وهوية مطعمك",
    afterEn: "Luxury digital storefront auto-matched to your logo colors",
  },
  {
    key: "experience",
    threshold: 0.66,
    labelAr: "سرعة التصفح",
    labelEn: "Guest Speed",
    beforeAr: "ملف PDF تقيل وبطيء العميل يضطر يكبّر فيه بصعوبة",
    beforeEn: "Heavy 18 MB PDFs forcing guests to pinch-zoom on mobile",
    afterAr: "منيو QR فوري يفتح في أقل من ثانية بدون تنزيل تطبيق",
    afterEn: "Instant app-less QR menu opening smoothly in under a second",
  },
  {
    key: "orders",
    threshold: 0.84,
    labelAr: "استقبال الطلبات",
    labelEn: "Direct Orders",
    beforeAr: "مكالمات غير واضحة وأخطاء متكررة في الأصناف والإضافات",
    beforeEn: "Unclear phone orders and recurring modifier mistakes",
    afterAr: "طلبات واتساب مرتّبة بكل التفاصيل والإضافات بـ 0% عمولة",
    afterEn: "Structured WhatsApp orders with add-ons at 0% commission",
  },
] as const;

export const MENU_ITEMS = [
  {
    nameAr: "آيس سبانيش لاتيه",
    nameEn: "Iced Spanish Latte",
    catAr: "قهوة باردة",
    catEn: "Iced Coffee",
    oldPrices: ["85", "95"],
    basePrice: 115,
    bumpedPrice: 125,
    stickerClass: "-rotate-2 bg-[#FEF08A] text-[#050914]",
  },
  {
    nameAr: "سماش برجر أنجوس",
    nameEn: "Angus Smash Burger",
    catAr: "برجر",
    catEn: "Burgers",
    oldPrices: ["180"],
    basePrice: 220,
    bumpedPrice: 240,
    stickerClass: "rotate-1 bg-slate-100 text-[#050914]",
  },
  {
    nameAr: "كروسان زبدة فرنسية",
    nameEn: "French Butter Croissant",
    catAr: "مخبوزات",
    catEn: "Bakery",
    oldPrices: [],
    basePrice: 95,
    bumpedPrice: 105,
    soldOutBefore: true,
    stickerClass: "",
  },
] as const;

export function ComparisonEyebrow({
  isRtl,
  showScrollHint = false,
}: {
  isRtl: boolean;
  showScrollHint?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 mb-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md">
        <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
          01
        </LtrNumber>
        <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
        <ScanLine
          size={13}
          className="text-[var(--mot7km-glow)] shrink-0"
          aria-hidden="true"
        />
        <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
          {isRtl ? "التحوّل مع متحكم" : "THE TRANSFORMATION"}
        </span>
      </div>

      {showScrollHint && (
        <span className="inline-flex items-center text-[11.5px] font-medium text-[var(--text-subtle)]">
          {isRtl ? "اسكرول لتشاهد التحوّل" : "Scroll to transform"}
        </span>
      )}
    </div>
  );
}

export function ComparisonHeadline({ isRtl }: { isRtl: boolean }) {
  return (
    <>
      <h2
        className={`font-display font-extrabold text-[clamp(1.55rem,2.85vw,2.45rem)] heading-metallic mb-3.5 ${
          isRtl
            ? "leading-[1.28] tracking-normal"
            : "leading-[1.12] tracking-[-0.025em]"
        }`}
      >
        {isRtl ? (
          <>
            من المنيو الورقي المكلف
            <br />
            <span className="text-accent-sky">إلى منيو رقمي بضغطة واحدة</span>
          </>
        ) : (
          <>
            From costly paper menus
            <br />
            <span className="text-accent-sky">to instant digital control</span>
          </>
        )}
      </h2>

      <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.7] mb-6 max-w-[44ch]">
        {isRtl
          ? "شوف إزاي منيو مطعمك بيتحول من ورق وستيكرات وPDF بطيء لواجهة ديجيتال فاخرة تتحكم فيها من موبايلك."
          : "Watch a cluttered paper & PDF menu transform in real time into a fast, branded digital storefront you control from your phone."}
      </p>
    </>
  );
}

export function MorphRowsList({
  isRtl,
  completedCount,
}: {
  isRtl: boolean;
  completedCount: number;
}) {
  return (
    <div className="divide-y divide-white/[0.06]">
      {MORPH_ROWS.map((row, idx) => {
        const transformed = idx < completedCount;
        return (
          <div
            key={row.key}
            className="py-3 first:pt-0 last:pb-0 flex items-start gap-3 transition-opacity duration-300"
          >
            <span
              className={`mt-0.5 flex items-center justify-center w-6 h-6 rounded-full border transition-all duration-300 shrink-0 ${
                transformed
                  ? "bg-[var(--mot7km-glow)]/16 border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] shadow-[0_0_14px_rgba(56,189,248,0.28)]"
                  : "bg-[var(--rose-pain)]/10 border-[var(--rose-pain)]/25 text-[var(--rose-soft)]"
              }`}
            >
              {transformed ? (
                <Check size={12} aria-hidden="true" />
              ) : (
                <X size={12} aria-hidden="true" />
              )}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className={`text-[11px] font-semibold transition-colors duration-300 ${
                    transformed
                      ? "text-[var(--sky-soft)]"
                      : "text-[var(--text-subtle)]"
                  }`}
                >
                  {isRtl ? row.labelAr : row.labelEn}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={transformed ? "after" : "before"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className={`text-sm leading-relaxed ${
                    transformed
                      ? "text-[var(--text-primary)] font-medium"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {transformed
                    ? isRtl
                      ? row.afterAr
                      : row.afterEn
                    : isRtl
                    ? row.beforeAr
                    : row.beforeEn}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Mot7kmLiveLayer({
  isRtl,
  priceBumped,
  onToggleBump,
}: {
  isRtl: boolean;
  priceBumped: boolean;
  onToggleBump: () => void;
}) {
  return (
    <div className="p-4 sm:p-7 lg:p-8 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[420px] h-[180px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 70% at 50% 0%, rgba(56, 189, 248, 0.16) 0%, transparent 78%)",
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-4 sm:mb-5 border-b border-white/[0.08] relative z-10 min-h-[56px]">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[linear-gradient(135deg,var(--brand-ocean),var(--brand-sky))] font-latin font-extrabold text-sm text-white shadow-[0_6px_18px_rgba(24,138,194,0.35)] shrink-0">
            R
          </span>
          <div className="leading-tight min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm sm:text-base text-white truncate">
                {isRtl ? "روستري كافيه" : "Roastery Cafe"}
              </span>
              <span className="hidden mob-lg:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.10] text-[10px] font-medium text-[var(--color-success)] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
                {isRtl ? "مفتوح الآن" : "Live"}
              </span>
            </div>
            <LtrNumber className="text-[11px] text-[var(--text-muted)]">
              menu.mot7km.store/roastery
            </LtrNumber>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleBump}
          className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
            priceBumped
              ? "bg-white/[0.10] hover:bg-white/[0.16] border border-white/[0.18] text-white"
              : "bg-[var(--brand-ocean)]/30 hover:bg-[var(--brand-ocean)]/45 border border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
          }`}
        >
          {priceBumped ? (
            <>
              <RotateCcw size={12} aria-hidden="true" />
              <span>{isRtl ? "تراجع (Undo)" : "Undo 24h"}</span>
            </>
          ) : (
            <>
              <Sparkles size={12} aria-hidden="true" />
              <span>{isRtl ? "عدّل الأسعار +10%" : "Bulk +10%"}</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-3 mb-4 sm:mb-5 relative z-10">
        {MENU_ITEMS.map((item) => {
          const price = priceBumped ? item.bumpedPrice : item.basePrice;
          return (
            <div
              key={item.nameEn}
              className="h-[72px] px-3.5 sm:px-4 rounded-2xl bg-[#040813]/72 backdrop-blur-md border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] flex items-center justify-between gap-2.5"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm sm:text-[15px] text-white truncate">
                    {isRtl ? item.nameAr : item.nameEn}
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] text-[var(--text-muted)] shrink-0">
                    {isRtl ? item.catAr : item.catEn}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                  {isRtl
                    ? "متاح للطلب • تحديث لحظي"
                    : "Available now • Instant sync"}
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {priceBumped && (
                  <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-[var(--mot7km-glow)]/14 border border-[var(--mot7km-glow)]/28 text-[10px] font-bold text-[var(--sky-soft)]">
                    <LtrNumber variant="display">+10%</LtrNumber>
                  </span>
                )}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={price}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="font-extrabold text-sm sm:text-base text-[var(--sky-soft)]"
                  >
                    <LtrNumber variant="display">
                      {price} {isRtl ? "ج.م" : "EGP"}
                    </LtrNumber>
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-[52px] px-3.5 sm:px-4 rounded-2xl bg-[var(--whatsapp-green)]/12 border border-[var(--whatsapp-green)]/30 flex items-center justify-between gap-2 relative z-10">
        <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold text-[var(--color-whatsapp)] truncate">
          <MessageCircle size={15} className="shrink-0" aria-hidden="true" />
          <span className="truncate">
            {isRtl
              ? "اطلب عبر واتساب • 0% عمولة"
              : "Direct WhatsApp • 0% Fee"}
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] shrink-0">
          <Clock
            size={12}
            className="text-[var(--mot7km-glow)]"
            aria-hidden="true"
          />
          {priceBumped
            ? isRtl
              ? "تقريب لأقرب 5 ج.م"
              : "Rounded to 5 EGP"
            : isRtl
            ? "يفتح بدون تطبيق"
            : "App-less QR"}
        </span>
      </div>
    </div>
  );
}

export function LegacyPaperLayer({ isRtl }: { isRtl: boolean }) {
  return (
    <div className="p-4 sm:p-7 lg:p-8 relative">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(180deg, #090E1C 0%, #060914 100%)",
        }}
      />

      <div className="flex items-center justify-between gap-2.5 pb-4 mb-4 sm:mb-5 border-b border-dashed border-white/[0.12] min-h-[56px]">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.10] text-[var(--rose-soft)] shrink-0">
            <FileWarning size={17} aria-hidden="true" />
          </span>
          <div className="leading-tight min-w-0">
            <div className="font-display font-bold text-sm sm:text-base text-[var(--text-secondary)] truncate">
              {isRtl ? "قائمة الأسعار المطبوعة" : "Printed Paper Menu"}
            </div>
            <LtrNumber className="text-[11px] text-[var(--text-subtle)]">
              PRINT #3 • menu_v4.pdf (18 MB)
            </LtrNumber>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-[var(--rose-pain)]/12 border border-[var(--rose-pain)]/25 text-[10.5px] font-semibold text-[var(--rose-soft)] shrink-0">
          {isRtl ? "قبل متحكم" : "Before"}
        </span>
      </div>

      <div className="space-y-3 mb-4 sm:mb-5">
        {MENU_ITEMS.map((item) => (
          <div
            key={item.nameEn}
            className="h-[72px] px-3.5 sm:px-4 rounded-2xl bg-[#040711]/90 border border-dashed border-white/[0.09] flex items-center justify-between gap-2.5"
          >
            <div className="min-w-0">
              <div
                className={`font-display font-semibold text-sm sm:text-[15px] truncate ${
                  "soldOutBefore" in item && item.soldOutBefore
                    ? "line-through text-[var(--text-subtle)]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {isRtl ? item.nameAr : item.nameEn}
              </div>
              <div className="text-[11px] text-[var(--text-subtle)] mt-0.5 truncate">
                {"soldOutBefore" in item && item.soldOutBefore
                  ? isRtl
                    ? "مشطوب بالقلم على الورقة"
                    : "Crossed out manually by pen"
                  : isRtl
                  ? "معدّل بستيكر سعر يدوي"
                  : "Patched with manual sticker"}
              </div>
            </div>

            {"soldOutBefore" in item && item.soldOutBefore ? (
              <span className="px-2.5 py-1 rounded-md bg-[var(--rose-pain)]/14 border border-[var(--rose-pain)]/30 text-[11px] font-bold text-[var(--rose-soft)] shrink-0">
                {isRtl ? "خلص النهاردة" : "Sold out"}
              </span>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {item.oldPrices.map((old) => (
                  <LtrNumber
                    key={old}
                    variant="display"
                    className="hidden mob-lg:inline text-xs text-[var(--text-subtle)] line-through"
                  >
                    {old}
                  </LtrNumber>
                ))}
                <span
                  className={`inline-block px-2 py-1 rounded-[4px] text-xs font-extrabold shadow-md ${item.stickerClass}`}
                >
                  <LtrNumber variant="display">
                    {item.basePrice} {isRtl ? "ج.م" : "EGP"}
                  </LtrNumber>
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="h-[52px] px-3.5 sm:px-4 rounded-2xl bg-[var(--rose-pain)]/[0.07] border border-[var(--rose-pain)]/20 flex items-center justify-between gap-2 text-xs text-[var(--rose-soft)]">
        <span className="font-medium truncate">
          {isRtl
            ? "طباعة متكررة + ملف PDF بطيء"
            : "Recurring reprints + slow PDF"}
        </span>
        <span className="hidden sm:inline font-semibold shrink-0">
          {isRtl ? "بدون طلبات واتساب" : "Manual calls"}
        </span>
      </div>
    </div>
  );
}
