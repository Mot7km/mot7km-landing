"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  BookOpen,
  Search,
  Clock,
  ArrowRight,
  X,
  MessageCircle,
} from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface BlogArticle {
  slug: string;
  image: string;
  category: "ai" | "growth" | "branding" | "pricing";
  readMin: number;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  bodyAr: string[];
  bodyEn: string[];
}

const ARTICLES: readonly BlogArticle[] = [
  {
    slug: "ai-menu-importer",
    image: "/blog/03-ai-menu-importer.webp",
    category: "ai",
    readMin: 4,
    titleAr: "إزاي تحوّل منيو مطعمك الورقي لمنيو QR بالـ AI في 3 دقايق",
    titleEn: "How to convert your paper menu into a live QR menu in 3 minutes with AI",
    excerptAr:
      "ودّع إدخال 120 صنف يدويّاً — تعرف على خطوات مسح المنيو الورقي بالذكاء الاصطناعي واستخراج الأسعار والأحجام عربي وإنجليزي.",
    excerptEn:
      "Stop manually typing 120+ items — learn how AI OCR extracts categories, modifiers, and bilingual prices in minutes.",
    bodyAr: [
      "أكبر عائق بيأخر أصحاب المطاعم والكافيهات في مصر عن التحول للمنيو الديجيتال هو وقت إدخال الأصناف والأحجام والأسعار يدوياً.",
      "مع أداة AI Menu Importer في متحكم، كل المطلوب تصور صفحات المنيو الورقي بموبايلك، والنظام بيستخرج الأقسام والأسماء والأسعار باللغتين العربية والإنجليزية في أقل من 3 دقايق.",
      "تقدر بعدها تراجع المنيو بالكامل وتضيف صور الأطباق أو تعدل الأسعار جماعياً وتنشره بضغطة واحدة فوراً.",
    ],
    bodyEn: [
      "The biggest friction holding venues back from digital menus is spending hours manually typing every category, dish, size, and add-on.",
      "With Mot7km's AI Menu Importer, simply photograph your printed pages and the engine extracts structured Arabic and English items in under 3 minutes.",
      "Review everything in one clean workspace, apply your logo colors automatically, and publish live instantly.",
    ],
  },
  {
    slug: "paper-menu-pain",
    image: "/blog/02-paper-menu-pain.webp",
    category: "growth",
    readMin: 3,
    titleAr: "التكلفة المخفية للمنيو الورقي وملفات الـ PDF في المطاعم المصرية",
    titleEn: "The hidden cost of reprinting paper menus and static PDFs",
    excerptAr:
      "كل تعديل أسعار بيكلفك طباعة جديدة أو ستيكر أبيض يضعف شكل البراند — احسب التكلفة الحقيقية خلال السنة.",
    excerptEn:
      "Every supplier price shift forces reprints or awkward stickers that hurt brand perception — see the real annual cost.",
    bodyAr: [
      "تغيير أسعار الخامات والبن واللحوم بقى بيحصل بشكل متكرر، وإعادة طباعة المنيو الورقي كل شهرين بتستهلك آلاف الجنيهات سنوياً غير ستيكرات التعديل اليدوي اللي بتضعف صورة المكان.",
      "وكمان إرسال ملف PDF تقيل للعميل على الموبايل بيخليه يضطر يعمل Zoom متكرر ويزهق قبل ما يطلب، بينما منيو QR السريع بيفتح في أقل من ثانية بأسعار محدثة لحظياً.",
    ],
    bodyEn: [
      "Ingredient price fluctuations make static paper menus outdated within weeks, draining thousands of EGP every year in reprints.",
      "Static 18 MB PDFs frustrate guests on mobile data, while an app-less QR storefront loads in under a second with live pricing.",
    ],
  },
  {
    slug: "bulk-price-editor",
    image: "/blog/04-bulk-price-editor.webp",
    category: "ai",
    readMin: 3,
    titleAr: "تعديل الأسعار الجماعي مع تقريب لأقرب 5 ج.م وحماية Undo 24h",
    titleEn: "Bulk Price Editor with smart 5 EGP rounding and 24-hour Undo",
    excerptAr:
      "حدّث أسعار قسم القهوة أو الساندوتشات بالكامل بنسبة أو مبلغ ثابت بدون أرقام كسرية مزعجة وبشبكة أمان كاملة.",
    excerptEn:
      "Adjust entire categories by percentage or fixed EGP with clean rounded figures and a one-click 24-hour rollback.",
    bodyAr: [
      "بدل ما تدخل تعدّل 80 صنف واحد ورا التاني، تقدر في متحكم تختار قسم معين وتطبق زيادة 10% أو 15% مع تفعيل التقريب التلقائي لأقرب 5 ج.م عشان الأسعار تطلع شيك ومريحة للعميل.",
      "ولو غيّرت رأيك أو حبيت ترجع للأسعار القديمة لأي سبب، زر Undo 24h بيرجّع كل الأسعار الأصلية بضغطة واحدة خلال 24 ساعة.",
    ],
    bodyEn: [
      "Instead of editing 80 dishes one by one, select any category, apply a percentage or fixed adjustment, and enable automatic rounding to the nearest 5 EGP.",
      "Every bulk edit is protected by a 24-hour Undo snapshot so you can roll back cleanly in one click.",
    ],
  },
  {
    slug: "whatsapp-zero-commission",
    image: "/blog/07-whatsapp-zero-commission.webp",
    category: "growth",
    readMin: 5,
    titleAr: "إزاي تستلم طلبات دليفري وتيك أواي على واتساب بـ 0% عمولة",
    titleEn: "How to take direct delivery & pickup orders on WhatsApp at 0% fee",
    excerptAr:
      "خلّي عملائك الدائمين يطلبوا مباشرةً من منيو مطعمك وتوصلك الرسالة مرتبة بكل الإضافات واحتفظ بـ 100% من الربح.",
    excerptEn:
      "Turn repeat customers into direct 0% commission WhatsApp orders with clean itemized tickets and modifiers.",
    bodyAr: [
      "العميل اللي جرب أكلك مرة في المكان أو أونلاين سهل جداً يطلب منك مباشرةً في المرة التانية لو وفّرتله منيو سريع وواضح يختار منه ويبعت الطلب على واتساب بضغطة.",
      "في متحكم، السلة بتجمّع الأصناف والأحجام والإضافات والإجمالي الصافي في رسالة واتساب منظمة بتوصل مباشرةً لرقم مطعمك بـ 0% عمولة.",
    ],
    bodyEn: [
      "Once a guest loves your food, giving them an instant mobile menu link turns repeat visits into direct orders without losing 15%–25% margins.",
      "Mot7km formats every dish, size, modifier, and net subtotal into a crystal-clear WhatsApp ticket sent straight to your team at 0% commission.",
    ],
  },
  {
    slug: "templates-and-branding",
    image: "/blog/05-templates-and-branding.webp",
    category: "branding",
    readMin: 4,
    titleAr: "10 قوالب مخصصة وBranding Studio بألوان لوجو مطعمك",
    titleEn: "10 hospitality templates & Branding Studio matched to your logo",
    excerptAr:
      "الفرق بين منيو كافيه مختص ومنيو برجر أو مخبز — وإزاي تختار القالب اللي يرفع متوسط قيمة الفاتورة.",
    excerptEn:
      "Why specialty cafes, bakeries, and burger venues need tailored layouts — and how color contrast drives higher tickets.",
    bodyAr: [
      "منيو الكافيه المختص بيحتاج خيارات ساخن/بارد وأحجام S/M/L، بينما منيو المخبز والتورت بيحتاج عدد الأفراد ووقت التجهيز، ومنيو البرجر بيحتاج أسعار قبل وبعد الخصم وشريط الكومبو.",
      "متحكم بيوفرلك 10 قوالب مصممة لكل قطاع مع Branding Studio يضبط ألوان الشعار وتباين النصوص تلقائياً.",
    ],
    bodyEn: [
      "A specialty cafe needs Hot/Iced toggles and sizing, a bakery highlights serving sizes and lead times, and a burger QSR thrives on combo upsells.",
      "Mot7km gives you 10 industry templates plus automatic WCAG-safe contrast built from your brand colors.",
    ],
  },
  {
    slug: "google-review-boost",
    image: "/blog/08-google-review-boost.webp",
    category: "growth",
    readMin: 4,
    titleAr: "كيف ترفع تقييم مطعمك على Google Maps بطريقة شفافة ومتوافقة 100%",
    titleEn: "Grow your Google Maps reviews transparently & 100% policy-safe",
    excerptAr:
      "ابعد عن حيل حجب التقييمات اللي بتعرض حسابك للحظر — شوف الطريقة السليمة لتحويل الضيوف السعداء لتقييمات حقيقية.",
    excerptEn:
      "Avoid risky review-gating tactics — discover the compliant way to earn authentic 5-star Google reviews from happy guests.",
    bodyAr: [
      "سياسات Google بتمنع تماماً إخفاء رابط التقييم عن العملاء غير الراضين (Review Gating). عشان كده ميزة Google Review Boost في متحكم بتعرض رابط Google Maps لكل عميل بشفافية كاملة.",
      "وفي نفس الوقت بتوفّر للعميل قناة سريعة للتواصل المباشر مع إدارة المكان لو عنده أي ملاحظة فورية، فتكسب ثقة عملائك وتحمي صفحة مطعمك على Google Maps.",
    ],
    bodyEn: [
      "Google policies strictly prohibit hiding review links based on sentiment. Mot7km's Google Review Boost always keeps your direct Google Maps review link open to every guest.",
      "Alongside it, guests have a direct line to share instant feedback with management so you resolve issues quickly while growing authentic reviews.",
    ],
  },
  {
    slug: "qr-mistakes-and-standee",
    image: "/blog/06-qr-mistakes-and-standee.webp",
    category: "branding",
    readMin: 3,
    titleAr: "أشهر أخطاء طباعة QR الطاولات وإزاي تصمم Standee شيك يتقري من أول ثانية",
    titleEn: "Common table QR printing mistakes & how to design scannable standees",
    excerptAr:
      "مساحة الأمان، التباين، ومكان الكود على الترابيزة — نصائح عملية وتصدير PDF جاهز للمطبعة من متحكم.",
    excerptEn:
      "Quiet zones, high contrast, and table placement — practical tips plus one-click print-ready PDF exports.",
    bodyAr: [
      "وضع كود QR صغير جداً أو بألوان باهتة على خلفية لامعة بيعطّل الكاميرا في إضاءة الكافيهات الهادئة.",
      "في متحكم تقدر تصدّر ملف QR Standee PDF بدقة الطباعة ومساحة أمان مضبوطة وشعار مطعمك جاهز للمطبعة فوراً.",
    ],
    bodyEn: [
      "Low-contrast codes or glossy reflections make table QRs frustrating in warm ambient cafe lighting.",
      "Mot7km exports crisp, high-contrast QR Standee PDFs with proper quiet zones ready to hand straight to your print shop.",
    ],
  },
  {
    slug: "happy-hour-and-ramadan",
    image: "/blog/09-happy-hour-and-ramadan.webp",
    category: "pricing",
    readMin: 3,
    titleAr: "جدولة عروض Happy Hour ومنيو الفطار والسحور تلقائياً بتوقيت القاهرة",
    titleEn: "Automate Happy Hour, Iftar & Suhoor menus on Cairo time",
    excerptAr:
      "اضبط مواعيد العروض مرة واحدة والمنيو يبدّل الأقسام والبانرات تلقائياً في الميعاد بدون تدخل يومي.",
    excerptEn:
      "Schedule your promotional banners and seasonal menus once and let Mot7km publish and hide them automatically.",
    bodyAr: [
      "في أوقات الذروة أو مواسم رمضان، مفيش وقت كل يوم تدخل تفتح قسم الفطار الساعة 5 م وتقفله 8 م وبعدها تفتح السحور 11 م.",
      "جدولة العروض في متحكم شغالة بتوقيت القاهرة وتظهر وتخفي العروض والأقسام الموسمية أوتوماتيكياً في ميعادها بالثانية.",
    ],
    bodyEn: [
      "During busy shifts or Ramadan evenings, manually toggling menus every few hours leads to missed offers and wrong prices.",
      "Mot7km's Cairo-time scheduler publishes and hides Happy Hour, Iftar, and Suhoor sections automatically on time.",
    ],
  },
];

const CATEGORIES = [
  { id: "all", ar: "كل المقالات", en: "All Guides" },
  { id: "ai", ar: "الذكاء الاصطناعي والأسعار", en: "AI & Pricing" },
  { id: "growth", ar: "زيادة المبيعات", en: "Growth & Orders" },
  { id: "branding", ar: "الهوية والـ QR", en: "Branding & QR" },
  { id: "pricing", ar: "العروض والجدولة", en: "Promos" },
] as const;

export default function BlogPage() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      const catOk = category === "all" || art.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        art.titleAr.toLowerCase().includes(q) ||
        art.titleEn.toLowerCase().includes(q) ||
        art.excerptAr.toLowerCase().includes(q) ||
        art.excerptEn.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-24">
        <ResponsiveContainer size="default">
          {/* Editorial Blog Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
              <BookOpen
                size={13}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "مدونة متحكم" : "MOT7KM JOURNAL"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.9rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  أدلة عملية لنمو{" "}
                  <span className="text-accent-sky">مطعمك وكافيهك</span>
                </>
              ) : (
                <>
                  Practical guides to grow{" "}
                  <span className="text-accent-sky">your venue</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
              {isRtl
                ? "استراتيجيات واضحة للتحول لمنيو QR، تقليل مصاريف الطباعة، وزيادة طلباتك المباشرة بـ 0% عمولة في مصر."
                : "Actionable playbooks for QR menus, cutting print waste, and growing direct 0% commission orders."}
            </p>
          </motion.div>

          {/* Search & Category Filter Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--brand-ocean)]/40 border border-[#38BDF8]/50 text-white"
                        : "bg-white/[0.035] hover:bg-white/[0.08] border border-white/[0.09] text-[var(--text-muted)] hover:text-white"
                    }`}
                  >
                    {isRtl ? cat.ar : cat.en}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                size={15}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 text-[var(--text-subtle)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isRtl ? "ابحث في المقالات..." : "Search articles..."
                }
                className="w-full h-11 sm:h-10 ps-10 pe-4 rounded-xl bg-[#0A1124]/85 border border-white/[0.12] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
              />
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <SpotlightCard
                key={article.slug}
                variant="default"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[21px]"
                className="flex transition-transform duration-250 hover:-translate-y-1"
                innerClassName="flex flex-col"
              >
                <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-white/[0.08] bg-[#040813]">
                  <Image
                    src={article.image}
                    alt={isRtl ? article.titleAr : article.titleEn}
                    width={1200}
                    height={630}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/spot:scale-[1.03]"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 relative z-10">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)] mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/25 font-semibold text-[#7DD3FC]">
                      {
                        CATEGORIES.find((c) => c.id === article.category)?.[
                          isRtl ? "ar" : "en"
                        ]
                      }
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} aria-hidden="true" />
                      <LtrNumber variant="display">{article.readMin}</LtrNumber>{" "}
                      {isRtl ? "د قراءة" : "min read"}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-base sm:text-lg text-white leading-snug mb-2.5">
                    {isRtl ? article.titleAr : article.titleEn}
                  </h2>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5 flex-1">
                    {isRtl ? article.excerptAr : article.excerptEn}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-display font-bold text-[var(--sky-soft)] hover:text-white transition-colors cursor-pointer group self-start"
                  >
                    <span>{isRtl ? "اقرأ الدليل كاملاً" : "Read full guide"}</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    />
                  </button>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-sm text-[var(--text-muted)]">
              {isRtl
                ? "لا توجد مقالات مطابقة لبحثك حالياً."
                : "No articles match your search."}
            </div>
          )}
        </ResponsiveContainer>
      </section>

      {/* Clean Obsidian Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#02050E]/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[86dvh] overflow-y-auto rounded-[24px] glass-bezel-sky"
            >
              <div className="glass-obsidian rounded-[22.5px] overflow-hidden">
                <div className="relative aspect-[1200/630] w-full bg-[#040813]">
                  <Image
                    src={selectedArticle.image}
                    alt={
                      isRtl ? selectedArticle.titleAr : selectedArticle.titleEn
                    }
                    width={1200}
                    height={630}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    aria-label={isRtl ? "إغلاق" : "Close"}
                    className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-[#040813]/85 hover:bg-[#040813] border border-white/20 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X size={17} />
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white leading-snug">
                    {isRtl ? selectedArticle.titleAr : selectedArticle.titleEn}
                  </h2>

                  <div className="space-y-3.5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.8]">
                    {(isRtl
                      ? selectedArticle.bodyAr
                      : selectedArticle.bodyEn
                    ).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        isRtl
                          ? `أهلاً متحكم، قرأت مقال "${selectedArticle.titleAr}" وعايز أجرب 14 يوم مجاناً`
                          : `Hello Mot7km, I read "${selectedArticle.titleEn}" and want to try the 14-day free trial`,
                        getActiveRefCode()
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-xl btn-whatsapp-solid font-display font-bold text-xs sm:text-sm"
                    >
                      <MessageCircle size={15} aria-hidden="true" />
                      <span>
                        {isRtl ? "جرّب متحكم 14 يوم مجاناً" : "Try Mot7km 14 Days Free"}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedArticle(null)}
                      className="h-10 px-4 rounded-xl btn-secondary text-xs font-semibold cursor-pointer"
                    >
                      {isRtl ? "إغلاق" : "Close"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="divider-hairline" />
      <FinalCTA />
      <Footer />
    </main>
  );
}
