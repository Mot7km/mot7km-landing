"use client";

import {
  Fragment,
  useRef,
  useState,
  useCallback,
  type MouseEvent,
  type PointerEvent,
} from "react";
import Link from "next/link";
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
  Check,
  Minus,
  X,
  Crown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Copy,
  MessageCircle,
  Building2,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import RoiCalculator from "@/components/ui/RoiCalculator";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  BRAND,
  PRICING_PLANS,
  buildWhatsAppUrl,
  formatEgp,
} from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { useViewport } from "@/lib/responsive/useViewport";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type BranchTier = "1" | "2" | "3+";

interface ComparisonRow {
  labelAr: string;
  labelEn: string;
  free: "check" | "none" | { ar: string; en: string };
  starter: "check" | "none" | { ar: string; en: string };
  pro: "check" | "none" | { ar: string; en: string };
}

interface ComparisonGroup {
  id: string;
  num: string;
  titleAr: string;
  titleEn: string;
  rows: readonly ComparisonRow[];
}

const COMPARISON_GROUPS: readonly ComparisonGroup[] = [
  {
    id: "menu-branding",
    num: "01",
    titleAr: "بناء وتخصيص المنيو",
    titleEn: "Menu & Branding",
    rows: [
      {
        labelAr: "عدد الفروع المشمولة",
        labelEn: "Included Branches",
        free: { ar: "1 فرع", en: "1 branch" },
        starter: { ar: "1 فرع", en: "1 branch" },
        pro: { ar: "2 مشمولين", en: "2 included" },
      },
      {
        labelAr: "عدد الأصناف والأقسام",
        labelEn: "Menu Items & Categories",
        free: { ar: "حتى 20 صنف", en: "Up to 20" },
        starter: { ar: "بلا حدود", en: "Unlimited" },
        pro: { ar: "بلا حدود", en: "Unlimited" },
      },
      {
        labelAr: "استيراد المنيو الورقي بالـ AI",
        labelEn: "AI Menu Importer Quota",
        free: { ar: "1 / شهر", en: "1 / month" },
        starter: { ar: "2 / شهر", en: "2 / month" },
        pro: { ar: "10 / شهر", en: "10 / month" },
      },
      {
        labelAr: "قوالب الضيافة الجاهزة",
        labelEn: "Hospitality Templates",
        free: { ar: "3 قوالب", en: "3 templates" },
        starter: { ar: "6 قوالب", en: "6 templates" },
        pro: { ar: "كل الـ 10 قوالب", en: "All 10 templates" },
      },
      {
        labelAr: "Branding Studio وإزالة شعارنا",
        labelEn: "Branding Studio & White-Label",
        free: "none",
        starter: { ar: "ألوان أساسية", en: "Core colors" },
        pro: { ar: "إزالة 100%", en: "100% removed" },
      },
      {
        labelAr: "دومين مخصص لمطعمك",
        labelEn: "Custom Domain",
        free: "none",
        starter: "none",
        pro: "check",
      },
    ],
  },
  {
    id: "pricing-orders",
    num: "02",
    titleAr: "الأسعار والطلبات والنمو",
    titleEn: "Pricing, Orders & Growth",
    rows: [
      {
        labelAr: "تعديل الأسعار الجماعي + Undo 24h",
        labelEn: "Bulk Price Editor + Undo 24h",
        free: "none",
        starter: "none",
        pro: "check",
      },
      {
        labelAr: "طلبات واتساب مباشرة (0% عمولة)",
        labelEn: "Direct WhatsApp Orders (0% Fee)",
        free: { ar: "أساسي", en: "Basic" },
        starter: { ar: "كامل 0%", en: "Full 0%" },
        pro: { ar: "كامل 0%", en: "Full 0%" },
      },
      {
        labelAr: "إزالة إعلانات Google",
        labelEn: "Zero Google Ads",
        free: "none",
        starter: "check",
        pro: "check",
      },
      {
        labelAr: "تصدير QR Standee PDF للطاولات",
        labelEn: "Print-Ready QR Standee PDF",
        free: { ar: "QR عام", en: "General QR" },
        starter: { ar: "QR Studio + PDF", en: "QR Studio + PDF" },
        pro: { ar: "Standee PDF احترافي", en: "Full Standee PDF" },
      },
      {
        labelAr: "جدولة عروض رمضان وHappy Hour",
        labelEn: "Scheduled Ramadan & Happy Hour Promos",
        free: "none",
        starter: "none",
        pro: "check",
      },
      {
        labelAr: "Google Review Boost (متوافق 100%)",
        labelEn: "Compliant Google Review Boost",
        free: "none",
        starter: "none",
        pro: "check",
      },
    ],
  },
  {
    id: "support-ecosystem",
    num: "03",
    titleAr: "الدعم والمنظومة القادمة",
    titleEn: "Support & Upcoming OS",
    rows: [
      {
        labelAr: "تجهيز المنيو مجاناً من صورك",
        labelEn: "Done-For-You Menu Onboarding",
        free: { ar: "ذاتي بالـ AI", en: "Self-serve AI" },
        starter: "check",
        pro: "check",
      },
      {
        labelAr: "تفعيل سريع عبر InstaPay",
        labelEn: "Fast InstaPay Activation",
        free: { ar: "فوري", en: "Instant" },
        starter: { ar: "15–30 دقيقة", en: "15–30 min" },
        pro: { ar: "أولوية 15 د", en: "Priority 15 min" },
      },
      {
        labelAr: "أولوية الوصول لـ Cloud POS وStaff Ops",
        labelEn: "Early Access: Cloud POS & Staff Ops",
        free: "none",
        starter: "none",
        pro: "check",
      },
    ],
  },
];

const PRICING_FAQS = [
  {
    qAr: "إزاي أدفع الاشتراك عبر InstaPay؟",
    aAr: `التفعيل يدوي وسريع في مصر: بتحوّل قيمة الباقة على InstaPay للرقم ${BRAND.instapayNumber} وتبعت إيصال التحويل على واتساب ${BRAND.whatsappDisplay}، وبنفعّل حسابك خلال 15–30 دقيقة.`,
    qEn: "How do I pay via InstaPay?",
    aEn: `Transfer your plan amount via InstaPay to ${BRAND.instapayNumber}, share the receipt screenshot on WhatsApp (${BRAND.whatsappDisplay}), and we activate within 15–30 minutes.`,
  },
  {
    qAr: "إيه اللي بيحصل بعد ما تخلص تجربة الـ 14 يوم المجانية؟",
    aAr: "التجربة بدون بطاقة ائتمانية، يعني مفيش أي خصم تلقائي. بعدها تقدر تشترك في Starter أو Pro Brand أو تكمل على باقة Free المجانية ومنيو مطعمك يفضل محفوظ.",
    qEn: "What happens after the 14-day free trial?",
    aEn: "Zero card is required, so there are never surprise charges. After 14 days you can upgrade or stay on the Free tier without losing your menu data.",
  },
  {
    qAr: "الفرق بين الدفع الشهري والسنوي إيه بالظبط؟",
    aAr: "في الاشتراك السنوي بتدفع قيمة 10 شهور فقط وبتاخد شهرين هدية بالكامل: باقة Starter بتبقى 5,900 ج.م بدل 7,080، وباقة Pro Brand بتبقى 9,500 ج.م بدل 11,400.",
    qEn: "How does Annual billing save money?",
    aEn: "Annual plans bill for 10 months only (2 months free): Starter drops to 5,900 EGP/yr and Pro Brand drops to 9,500 EGP/yr.",
  },
  {
    qAr: "هل خصم عرض Founding 30 (665 ج.م/شهر) مستمر ولا أول شهر بس؟",
    aAr: "عرض الإطلاق الحصري Founding 30 لأول 30 مطعم وكافيه بيثبّتلك خصم 30% على باقة Pro Brand (665 ج.م/شهر بدلاً من 950 ج.م) طول ما اشتراكك مستمر، بالإضافة لتجهيز المنيو مجاناً.",
    qEn: "Is the Founding 30 discount recurring?",
    aEn: "Yes — the first 30 launch venues lock in 30% off Pro Brand (665 EGP/mo instead of 950 EGP/mo) along with free done-for-you onboarding.",
  },
  {
    qAr: "لو عندي 3 فروع أو أكثر إيه الأنسب لي؟",
    aAr: "باقة Pro Brand تشمل فرعين بالكامل بنفس السعر. لو بتدير 3 فروع أو سلسلة مطاعم، ابعتلنا على واتساب وبنعملك تسعير مخصص حسب عدد الفروع مع إدارة مركزية موحّدة.",
    qEn: "What if I run 3 or more branches?",
    aEn: "Pro Brand includes 2 full branches. For 3+ locations or chains, reach out on WhatsApp for custom multi-branch pricing with centralized menu sync.",
  },
  {
    qAr: "هل في أي عمولة على طلبات واتساب أو رسوم مخفية؟",
    aAr: "لا نهائياً. طلبات واتساب بـ 0% عمولة بالكامل وبتوصلك مباشرةً، ومفيش أي رسوم إضافية غير قيمة الباقة اللي اخترتها.",
    qEn: "Are there any WhatsApp order commissions or hidden fees?",
    aEn: "Zero. All direct WhatsApp orders carry 0% commission with no hidden add-ons beyond your selected plan rate.",
  },
] as const;

function FoundingMetalCard({ allowTilt }: { allowTilt: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.4 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ["-18%", "18%"]);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!allowTilt || event.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={cardRef}
      dir="ltr"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: "1000px" }}
      className="w-full max-w-[400px] mx-auto"
    >
      <motion.div
        style={
          allowTilt
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative aspect-[1.586/1] w-full rounded-[20px] p-[1.5px] bg-[linear-gradient(135deg,rgba(243,217,139,0.72)_0%,rgba(255,255,255,0.22)_46%,rgba(212,175,55,0.62)_100%)] shadow-[0_28px_70px_rgba(2,6,23,0.9),0_0_40px_-14px_rgba(212,175,55,0.28)] select-none will-change-transform"
      >
        <div
          className="relative w-full h-full rounded-[18.5px] p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #0D162C 0%, #080E1E 48%, #0E1529 100%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#F3D98B]/80 to-transparent"
          />

          <motion.div
            aria-hidden="true"
            style={{ x: sheenX }}
            className="pointer-events-none absolute -inset-y-8 -inset-x-12"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  "linear-gradient(118deg, transparent 34%, rgba(243,217,139,0.12) 47%, rgba(255,255,255,0.06) 51%, transparent 63%)",
              }}
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 85% 15%, rgba(243,217,139,0.14) 0%, transparent 68%), radial-gradient(ellipse 55% 50% at 15% 90%, rgba(24,138,194,0.12) 0%, transparent 70%)",
            }}
          />

          <div className="flex items-start justify-between gap-3 relative z-10">
            <div className="w-11 h-8 rounded-[7px] bg-[linear-gradient(135deg,#F7E3A3_0%,#D4AF37_52%,#A68221_100%)] p-[1px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_4px_10px_rgba(0,0,0,0.45)] flex items-center justify-center">
              <div className="w-full h-full rounded-[6px] bg-[linear-gradient(145deg,#F3D98B_0%,#CFA335_55%,#B88C24_100%)] relative overflow-hidden flex items-center justify-center">
                <span className="w-5 h-3.5 rounded-[3px] border border-[#6E4F0E]/45 block" />
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[#6E4F0E]/30" />
                <span className="absolute inset-y-0 left-1/3 w-px bg-[#6E4F0E]/25" />
                <span className="absolute inset-y-0 right-1/3 w-px bg-[#6E4F0E]/25" />
              </div>
            </div>

            <div className="text-right leading-tight">
              <div className="font-latin text-[11px] sm:text-xs font-extrabold tracking-[0.16em] text-[#F3D98B] uppercase">
                VIP FOUNDING OFFER
              </div>
              <div className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.1em] text-[var(--text-muted)] mt-1 uppercase">
                30% OFF + FREE MENU SETUP
              </div>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-3 relative z-10 my-auto py-2">
            <div className="font-latin font-extrabold text-[1.625rem] sm:text-[1.9375rem] tracking-[0.04em] leading-none">
              <span className="text-white">FOUNDING </span>
              <span className="text-gradient-gold">30</span>
            </div>

            <span className="num-mono text-xs sm:text-sm font-semibold tracking-[0.18em] text-[var(--text-secondary)] shrink-0">
              01 / 30
            </span>
          </div>

          <div className="pt-3 border-t border-white/[0.12] flex items-center justify-between gap-2 relative z-10">
            <span className="num-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              MOT7KM • EGYPT
            </span>
            <span className="num-mono text-[10px] sm:text-[11px] font-bold tracking-[0.14em] text-[#F3D98B] uppercase">
              PRIORITY COHORT
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MatrixValue({
  value,
  isRtl,
  accent,
}: {
  value: ComparisonRow["free"];
  isRtl: boolean;
  accent: "muted" | "sky" | "gold";
}) {
  if (value === "check") {
    return (
      <span
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full border ${
          accent === "gold"
            ? "bg-[var(--founding-gold-deep)]/20 border-[var(--founding-gold)]/50 text-[var(--founding-gold)]"
            : "bg-[var(--growth-teal)]/18 border-[var(--teal-soft)]/45 text-[var(--teal-soft)]"
        }`}
      >
        <Check size={13.5} aria-hidden="true" />
      </span>
    );
  }
  if (value === "none") {
    return (
      <Minus
        size={15}
        className="mx-auto text-[var(--text-subtle)]/50"
        aria-hidden="true"
      />
    );
  }
  return (
    <span
      className={`text-xs font-semibold ${
        accent === "gold"
          ? "text-[var(--founding-gold)]"
          : accent === "sky"
          ? "text-[var(--sky-soft)]"
          : "text-[var(--text-secondary)]"
      }`}
    >
      {isRtl ? value.ar : value.en}
    </span>
  );
}

export default function PricingPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { canHover } = useViewport();
  const allowTilt = canHover && !prefersReducedMotion;

  const [annual, setAnnual] = useState(false);
  const [branchTier, setBranchTier] = useState<BranchTier>("1");
  const [copiedInstaPay, setCopiedInstaPay] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const cardsRef = useRef<HTMLDivElement>(null);
  const roiRef = useRef<HTMLDivElement>(null);
  const foundingRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: cardsScroll } = useScroll({
    target: cardsRef,
    offset: ["start end", "center 78%"],
  });
  const smoothCards = useSpring(cardsScroll, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
  });
  const gridY = useTransform(
    smoothCards,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, 0]
  );
  const gridOpacity = useTransform(
    smoothCards,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.55, 0.92, 1]
  );

  const { scrollYProgress: roiScroll } = useScroll({
    target: roiRef,
    offset: ["start end", "center 78%"],
  });
  const smoothRoi = useSpring(roiScroll, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const roiY = useTransform(
    smoothRoi,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, 0]
  );

  const { scrollYProgress: foundingScroll } = useScroll({
    target: foundingRef,
    offset: ["start end", "center 78%"],
  });
  const smoothFounding = useSpring(foundingScroll, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const foundingY = useTransform(
    smoothFounding,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [22, 0]
  );

  const handlePlanClick = useCallback(
    (message: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(message, refCode);
      }
    },
    []
  );

  const handleCopyInstaPay = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRAND.instapayNumber);
      setCopiedInstaPay(true);
      window.setTimeout(() => setCopiedInstaPay(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  const foundingMessage = isRtl
    ? "أهلاً متحكم، عايز أحجز مكان في عرض Founding 30 (خصم 30% - 665 ج.م/شهر لباقة Pro Brand + تجهيز مجاني)"
    : "Hello Mot7km, I want to reserve a spot in Founding 30 (30% off - 665 EGP/mo for Pro Brand + free setup)";

  const multiBranchMessage = isRtl
    ? "أهلاً متحكم، عندي 3 فروع أو أكثر وعايز عرض سعر مخصص لإدارة المنيو لكل الفروع"
    : "Hello Mot7km, I operate 3+ branches and want a custom multi-branch pricing quote";

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      {/* =========================================================
          CHAPTER 1: DEDICATED PRICING HERO + DUAL CONTROLS
          ========================================================= */}
      <section className="relative pt-14 sm:pt-20 pb-12 sm:pb-16 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1080px] h-[460px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 52% at 50% 20%, rgba(24, 138, 194, 0.20) 0%, rgba(212, 175, 55, 0.09) 48%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="wide">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-5">
              <Sparkles
                size={13}
                className="text-[var(--founding-gold)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "الأسعار بالجنيه المصري" : "TRANSPARENT EGP PRICING"}
              </span>
              <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
              <span className="text-[11px] font-bold text-[var(--teal-soft)]">
                <LtrNumber>0%</LtrNumber> {isRtl ? "عمولة" : "Fee"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.6vw,3.05rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  استثمر في{" "}
                  <span className="text-accent-sky">منيو مطعمك</span> — مش في
                  عمولات الطلبات
                </>
              ) : (
                <>
                  Invest in{" "}
                  <span className="text-accent-sky">your venue&apos;s menu</span>{" "}
                  — not order commissions
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-[58ch] mx-auto mb-8">
              {isRtl
                ? "ابدأ بـ 14 يوم تجربة مجانية لباقة Pro Brand بدون بطاقة ائتمانية • والسنوي = 10 شهور فقط (شهرين هدية)."
                : "Start with a 14-day card-free Pro Brand trial • Annual billing equals 10 months only (2 months free)."}
            </p>

            {/* Dual Controls: Billing Cycle + Smart Branch Selector */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-7">
              {/* Monthly / Annual Toggle */}
              <div
                className="inline-block rounded-full p-[1px] shadow-[0_12px_34px_rgba(2,6,23,0.6)]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
                }}
              >
                <div
                  role="group"
                  aria-label={isRtl ? "دورة الدفع" : "Billing cycle"}
                  className="inline-flex items-center gap-1 p-1.5 rounded-full backdrop-blur-2xl"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setAnnual(false)}
                    className={`relative min-h-[40px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      !annual
                        ? "text-white"
                        : "text-[var(--text-muted)] hover:text-white"
                    }`}
                  >
                    {!annual && (
                      <motion.span
                        layoutId="pricing-page-billing-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 100%)",
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {isRtl ? "شهري" : "Monthly"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAnnual(true)}
                    className={`relative inline-flex items-center gap-1.5 min-h-[40px] px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      annual
                        ? "text-white"
                        : "text-[var(--text-muted)] hover:text-white"
                    }`}
                  >
                    {annual && (
                      <motion.span
                        layoutId="pricing-page-billing-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 100%)",
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {isRtl ? "سنوي" : "Annual"}
                    </span>
                    <span className="relative z-10 px-2 py-0.5 rounded-full bg-[var(--growth-teal)]/18 border border-[var(--growth-teal)]/35 text-[10.5px] font-bold text-[var(--teal-soft)]">
                      {isRtl ? "شهرين هدية" : "2 mo free"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Smart Branch Selector */}
              <div
                className="inline-block rounded-full p-[1px] shadow-[0_12px_34px_rgba(2,6,23,0.6)]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
                }}
              >
                <div
                  role="group"
                  aria-label={isRtl ? "عدد الفروع" : "Branch count"}
                  className="inline-flex items-center gap-1 p-1.5 rounded-full backdrop-blur-2xl"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
                  }}
                >
                  {(
                    [
                      { id: "1", ar: "فرع واحد", en: "1 Branch" },
                      { id: "2", ar: "فرعين", en: "2 Branches" },
                      { id: "3+", ar: "3+ فروع", en: "3+ Branches" },
                    ] as const
                  ).map((opt) => {
                    const active = branchTier === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBranchTier(opt.id)}
                        className={`relative min-h-[40px] px-3.5 sm:px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? "text-white"
                            : "text-[var(--text-muted)] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pricing-page-branch-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                            className={`absolute inset-0 rounded-full ring-1 ring-inset ${
                              opt.id === "2"
                                ? "ring-[var(--founding-gold)]/55 bg-[var(--founding-gold-deep)]/22"
                                : "ring-[#38BDF8]/45 bg-[var(--brand-ocean)]/36"
                            }`}
                          />
                        )}
                        <span className="relative z-10">
                          {isRtl ? opt.ar : opt.en}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Trust Micro-Chips */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={13.5}
                  className="text-[var(--teal-soft)]"
                  aria-hidden="true"
                />
                {isRtl ? "بدون بطاقة ائتمانية" : "No credit card"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  size={13.5}
                  className="text-[var(--sky-soft)]"
                  aria-hidden="true"
                />
                {isRtl
                  ? "تفعيل InstaPay خلال 15–30 د"
                  : "InstaPay setup in 15–30 min"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check
                  size={13.5}
                  className="text-[var(--color-whatsapp)]"
                  aria-hidden="true"
                />
                {isRtl ? "0% عمولة على الطلبات" : "0% order commissions"}
              </span>
            </div>
          </motion.div>
        </ResponsiveContainer>
      </section>

      {/* =========================================================
          CHAPTER 2: 3-CARD OBSIDIAN PRICING STAGE + MULTI-BRANCH BANNER
          ========================================================= */}
      <section className="relative pb-20 sm:pb-24 overflow-x-clip">
        <ResponsiveContainer size="wide">
          <motion.div
            ref={cardsRef}
            style={{ y: gridY, opacity: gridOpacity }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-5 xl:gap-6 items-stretch mb-6 will-change-transform"
          >
            {PRICING_PLANS.map((plan) => {
              const isFree = plan.id === "free";
              const isStarter = plan.id === "starter";
              const isPro = plan.id === "pro";

              const isBranchMatch = branchTier === "2" && isPro;
              const isDimmedForMulti = branchTier === "2" && !isPro;

              const displayedPrice = annual ? plan.annualEgp : plan.monthlyEgp;
              const unit = isFree
                ? isRtl
                  ? "ج.م / للأبد"
                  : "EGP / forever"
                : annual
                ? isRtl
                  ? "ج.م / سنة"
                  : "EGP / yr"
                : isRtl
                ? "ج.م / شهر"
                : "EGP / mo";

              const planMsg = isPro
                ? foundingMessage
                : isRtl
                ? `أهلاً متحكم، عايز أشترك في الباقة ${plan.nameAr} (${
                    isFree ? "مجاناً" : annual ? "سنوي" : "شهري"
                  }) لمنيو مطعمي`
                : `Hello Mot7km, I want to start the ${plan.nameEn} (${
                    isFree ? "free" : annual ? "annual" : "monthly"
                  }) plan`;

              const topGlowGradient = isPro
                ? "radial-gradient(ellipse 85% 42% at 50% -4%, rgba(212, 175, 55, 0.18) 0%, transparent 72%)"
                : isStarter
                ? "radial-gradient(ellipse 85% 42% at 50% -4%, rgba(24, 138, 194, 0.18) 0%, transparent 72%)"
                : "radial-gradient(ellipse 80% 38% at 50% -4%, rgba(255, 255, 255, 0.05) 0%, transparent 70%)";

              const topCornerBadge = isBranchMatch
                ? isRtl
                  ? "الأنسب — فرعين مشمولين ★"
                  : "Best Match — 2 Branches ★"
                : isStarter
                ? annual
                  ? isRtl
                    ? "وفر 1,180 ج.م"
                    : "Save 1,180 EGP"
                  : isRtl
                  ? "5,900/سنة"
                  : "5,900/yr"
                : isRtl
                ? plan.badgeAr
                : plan.badgeEn;

              return (
                <SpotlightCard
                  key={plan.id}
                  variant={isPro ? "gold" : isStarter ? "sky" : "default"}
                  radiusClass="rounded-[24px]"
                  innerRadiusClass="rounded-[22.5px]"
                  topGlowGradient={topGlowGradient}
                  className={`flex transition-all duration-300 hover:-translate-y-1 ${
                    isDimmedForMulti ? "opacity-65 hover:opacity-100" : ""
                  } ${
                    isBranchMatch
                      ? "lg:-translate-y-1.5 shadow-[0_24px_60px_-14px_rgba(212,175,55,0.32)]"
                      : ""
                  }`}
                  innerClassName="p-6 sm:p-7 flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 h-7 mb-2.5 relative z-10">
                    <span
                      dir="ltr"
                      className={`font-latin text-xs font-extrabold tracking-[0.12em] uppercase inline-block [unicode-bidi:isolate] ${
                        isPro
                          ? "text-[#F3D98B]"
                          : isStarter
                          ? "text-[#38BDF8]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {plan.eyebrow}
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 ${
                        isPro
                          ? "bg-[#F3D98B] text-[#050914] shadow-[0_6px_18px_rgba(212,175,55,0.32)]"
                          : isStarter
                          ? "bg-[#38BDF8]/14 border border-[#38BDF8]/35 text-[#7DD3FC]"
                          : "bg-white/[0.06] border border-white/[0.12] text-[var(--text-secondary)]"
                      }`}
                    >
                      {topCornerBadge}
                    </span>
                  </div>

                  <h2 className="font-display font-extrabold text-[1.375rem] sm:text-2xl text-white leading-tight min-h-[34px] flex flex-wrap items-baseline gap-1.5 mb-5 relative z-10">
                    <span>{isRtl ? plan.nameAr : plan.nameEn}</span>
                    {"diffPerDayEgp" in plan && (
                      <span className="text-xs font-bold text-[#F3D98B] whitespace-nowrap">
                        {isRtl ? (
                          <>
                            (فرق{" "}
                            <LtrNumber variant="display">
                              {plan.diffPerDayEgp}
                            </LtrNumber>{" "}
                            ج.م/يوم!)
                          </>
                        ) : (
                          <>
                            (+
                            <LtrNumber variant="display">
                              {plan.diffPerDayEgp}
                            </LtrNumber>{" "}
                            EGP/day!)
                          </>
                        )}
                      </span>
                    )}
                  </h2>

                  <div className="flex items-baseline justify-between gap-2 mb-7 relative z-10">
                    <div className="flex items-baseline gap-2">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={displayedPrice}
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                        >
                          <LtrNumber
                            variant="display"
                            className={`font-extrabold text-[2.625rem] sm:text-[2.875rem] leading-none tracking-[-0.025em] ${
                              isPro
                                ? "text-[#F3D98B]"
                                : isStarter
                                ? "text-[#38BDF8]"
                                : "text-white"
                            }`}
                          >
                            {formatEgp(displayedPrice)}
                          </LtrNumber>
                        </motion.div>
                      </AnimatePresence>
                      <span className="text-sm font-medium text-[var(--text-muted)]">
                        {unit}
                      </span>
                    </div>

                    {isPro && (
                      <span className="text-xs font-semibold text-[#F3D98B]/90 whitespace-nowrap">
                        {annual ? (
                          isRtl ? (
                            <>
                              وفر <LtrNumber variant="display">1,900</LtrNumber>{" "}
                              ج.م
                            </>
                          ) : (
                            <>
                              Save{" "}
                              <LtrNumber variant="display">1,900</LtrNumber>
                            </>
                          )
                        ) : isRtl ? (
                          <>
                            <LtrNumber variant="display">9,500</LtrNumber> ج.م
                            سنوياً
                          </>
                        ) : (
                          <>
                            <LtrNumber variant="display">9,500</LtrNumber> / yr
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1 relative z-10">
                    {(isRtl ? plan.featuresAr : plan.featuresEn).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]/90 leading-relaxed"
                      >
                        <Check
                          size={15.5}
                          aria-hidden="true"
                          className={`mt-1 shrink-0 ${
                            isPro
                              ? "text-[#F3D98B]"
                              : isStarter
                              ? "text-[#38BDF8]"
                              : "text-[var(--text-muted)]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildWhatsAppUrl(planMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handlePlanClick(planMsg)}
                    className={`w-full min-h-[46px] px-4 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 active:scale-[0.98] relative z-10 ${
                      isPro
                        ? "btn-shimmer bg-[linear-gradient(135deg,#E5C158_0%,#F3D98B_100%)] hover:brightness-105 text-[#050914] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-8px_rgba(212,175,55,0.45)]"
                        : isStarter
                        ? "btn-shimmer bg-[linear-gradient(135deg,#0D5A8A_0%,#188AC2_100%)] hover:brightness-110 text-white border border-[#38BDF8]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-8px_rgba(24,138,194,0.48)]"
                        : "bg-white/[0.10] hover:bg-white/[0.16] text-white border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    }`}
                  >
                    {isPro
                      ? isRtl
                        ? "عرض Founding 30 — 665 ج.م/شهر"
                        : "Founding 30 — 665 EGP/mo"
                      : isStarter
                      ? isRtl
                        ? "جرّب 14 يوم مجاناً"
                        : "Try 14 Days Free"
                      : isRtl
                      ? "ابدأ مجاناً"
                      : "Start Free"}
                  </a>
                </SpotlightCard>
              );
            })}
          </motion.div>

          {/* Multi-Branch / Chains Custom Plan Banner */}
          <motion.div
            layout
            className="w-full"
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
            <SpotlightCard
              variant={branchTier === "3+" ? "sky" : "default"}
              radiusClass="rounded-[22px]"
              innerRadiusClass="rounded-[20.5px]"
              innerClassName="p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4"
            >
              <div className="relative z-10 flex items-center gap-4 text-center md:text-start flex-col md:flex-row">
                <span className="w-12 h-12 rounded-2xl bg-[var(--brand-ocean)]/25 border border-[#38BDF8]/35 text-[var(--sky-soft)] flex items-center justify-center shrink-0">
                  <Building2 size={21} aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-1">
                    <h3 className="font-display font-bold text-base sm:text-lg text-white">
                      {isRtl
                        ? "بتدير 3 فروع أو سلسلة مطاعم؟"
                        : "Running 3+ branches or a hospitality chain?"}
                    </h3>
                    {branchTier === "3+" && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/18 border border-[#38BDF8]/40 text-[10.5px] font-bold text-[#7DD3FC]">
                        {isRtl ? "باقة مخصصة" : "Custom Quote"}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {isRtl
                      ? "إدارة مركزية موحّدة للمنيو والأسعار، صلاحيات لكل فرع، وتجهيز فوري مع تسعير مخصص حسب عدد الفروع."
                      : "Centralized menu and pricing sync, per-branch controls, priority onboarding, and tailored multi-location rates."}
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(multiBranchMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handlePlanClick(multiBranchMessage)}
                className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl btn-secondary text-xs sm:text-sm font-display font-bold whitespace-nowrap shrink-0"
              >
                <MessageCircle
                  size={15}
                  className="text-[var(--color-whatsapp)]"
                  aria-hidden="true"
                />
                <span>
                  {isRtl ? "اطلب تسعير الفروع" : "Request Branch Quote"}
                </span>
              </a>
            </SpotlightCard>
          </motion.div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 3: ROI CALCULATOR + PRINT REALITY COMPARISON
          ========================================================= */}
      <section className="relative py-20 sm:py-24 overflow-x-clip">
        <ResponsiveContainer size="default">
          <motion.div
            ref={roiRef}
            style={{ y: roiY }}
            className="will-change-transform"
          >
            <RoiCalculator />

            {/* Side-by-Side Reality Check: Paper Reprints vs Fixed Mot7km Plan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[20.5px]"
                innerClassName="p-6 space-y-4"
              >
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--rose-pain)]/14 border border-[var(--rose-pain)]/35 text-[11px] font-bold text-[#FDA4AF] mb-3">
                    <X size={12} aria-hidden="true" />
                    <span>
                      {isRtl
                        ? "إعادة طباعة المنيو الورقي"
                        : "Static Paper Menu Reprints"}
                    </span>
                  </span>
                  <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                    {(isRtl
                      ? [
                          "تكلفة طباعة متكررة مع كل تغيير أسعار خامات",
                          "ستيكرات وشطب يدوي بيضعف انطباع الضيف",
                          "ملف PDF تقيل مفيش فيه سلة أو طلب واتساب",
                        ]
                      : [
                          "Repeat print bills on every ingredient price shift",
                          "White stickers and crossed-out prices weaken trust",
                          "Heavy static PDFs with zero WhatsApp cart",
                        ]
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <X
                          size={14}
                          className="text-[#FDA4AF] mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>

              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[20.5px]"
                innerClassName="p-6 space-y-4"
              >
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--growth-teal)]/16 border border-[var(--teal-soft)]/40 text-[11px] font-bold text-[var(--teal-soft)] mb-3">
                    <Check size={12} aria-hidden="true" />
                    <span>
                      {isRtl
                        ? "اشتراك متحكم الثابت (0% عمولة)"
                        : "Fixed Mot7km Plan (0% Fee)"}
                    </span>
                  </span>
                  <ul className="space-y-2.5 text-sm text-[var(--text-primary)]/90">
                    {(isRtl
                      ? [
                          "تعديلات أسعار غير محدودة مع حماية Undo 24h",
                          "منيو ديجيتال بألوان اللوجو جاهز في 3 دقايق",
                          "طلبات واتساب مرتبة بـ 0% عمولة لزيادة صافي الربح",
                        ]
                      : [
                          "Unlimited instant price edits with 24h Undo safety",
                          "Logo-matched luxury QR menu ready in 3 minutes",
                          "Structured 0% fee WhatsApp orders protecting margins",
                        ]
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          size={14}
                          className="text-[var(--teal-soft)] mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </div>
          </motion.div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 4: GROUPED COMPARISON MATRIX + STICKY PLAN HEADER
          ========================================================= */}
      <section
        id="full-comparison"
        className="relative py-20 sm:py-24 overflow-x-clip scroll-mt-20"
      >
        <ResponsiveContainer size="wide">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h2
              className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.55rem)] heading-metallic mb-3.5 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  مقارنة <span className="text-accent-sky">تفصيلية</span> بين
                  كل الباقات
                </>
              ) : (
                <>
                  Full <span className="text-accent-sky">feature-by-feature</span>{" "}
                  breakdown
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {isRtl
                ? "رأس جدول الباقات بيفضل ظاهر معاك وأنت نازل للمقارنة السريعة."
                : "Plan headers stay pinned while you scroll through every category."}
            </p>
          </div>

          <div className="glass-bezel-sky rounded-[26px]">
            <div className="glass-obsidian rounded-[24.5px]">
              <div className="overflow-x-auto lg:overflow-visible">
                <table className="w-full min-w-[660px] border-collapse text-start">
                  <thead className="lg:sticky lg:top-[74px] z-20">
                    <tr className="bg-[#070D1D]/96 backdrop-blur-xl border-b border-white/[0.12]">
                      <th className="py-5 px-5 sm:px-6 text-start font-display font-bold text-sm text-white w-[37%]">
                        {isRtl ? "الميزة" : "Feature"}
                      </th>
                      <th className="py-5 px-4 text-center w-[21%]">
                        <div className="font-latin text-xs font-extrabold tracking-[0.1em] text-[var(--text-muted)] uppercase">
                          FREE
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1">
                          <LtrNumber
                            variant="display"
                            className="font-bold text-white"
                          >
                            0
                          </LtrNumber>{" "}
                          {isRtl ? "ج.م" : "EGP"}
                        </div>
                      </th>
                      <th className="py-5 px-4 text-center w-[21%]">
                        <div className="font-latin text-xs font-extrabold tracking-[0.1em] text-[#38BDF8] uppercase">
                          STARTER
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1">
                          <LtrNumber
                            variant="display"
                            className="font-bold text-[#38BDF8]"
                          >
                            {annual ? "5,900" : "590"}
                          </LtrNumber>{" "}
                          {annual
                            ? isRtl
                              ? "ج.م/سنة"
                              : "EGP/yr"
                            : isRtl
                            ? "ج.م/شهر"
                            : "EGP/mo"}
                        </div>
                      </th>
                      <th className="py-5 px-4 text-center w-[21%] bg-[var(--founding-gold-deep)]/[0.10] border-s border-[var(--founding-gold)]/22">
                        <div className="inline-flex items-center gap-1 font-latin text-xs font-extrabold tracking-[0.1em] text-[#F3D98B] uppercase">
                          <Crown size={12} aria-hidden="true" />
                          <span>PRO BRAND</span>
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] mt-1">
                          <LtrNumber
                            variant="display"
                            className="font-bold text-[#F3D98B]"
                          >
                            {annual ? "9,500" : "950"}
                          </LtrNumber>{" "}
                          {annual
                            ? isRtl
                              ? "ج.م/سنة"
                              : "EGP/yr"
                            : isRtl
                            ? "ج.م/شهر"
                            : "EGP/mo"}
                        </div>
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {COMPARISON_GROUPS.map((group) => (
                      <Fragment key={group.id}>
                        <tr className="bg-white/[0.03] border-b border-white/[0.08]">
                          <td
                            colSpan={4}
                            className="py-3 px-5 sm:px-6 font-display font-bold text-xs text-[var(--sky-soft)]"
                          >
                            <span className="inline-flex items-center gap-2">
                              <LtrNumber className="opacity-80">
                                {group.num}
                              </LtrNumber>
                              <span>{isRtl ? group.titleAr : group.titleEn}</span>
                            </span>
                          </td>
                        </tr>
                        {group.rows.map((row) => (
                          <tr
                            key={row.labelEn}
                            className="border-b border-white/[0.06] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="py-4 px-5 sm:px-6 text-xs sm:text-sm text-[var(--text-primary)]/92 font-medium">
                              {isRtl ? row.labelAr : row.labelEn}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <MatrixValue
                                value={row.free}
                                isRtl={isRtl}
                                accent="muted"
                              />
                            </td>
                            <td className="py-4 px-4 text-center">
                              <MatrixValue
                                value={row.starter}
                                isRtl={isRtl}
                                accent="sky"
                              />
                            </td>
                            <td className="py-4 px-4 text-center bg-[var(--founding-gold-deep)]/[0.045] border-s border-[var(--founding-gold)]/12">
                              <MatrixValue
                                value={row.pro}
                                isRtl={isRtl}
                                accent="gold"
                              />
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider variant="gold" />
      </section>

      {/* =========================================================
          CHAPTER 5: FOUNDING 30 VIP STAGE + 3-STEP INSTAPAY FLOW
          ========================================================= */}
      <section className="relative py-20 sm:py-24 overflow-x-clip">
        <ResponsiveContainer size="wide">
          <motion.div
            ref={foundingRef}
            style={{ y: foundingY }}
            className="will-change-transform"
          >
            <SpotlightCard
              variant="gold"
              radiusClass="rounded-[28px]"
              innerRadiusClass="rounded-[26.5px]"
              topGlowGradient="radial-gradient(ellipse 68% 75% at 50% -10%, rgba(212, 175, 55, 0.16) 0%, transparent 74%)"
              innerClassName="p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
                <div className="lg:col-span-7 text-center lg:text-start">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--founding-gold-deep)]/16 border border-[var(--founding-gold)]/38 mb-4">
                    <Crown
                      size={13}
                      className="text-[var(--founding-gold)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="eyebrow-latin text-[11px] font-bold text-[var(--founding-gold)]">
                      <span
                        dir="ltr"
                        className="inline-block [unicode-bidi:isolate]"
                      >
                        FOUNDING 30
                      </span>{" "}
                      • {isRtl ? "عرض الإطلاق الحصري" : "VIP LAUNCH OFFER"}
                    </span>
                  </div>

                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white leading-snug mb-3">
                    {isRtl ? (
                      <>
                        خصم{" "}
                        <LtrNumber
                          variant="display"
                          className="text-gradient-gold"
                        >
                          30%
                        </LtrNumber>{" "}
                        ثابت لأول <LtrNumber variant="display">30</LtrNumber>{" "}
                        مطعم وكافيه
                      </>
                    ) : (
                      <>
                        Locked{" "}
                        <LtrNumber
                          variant="display"
                          className="text-gradient-gold"
                        >
                          30%
                        </LtrNumber>{" "}
                        off for the first{" "}
                        <LtrNumber variant="display">30</LtrNumber> venues
                      </>
                    )}
                  </h2>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] mb-5 max-w-[52ch] mx-auto lg:mx-0">
                    {isRtl ? (
                      <>
                        باقة{" "}
                        <span
                          dir="ltr"
                          className="font-latin font-semibold text-white inline-block [unicode-bidi:isolate]"
                        >
                          Pro Brand
                        </span>{" "}
                        بسعر{" "}
                        <LtrNumber
                          variant="display"
                          className="font-extrabold text-[var(--founding-gold)]"
                        >
                          665
                        </LtrNumber>{" "}
                        ج.م/شهر بدلاً من{" "}
                        <LtrNumber
                          variant="display"
                          className="line-through text-[var(--text-subtle)]"
                        >
                          950
                        </LtrNumber>{" "}
                        ج.م.
                      </>
                    ) : (
                      <>
                        Lock in <strong className="text-white">Pro Brand</strong>{" "}
                        at{" "}
                        <LtrNumber
                          variant="display"
                          className="font-extrabold text-[var(--founding-gold)]"
                        >
                          665
                        </LtrNumber>{" "}
                        EGP/mo instead of{" "}
                        <LtrNumber
                          variant="display"
                          className="line-through text-[var(--text-subtle)]"
                        >
                          950
                        </LtrNumber>{" "}
                        EGP.
                      </>
                    )}
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
                    {(isRtl
                      ? [
                          "خصم 30% ثابت",
                          "تجهيز المنيو مجاناً",
                          "أولوية Cloud POS وStaff Ops",
                        ]
                      : [
                          "Locked 30% rate",
                          "Free menu setup",
                          "Cloud POS & Staff Ops priority",
                        ]
                    ).map((perk) => (
                      <span
                        key={perk}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--founding-gold-deep)]/14 border border-[var(--founding-gold)]/30 text-xs font-semibold text-[#F3D98B]"
                      >
                        <Check size={12.5} aria-hidden="true" />
                        <span>{perk}</span>
                      </span>
                    ))}
                  </div>

                  <a
                    href={buildWhatsAppUrl(foundingMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handlePlanClick(foundingMessage)}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 rounded-xl btn-vip-gold font-display font-bold text-sm"
                  >
                    <span>
                      {isRtl
                        ? "احجز مكانك في Founding 30"
                        : "Claim Your Founding 30 Spot"}
                    </span>
                    <ArrowRight
                      size={15}
                      className="rtl:rotate-180 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="lg:col-span-5 flex justify-center">
                  <FoundingMetalCard allowTilt={allowTilt} />
                </div>
              </div>
            </SpotlightCard>

            {/* 3-Step Visual InstaPay Activation Flow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[20px]"
                innerRadiusClass="rounded-[18.5px]"
                innerClassName="p-5 flex flex-col gap-2.5"
              >
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <LtrNumber className="text-xs font-bold text-[var(--sky-soft)]">
                    01
                  </LtrNumber>
                  <button
                    type="button"
                    onClick={handleCopyInstaPay}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.12] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedInstaPay ? (
                      <>
                        <Check
                          size={11.5}
                          className="text-[var(--teal-soft)]"
                          aria-hidden="true"
                        />
                        <span className="text-[var(--teal-soft)]">
                          {isRtl ? "تم النسخ" : "Copied"}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy size={11.5} aria-hidden="true" />
                        <span>{isRtl ? "نسخ الرقم" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>
                <h3 className="relative z-10 font-display font-bold text-sm sm:text-base text-white">
                  {isRtl ? "حوّل عبر InstaPay" : "Transfer via InstaPay"}
                </h3>
                <p className="relative z-10 text-xs text-[var(--text-secondary)]">
                  {isRtl ? "على الرقم:" : "To number:"}{" "}
                  <LtrNumber className="font-bold text-white">
                    {BRAND.instapayNumber}
                  </LtrNumber>
                </p>
              </SpotlightCard>

              <SpotlightCard
                variant="default"
                radiusClass="rounded-[20px]"
                innerRadiusClass="rounded-[18.5px]"
                innerClassName="p-5 flex flex-col gap-2.5"
              >
                <LtrNumber className="relative z-10 text-xs font-bold text-[var(--sky-soft)]">
                  02
                </LtrNumber>
                <h3 className="relative z-10 font-display font-bold text-sm sm:text-base text-white">
                  {isRtl
                    ? "ابعت الإيصال على واتساب"
                    : "Send receipt on WhatsApp"}
                </h3>
                <p className="relative z-10 text-xs text-[var(--text-secondary)]">
                  {isRtl ? "رقم الدعم:" : "Support:"}{" "}
                  <LtrNumber className="font-bold text-[var(--color-whatsapp)]">
                    {BRAND.whatsappDisplay}
                  </LtrNumber>
                </p>
              </SpotlightCard>

              <SpotlightCard
                variant="default"
                radiusClass="rounded-[20px]"
                innerRadiusClass="rounded-[18.5px]"
                innerClassName="p-5 flex flex-col gap-2.5"
              >
                <LtrNumber className="relative z-10 text-xs font-bold text-[var(--teal-soft)]">
                  03
                </LtrNumber>
                <h3 className="relative z-10 font-display font-bold text-sm sm:text-base text-white">
                  {isRtl
                    ? "تفعيل فوري خلال 15–30 دقيقة"
                    : "Live in 15–30 minutes"}
                </h3>
                <p className="relative z-10 text-xs text-[var(--text-secondary)]">
                  {isRtl
                    ? "تستلم رابط المنيو ولوحة التحكم جاهزين فوراً."
                    : "Receive your live menu link and dashboard immediately."}
                </p>
              </SpotlightCard>
            </div>
          </motion.div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 6: PRICING & BILLING SPECIFIC FAQ
          ========================================================= */}
      <section className="relative py-20 sm:py-24 overflow-x-clip">
        <ResponsiveContainer size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-[108px]">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
                <HelpCircle
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "أسئلة الباقات والدفع" : "BILLING FAQ"}
                </span>
              </div>

              <h2
                className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.45rem)] heading-metallic mb-3.5 ${
                  isRtl
                    ? "leading-[1.28] tracking-normal"
                    : "leading-[1.14] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    إجابات واضحة عن{" "}
                    <span className="heading-metallic-muted">
                      الأسعار والاشتراك.
                    </span>
                  </>
                ) : (
                  <>
                    Clear answers on{" "}
                    <span className="heading-metallic-muted">
                      pricing & billing.
                    </span>
                  </>
                )}
              </h2>

              <p className="text-sm text-[var(--text-secondary)] leading-[1.7] max-w-[40ch] mb-6">
                {isRtl
                  ? "لو عندك استفسار خاص بحساب مطعمك أو الفروع، فريقنا متاح فوراً على واتساب."
                  : "Have a specific question about plans or branches? Message us straight on WhatsApp."}
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl btn-secondary text-xs font-semibold"
              >
                <span>{isRtl ? "تواصل مع الفريق" : "Contact Team"}</span>
                <ArrowRight
                  size={13.5}
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {PRICING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <SpotlightCard
                    key={item.qAr}
                    variant={isOpen ? "sky" : "default"}
                    radiusClass="rounded-[20px]"
                    innerRadiusClass="rounded-[18.5px]"
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="pricing-faq-bar"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="pointer-events-none absolute inset-y-3 start-0 w-[2.5px] rounded-full bg-gradient-to-b from-[#38BDF8] to-[#14B8A6] shadow-[0_0_12px_rgba(56,189,248,0.65)] z-20"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="relative z-10 w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-start cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <LtrNumber
                          className={
                            isOpen
                              ? "text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--mot7km-glow)]/14 border border-[var(--mot7km-glow)]/35 text-[var(--sky-soft)] shrink-0"
                              : "text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[var(--text-subtle)] shrink-0"
                          }
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </LtrNumber>
                        <span
                          className={`font-display font-bold text-sm sm:text-base leading-snug ${
                            isOpen
                              ? "text-white"
                              : "text-[var(--text-primary)]/90"
                          }`}
                        >
                          {isRtl ? item.qAr : item.qEn}
                        </span>
                      </div>

                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[var(--sky-soft)]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden relative z-10"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-3.5 text-sm text-[var(--text-secondary)] leading-[1.75] border-t border-white/[0.07]">
                            {isRtl ? item.aAr : item.aEn}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <FinalCTA />
      <Footer />
    </main>
  );
}
