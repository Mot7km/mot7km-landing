"use client";

import { useState, useMemo, useCallback, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  MessageCircle,
  Clock,
  ShieldCheck,
  Copy,
  Check,
  ArrowRight,
  MapPin,
  Sparkles,
  QrCode,
  Globe,
} from "lucide-react";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { generateQrMatrix } from "@/lib/qr";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TOPICS = [
  {
    id: "setup",
    ar: "تجهيز المنيو مجاناً بالـ AI",
    en: "Free AI Menu Setup",
    placeholderAr: "هبعتلكم صور المنيو الورقي لتجهيزه بألوان مطعمي...",
    placeholderEn: "I will send photos of my paper menu for free AI setup...",
  },
  {
    id: "founding30",
    ar: "حجز عرض Founding 30",
    en: "Founding 30 Offer",
    placeholderAr: "عايز أحجز مكان في عرض Founding 30 (665 ج.م/شهر)...",
    placeholderEn: "I'd like to reserve a Founding 30 spot (665 EGP/mo)...",
  },
  {
    id: "branches",
    ar: "تسعير 3+ فروع",
    en: "3+ Branches Quote",
    placeholderAr: "عندي أكتر من فرعين وعايز تفاصيل التسعير المخصص...",
    placeholderEn: "I operate 3+ locations and need a custom quote...",
  },
  {
    id: "instapay",
    ar: "تفعيل اشتراك InstaPay",
    en: "InstaPay Activation",
    placeholderAr: "حوّلت الاشتراك عبر InstaPay وده تأكيد التفعيل...",
    placeholderEn: "I transferred via InstaPay and want to activate my plan...",
  },
  {
    id: "general",
    ar: "استفسار عام / دعم",
    en: "General Support",
    placeholderAr: "اكتب استفسارك عن الباقات أو القوالب أو التشغيل...",
    placeholderEn: "Ask us anything about plans, templates, or setup...",
  },
] as const;

function WhatsAppQrSvg({ label }: { label: string }) {
  const matrix = useMemo(
    () => generateQrMatrix(`https://wa.me/${BRAND.whatsappNumber}`),
    []
  );
  const size = matrix.length;
  const quiet = 2;
  const total = size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={label}
      className="w-24 h-24 rounded-xl bg-white p-1.5 shadow-[0_10px_28px_rgba(2,6,23,0.55)] shrink-0"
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

export default function ContactPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [topicId, setTopicId] = useState<(typeof TOPICS)[number]["id"]>("setup");
  const [name, setName] = useState("");
  const [venue, setVenue] = useState("");
  const [message, setMessage] = useState("");
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedInstaPay, setCopiedInstaPay] = useState(false);

  const selectedTopic =
    TOPICS.find((item) => item.id === topicId) ?? TOPICS[0];

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  const handleCopyInstaPay = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRAND.instapayNumber);
      setCopiedInstaPay(true);
      window.setTimeout(() => setCopiedInstaPay(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const text = isRtl
        ? `أهلاً متحكم، [الموضوع: ${selectedTopic.ar}] — أنا ${name.trim()}${
            venue.trim() ? ` من ${venue.trim()}` : ""
          } — ${message.trim()}`
        : `Hello Mot7km, [Topic: ${selectedTopic.en}] — I'm ${name.trim()}${
            venue.trim() ? ` from ${venue.trim()}` : ""
          } — ${message.trim()}`;

      window.open(
        buildWhatsAppUrl(text, getActiveRefCode()),
        "_blank",
        "noopener,noreferrer"
      );
    },
    [selectedTopic, name, venue, message, isRtl]
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 overflow-x-clip">
        {/* Soft Ambient Ocean & Teal Studio Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1040px] h-[440px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 62% 54% at 50% 18%, rgba(24, 138, 194, 0.20) 0%, rgba(20, 184, 166, 0.09) 50%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="default">
          {/* Hero Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-5">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
              </span>
              <span
                className={`text-[11px] font-semibold text-[var(--text-secondary)] ${
                  isRtl
                    ? "tracking-normal"
                    : "font-latin tracking-[0.12em] uppercase"
                }`}
              >
                {isRtl
                  ? "تواصل معنا • رد خلال 15–30 دقيقة"
                  : "CONTACT MOT7KM • 15–30 MIN REPLY"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.6vw,3rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  فريق متحكم معاك{" "}
                  <span className="text-accent-sky">في كل خطوة</span>
                </>
              ) : (
                <>
                  Direct support for{" "}
                  <span className="text-accent-sky">your venue</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
              {isRtl
                ? "اختار موضوع رسالتك وهنفتحلك محادثة جاهزة على واتساب مع الفريق مباشرةً — لتجهيز المنيو مجاناً، حجز Founding 30، أو تفعيل InstaPay."
                : "Pick a topic below to open a ready message straight to our team on WhatsApp for free AI setup, Founding 30, or InstaPay activation."}
            </p>
          </motion.div>

          {/* 12-Col Split: Smart Inquiry Composer (7) + Direct Concierge Panel (5) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-8 items-start">
            {/* START COLUMN (7 cols): Smart Inquiry Composer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[26px]"
                innerRadiusClass="rounded-[24.5px]"
                topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(24, 138, 194, 0.18) 0%, transparent 74%)"
                innerClassName="p-6 sm:p-8"
              >
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 relative z-10"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[var(--sky-soft)] mb-1.5">
                      <Sparkles size={13.5} aria-hidden="true" />
                      <span>
                        {isRtl ? "ابعت رسالتك مباشرة" : "Direct Inquiry Composer"}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                      {isRtl
                        ? "اختار الموضوع وابدأ المحادثة"
                        : "Pick a topic and message us"}
                    </h2>
                  </div>

                  {/* Quick Topic Chips */}
                  <div>
                    <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                      {isRtl ? "موضوع الرسالة" : "Topic"}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((item) => {
                        const selected = topicId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTopicId(item.id)}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? item.id === "founding30"
                                  ? "bg-[var(--founding-gold-deep)]/22 border border-[var(--founding-gold)]/55 text-[#F3D98B]"
                                  : "bg-[var(--brand-ocean)]/40 border border-[#38BDF8]/55 text-white"
                                : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[var(--text-secondary)]"
                            }`}
                          >
                            {selected && (
                              <Check size={12.5} aria-hidden="true" />
                            )}
                            <span>{isRtl ? item.ar : item.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                      >
                        {isRtl ? "اسمك" : "Your Name"}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isRtl ? "مثال: أحمد" : "e.g., Ahmed"}
                        className="w-full min-h-[46px] px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-venue"
                        className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                      >
                        {isRtl
                          ? "اسم المطعم / الكافيه (اختياري)"
                          : "Venue Name (Optional)"}
                      </label>
                      <input
                        id="contact-venue"
                        type="text"
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        placeholder={
                          isRtl ? "مثال: روستري كافيه" : "e.g., Roastery Cafe"
                        }
                        className="w-full min-h-[46px] px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                    >
                      {isRtl ? "رسالتك أو استفسارك" : "Your Message"}
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isRtl
                          ? selectedTopic.placeholderAr
                          : selectedTopic.placeholderEn
                      }
                      className="w-full p-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-6 rounded-xl btn-whatsapp-solid font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>
                      {isRtl ? "إرسال عبر واتساب" : "Send via WhatsApp"}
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

            {/* END COLUMN (5 cols): Direct Concierge Panel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 space-y-5"
            >
              {/* Card 1: Direct WhatsApp + Desktop Scannable QR */}
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                innerClassName="p-5 sm:p-6"
              >
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="space-y-2.5 min-w-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-whatsapp)]">
                      <MessageCircle size={14} aria-hidden="true" />
                      <span>
                        {isRtl ? "المبيعات والتجهيز" : "WhatsApp Direct"}
                      </span>
                    </span>

                    <LtrNumber className="block text-xl font-extrabold text-white">
                      {BRAND.whatsappDisplay}
                    </LtrNumber>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          isRtl
                            ? "أهلاً متحكم، عايز أتواصل مع الفريق"
                            : "Hello Mot7km, I'd like to connect with the team",
                          getActiveRefCode()
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-whatsapp)] hover:underline"
                      >
                        <span>{isRtl ? "افتح واتساب" : "Open Chat"}</span>
                        <ArrowRight
                          size={12.5}
                          className="rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.12] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check
                              size={11.5}
                              className="text-[var(--teal-soft)]"
                              aria-hidden="true"
                            />
                            <span className="text-[var(--teal-soft)]">
                              {isRtl ? "تم" : "Copied"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy size={11.5} aria-hidden="true" />
                            <span>{isRtl ? "نسخ" : "Copy"}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="hidden sm:flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                      <QrCode size={12} aria-hidden="true" />
                      <span>
                        {isRtl
                          ? "امسح الكود للفتح على موبايلك"
                          : "Scan to open on phone"}
                      </span>
                    </p>
                  </div>

                  <div className="hidden sm:block shrink-0">
                    <WhatsAppQrSvg
                      label={
                        isRtl
                          ? "كود QR للتواصل المباشر مع متحكم عبر واتساب"
                          : "QR code to message Mot7km on WhatsApp"
                      }
                    />
                  </div>
                </div>
              </SpotlightCard>

              {/* Card 2: Fast InstaPay Activation */}
              <SpotlightCard
                variant="gold"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                innerClassName="p-5 sm:p-6 space-y-3"
                topGlowGradient="radial-gradient(ellipse 80% 45% at 50% -10%, rgba(212, 175, 55, 0.14) 0%, transparent 74%)"
              >
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F3D98B]">
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>
                      {isRtl
                        ? "الاشتراكات وتفعيل InstaPay"
                        : "InstaPay Activation"}
                    </span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--founding-gold-deep)]/18 border border-[var(--founding-gold)]/38 text-[10.5px] font-bold text-[#F3D98B]">
                    {isRtl ? "15–30 د" : "15–30 min"}
                  </span>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <LtrNumber className="text-lg font-extrabold text-white">
                    {BRAND.instapayNumber}
                  </LtrNumber>
                  <button
                    type="button"
                    onClick={handleCopyInstaPay}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl bg-[var(--founding-gold-deep)]/18 hover:bg-[var(--founding-gold-deep)]/28 border border-[var(--founding-gold)]/40 text-xs font-bold text-[#F3D98B] transition-colors cursor-pointer"
                  >
                    {copiedInstaPay ? (
                      <>
                        <Check size={12.5} aria-hidden="true" />
                        <span>{isRtl ? "تم النسخ" : "Copied"}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12.5} aria-hidden="true" />
                        <span>{isRtl ? "نسخ الرقم" : "Copy"}</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="relative z-10 text-xs text-[var(--text-muted)] leading-relaxed">
                  {isRtl
                    ? "حوّل قيمة الباقة وأرسل الإيصال على واتساب لتفعيل فوري."
                    : "Transfer your plan fee and share the receipt on WhatsApp for fast activation."}
                </p>
              </SpotlightCard>

              {/* Card 3: Coverage & Official Handle */}
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                innerClassName="p-5 sm:p-6 space-y-3"
              >
                <div className="relative z-10 flex items-center gap-2.5 text-xs sm:text-sm text-white font-semibold">
                  <MapPin
                    size={15}
                    className="text-[var(--sky-soft)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isRtl
                      ? "القاهرة، مصر — نخدم كل المحافظات"
                      : "Cairo, Egypt — Serving all governorates"}
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-2.5 text-xs text-[var(--text-secondary)]">
                  <Clock
                    size={14}
                    className="text-[var(--teal-soft)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isRtl
                      ? "دعم يومي بتوقيت القاهرة"
                      : "Daily support (Cairo time)"}
                  </span>
                </div>

                <div className="relative z-10 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe size={13} aria-hidden="true" />
                    <LtrNumber>mot7km.store</LtrNumber>
                  </span>
                  <LtrNumber className="font-semibold text-[var(--sky-soft)]">
                    {BRAND.handle}
                  </LtrNumber>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <FAQ />
      <Footer />
    </main>
  );
}
