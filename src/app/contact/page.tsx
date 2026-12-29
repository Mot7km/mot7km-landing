"use client";

import { useState, useCallback, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  MessageCircle,
  Clock,
  ShieldCheck,
  Copy,
  Check,
  ArrowRight,
  Globe,
} from "lucide-react";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ContactPage() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [name, setName] = useState("");
  const [venue, setVenue] = useState("");
  const [message, setMessage] = useState("");
  const [copiedInstaPay, setCopiedInstaPay] = useState(false);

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
        ? `أهلاً متحكم، أنا ${name.trim()}${
            venue.trim() ? ` من ${venue.trim()}` : ""
          } — ${message.trim()}`
        : `Hello Mot7km, I'm ${name.trim()}${
            venue.trim() ? ` from ${venue.trim()}` : ""
          } — ${message.trim()}`;
      window.open(
        buildWhatsAppUrl(text, getActiveRefCode()),
        "_blank",
        "noopener,noreferrer"
      );
    },
    [name, venue, message, isRtl]
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-24">
        <ResponsiveContainer size="default">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] mb-4">
              <MessageCircle
                size={13}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "تواصل معنا" : "CONTACT MOT7KM"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.85rem)] heading-metallic mb-4 ${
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
                ? "سواء عايز تجهّز منيو مطعمك بالـ AI، عندك أكتر من فرعين، أو محتاج تفعيل InstaPay — بنرد عليك مباشرةً على واتساب."
                : "Whether you need free AI menu setup, 3+ branches pricing, or InstaPay activation — reach our team directly on WhatsApp."}
            </p>
          </motion.div>

          {/* 3 Real Egypt Contact Channels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            <SpotlightCard
              variant="sky"
              radiusClass="rounded-[22px]"
              innerRadiusClass="rounded-[20.5px]"
              innerClassName="p-6 flex flex-col justify-between gap-4"
            >
              <div className="relative z-10">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--whatsapp-green)]/15 border border-[var(--whatsapp-green)]/35 text-[var(--color-whatsapp)] mb-4">
                  <MessageCircle size={18} aria-hidden="true" />
                </span>
                <h2 className="font-display font-bold text-base text-white mb-1">
                  {isRtl ? "المبيعات والتجهيز (واتساب)" : "Sales & Onboarding"}
                </h2>
                <LtrNumber className="text-base font-bold text-[var(--sky-soft)] block mb-1">
                  {BRAND.whatsappDisplay}
                </LtrNumber>
                <p className="text-xs text-[var(--text-muted)]">
                  {isRtl
                    ? "تجهيز المنيو مجاناً والرد السريع يومياً"
                    : "Free menu setup & fast daily support"}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  isRtl
                    ? "أهلاً متحكم، عايز أتواصل مع الفريق"
                    : "Hello Mot7km, I'd like to connect with the team",
                  getActiveRefCode()
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-whatsapp)] hover:underline"
              >
                <span>{isRtl ? "افتح محادثة واتساب" : "Open WhatsApp Chat"}</span>
                <ArrowRight size={13} className="rtl:rotate-180" aria-hidden="true" />
              </a>
            </SpotlightCard>

            <SpotlightCard
              variant="default"
              radiusClass="rounded-[22px]"
              innerRadiusClass="rounded-[21px]"
              innerClassName="p-6 flex flex-col justify-between gap-4"
            >
              <div className="relative z-10">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--brand-ocean)]/22 border border-[#38BDF8]/35 text-[var(--sky-soft)] mb-4">
                  <ShieldCheck size={18} aria-hidden="true" />
                </span>
                <h2 className="font-display font-bold text-base text-white mb-1">
                  {isRtl ? "الاشتراكات وتفعيل InstaPay" : "InstaPay Billing"}
                </h2>
                <LtrNumber className="text-base font-bold text-white block mb-1">
                  {BRAND.instapayNumber}
                </LtrNumber>
                <p className="text-xs text-[var(--text-muted)]">
                  {isRtl
                    ? "تفعيل يدوي سريع خلال 15–30 دقيقة"
                    : "Fast manual activation in 15–30 min"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyInstaPay}
                className="relative z-10 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--sky-soft)] hover:text-white cursor-pointer self-start"
              >
                {copiedInstaPay ? (
                  <>
                    <Check size={13} className="text-[var(--teal-soft)]" />
                    <span className="text-[var(--teal-soft)]">
                      {isRtl ? "تم نسخ رقم InstaPay" : "InstaPay number copied"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>{isRtl ? "نسخ رقم InstaPay" : "Copy InstaPay number"}</span>
                  </>
                )}
              </button>
            </SpotlightCard>

            <SpotlightCard
              variant="default"
              radiusClass="rounded-[22px]"
              innerRadiusClass="rounded-[21px]"
              innerClassName="p-6 flex flex-col justify-between gap-4"
            >
              <div className="relative z-10">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] text-[var(--sky-soft)] mb-4">
                  <Globe size={18} aria-hidden="true" />
                </span>
                <h2 className="font-display font-bold text-base text-white mb-1">
                  {isRtl ? "السوق والتغطية" : "Market & Hours"}
                </h2>
                <div className="text-sm font-bold text-white mb-1">
                  {isRtl ? "مصر — كل المحافظات" : "Egypt — Nationwide"}
                </div>
                <p className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" />
                  <span>
                    {isRtl ? "دعم يومي بتوقيت القاهرة" : "Daily support (Cairo time)"}
                  </span>
                </p>
              </div>
              <LtrNumber className="relative z-10 text-xs font-semibold text-[var(--text-secondary)]">
                {BRAND.handle} • mot7km.store
              </LtrNumber>
            </SpotlightCard>
          </div>

          {/* Direct Message Composer -> Opens WhatsApp cleanly */}
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[26px]"
            innerRadiusClass="rounded-[24.5px]"
            topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(24, 138, 194, 0.16) 0%, transparent 74%)"
            innerClassName="p-6 sm:p-9"
          >
            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto space-y-5 relative z-10"
            >
              <div className="text-center mb-2">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-1.5">
                  {isRtl ? "ابعت رسالتك مباشرة" : "Send us a direct message"}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  {isRtl
                    ? "هنفتحلك رسالتك جاهزة على واتساب عشان نرد عليك في أسرع وقت."
                    : "Your inquiry opens prefilled in WhatsApp for the fastest human reply."}
                </p>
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
                    className="w-full h-11 px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-venue"
                    className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                  >
                    {isRtl ? "اسم المطعم / الكافيه (اختياري)" : "Venue Name (Optional)"}
                  </label>
                  <input
                    id="contact-venue"
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder={isRtl ? "مثال: روستري كافيه" : "e.g., Roastery Cafe"}
                    className="w-full h-11 px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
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
                      ? "اكتب استفسارك عن الباقات أو الفروع أو التجهيز..."
                      : "Tell us about your venue, branches, or question..."
                  }
                  className="w-full p-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 rounded-xl btn-primary font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>
                  {isRtl ? "إرسال عبر واتساب" : "Send via WhatsApp"}
                </span>
                <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
              </button>
            </form>
          </SpotlightCard>
        </ResponsiveContainer>
      </section>

      <div className="divider-hairline" />
      <FAQ />
      <Footer />
    </main>
  );
}
