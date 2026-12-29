"use client";

import { useState, useCallback, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  MessageCircle,
  Sparkles,
  Check,
  ArrowRight,
  Store,
  Clock,
  ShieldCheck,
} from "lucide-react";
import TemplatesShowcase from "@/components/sections/TemplatesShowcase";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VENUE_TYPES = [
  { id: "cafe", ar: "كافيه / قهوة مختصة", en: "Specialty Cafe" },
  { id: "restaurant", ar: "مطعم / جريل", en: "Restaurant / Grill" },
  { id: "qsr", ar: "برجر / وجبات سريعة", en: "Burger / QSR" },
  { id: "bakery", ar: "مخبز / حلويات", en: "Bakery & Pastry" },
  { id: "juice", ar: "عصائر / هيلثي", en: "Juice & Healthy" },
] as const;

export default function DemoPage() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [venueName, setVenueName] = useState("");
  const [venueType, setVenueType] = useState<string>("cafe");
  const [branches, setBranches] = useState("1");

  const handleRequestPreview = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const selectedVenue =
        VENUE_TYPES.find((v) => v.id === venueType) ?? VENUE_TYPES[0];
      const cleanName = venueName.trim();
      const msg = isRtl
        ? `أهلاً متحكم، عايز أجهّز معاينة حيّة مجانية لمنيو مطعمي${
            cleanName ? ` (${cleanName})` : ""
          } — النشاط: ${selectedVenue.ar} — عدد الفروع: ${branches}`
        : `Hello Mot7km, I want a free live menu preview${
            cleanName ? ` for ${cleanName}` : ""
          } — Category: ${selectedVenue.en} — Branches: ${branches}`;

      const url = buildWhatsAppUrl(msg, getActiveRefCode());
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [venueName, venueType, branches, isRtl]
  );

  const guarantees = [
    {
      icon: Sparkles,
      titleAr: "تجهيز مجاني بالـ AI",
      titleEn: "Free AI Menu Import",
      descAr: "ابعت صور المنيو الورقي ونجهّز لك معاينة حيّة بألوان اللوجو.",
      descEn: "Send photos of your menu and get a branded live preview.",
    },
    {
      icon: Clock,
      titleAr: "معاينة خلال نفس اليوم",
      titleEn: "Same-Day Live Preview",
      descAr: "بتستلم رابط منيو مكانك خلال 15–30 دقيقة في أوقات العمل.",
      descEn: "Receive your live storefront link in 15–30 min during work hours.",
    },
    {
      icon: ShieldCheck,
      titleAr: "14 يوم تجربة بدون بطاقة",
      titleEn: "14-Day Card-Free Trial",
      descAr: "جرّب باقة Pro Brand بالكامل قبل أي التزام أو اشتراك.",
      descEn: "Test full Pro Brand features with zero upfront commitment.",
    },
  ] as const;

  return (
    <main className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col">
      {/* Live Interactive Templates & Scannable QR Stage */}
      <div className="pt-4">
        <TemplatesShowcase />
      </div>

      {/* Custom Done-For-You Preview Request Section */}
      <section
        dir={isRtl ? "rtl" : "ltr"}
        className="relative py-20 sm:py-24 bg-transparent overflow-x-clip"
      >
        <ResponsiveContainer size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Start: Copy & Guarantees */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
                  <Store
                    size={13}
                    className="text-[var(--mot7km-glow)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                    {isRtl ? "معاينة خاصة لمطعمك" : "CUSTOM LIVE PREVIEW"}
                  </span>
                </div>

                <h1
                  className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.45rem)] heading-metallic mb-3 ${
                    isRtl
                      ? "leading-[1.28] tracking-normal"
                      : "leading-[1.14] tracking-[-0.025em]"
                  }`}
                >
                  {isRtl ? (
                    <>
                      شوف منيو مطعمك الحقيقي{" "}
                      <span className="text-accent-sky">قبل ما تشترك</span>
                    </>
                  ) : (
                    <>
                      See your real venue menu{" "}
                      <span className="text-accent-sky">before you subscribe</span>
                    </>
                  )}
                </h1>

                <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.7]">
                  {isRtl
                    ? "اكتب اسم مكانك واختار نوع النشاط، واضغط عشان نفتحلك واتساب ونجهّز منيو مطعمك بالكامل مجاناً."
                    : "Enter your venue name and category to open WhatsApp and receive your custom branded preview free."}
                </p>
              </div>

              <div className="space-y-3">
                {guarantees.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.titleEn}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#0A1124]/75 border border-white/[0.09]"
                    >
                      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--brand-ocean)]/22 border border-[#38BDF8]/35 text-[var(--sky-soft)] shrink-0">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display font-bold text-sm text-white mb-0.5">
                          {isRtl ? item.titleAr : item.titleEn}
                        </h2>
                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                          {isRtl ? item.descAr : item.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* End: Crisp Obsidian Preview Request Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(24, 138, 194, 0.18) 0%, transparent 74%)"
                innerClassName="p-6 sm:p-8"
              >
                <form
                  onSubmit={handleRequestPreview}
                  className="space-y-5 relative z-10"
                >
                  <div>
                    <label
                      htmlFor="demo-venue-name"
                      className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                    >
                      {isRtl ? "اسم المطعم أو الكافيه" : "Restaurant or Cafe Name"}
                    </label>
                    <input
                      id="demo-venue-name"
                      type="text"
                      required
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      placeholder={
                        isRtl ? "مثال: روستري كافيه" : "e.g., Roastery Cafe"
                      }
                      className="w-full h-12 px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                      {isRtl ? "نوع النشاط" : "Venue Type"}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {VENUE_TYPES.map((type) => {
                        const selected = venueType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setVenueType(type.id)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? "bg-[var(--brand-ocean)]/40 border border-[#38BDF8]/55 text-white"
                                : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[var(--text-secondary)]"
                            }`}
                          >
                            {selected && (
                              <Check
                                size={12.5}
                                className="text-[#7DD3FC]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{isRtl ? type.ar : type.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                      {isRtl ? "عدد الفروع" : "Number of Branches"}
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { val: "1", ar: "فرع واحد", en: "1 Branch" },
                        { val: "2", ar: "فرعين", en: "2 Branches" },
                        { val: "3+", ar: "3 فروع فأكثر", en: "3+ Branches" },
                      ].map((opt) => {
                        const selected = branches === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setBranches(opt.val)}
                            className={`h-11 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              selected
                                ? "bg-[var(--brand-ocean)]/40 border border-[#38BDF8]/55 text-white"
                                : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[var(--text-secondary)]"
                            }`}
                          >
                            {isRtl ? opt.ar : opt.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-6 rounded-xl btn-whatsapp-solid font-display font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-whatsapp)]"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>
                      {isRtl
                        ? "اطلب معاينة منيو مطعمك مجاناً على واتساب"
                        : "Request Free Live Preview on WhatsApp"}
                    </span>
                    <ArrowRight
                      size={15}
                      className="rtl:rotate-180 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </form>
              </SpotlightCard>
            </motion.div>
          </div>
        </ResponsiveContainer>
      </section>

      <Footer />
    </main>
  );
}
