"use client";

import { useState, useCallback, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Trash2,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Mail,
  MessageCircle,
  Check,
  Clock,
  Sparkles,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { LegalHubTabs } from "@/components/legal/LegalDocumentShell";
import { buildWhatsAppUrl } from "@/lib/constants";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const REASONS = [
  { id: "closed", ar: "إغلاق أو توقف النشاط", en: "Venue closed" },
  { id: "pause", ar: "إيقاف مؤقت", en: "Pausing temporarily" },
  { id: "testing", ar: "كنت بجرب فقط", en: "Just testing" },
  { id: "other", ar: "سبب آخر", en: "Other" },
] as const;

export default function DeleteAccountClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [accountRef, setAccountRef] = useState("");
  const [selectedReason, setSelectedReason] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reasonLabel = getReasonLabel(selectedReason, isRtl);

  const composedText = isRtl
    ? `طلب حذف حساب وبيانات متحكم — الحساب/الرقم المسجل: ${accountRef.trim()}${
        reasonLabel ? ` — السبب: ${reasonLabel}` : ""
      }${notes.trim() ? ` — ملاحظة: ${notes.trim()}` : ""}`
    : `Mot7km Account & Data Deletion Request — Registered Account/Phone: ${accountRef.trim()}${
        reasonLabel ? ` — Reason: ${reasonLabel}` : ""
      }${notes.trim() ? ` — Note: ${notes.trim()}` : ""}`;

  const mailtoHref = `mailto:privacy@mot7km.store?subject=${encodeURIComponent(
    isRtl
      ? "طلب حذف حساب وبيانات متحكم"
      : "Mot7km Account & Data Deletion Request"
  )}&body=${encodeURIComponent(composedText)}`;

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (!confirmed || !accountRef.trim()) return;
      setSubmitted(true);
      window.open(
        buildWhatsAppUrl(composedText),
        "_blank",
        "noopener,noreferrer"
      );
    },
    [confirmed, accountRef, composedText]
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <section className="relative flex-1 pt-12 sm:pt-16 pb-20 sm:pb-24 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[960px] h-[380px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 52% at 50% 18%, rgba(244, 63, 94, 0.12) 0%, rgba(24, 138, 194, 0.08) 52%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="default">
          <LegalHubTabs activePath="/delete-account" isRtl={isRtl} />

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--rose-pain)]/12 border border-[var(--rose-pain)]/32 mb-4">
              <ShieldAlert
                size={13.5}
                className="text-[var(--rose-soft)] shrink-0"
                aria-hidden="true"
              />
              <span
                className={`text-[11px] font-semibold text-[var(--rose-soft)] ${
                  isRtl
                    ? "tracking-normal"
                    : "font-latin tracking-[0.12em] uppercase"
                }`}
              >
                {isRtl
                  ? "الخصوصية وحذف البيانات"
                  : "DATA & ACCOUNT DELETION"}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.75rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl
                ? "طلب حذف الحساب والبيانات"
                : "Request Account & Data Deletion"}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-[58ch] mx-auto">
              {isRtl
                ? "يمكنك طلب الحذف النهائي لحسابك في متحكم وكل بيانات المنيو والفروع المرتبطة به. يتم تنفيذ الطلب خلال 7 أيام عمل بعد التحقق من ملكية الحساب."
                : "You can permanently delete your Mot7km owner account and all associated menus, branches, and media. Requests are completed within 7 business days after ownership verification."}
            </p>
          </motion.header>

          {/* 12-Col Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-8 items-start">
            {/* Form Column (7 cols) */}
            <div className="lg:col-span-7">
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[26px]"
                innerRadiusClass="rounded-[24.5px]"
                innerClassName="p-6 sm:p-8"
              >
                <div className="relative z-10 space-y-6">
                  {submitted && (
                    <div className="p-4 rounded-xl bg-[var(--growth-teal)]/12 border border-[var(--growth-teal)]/35 flex items-start gap-3 text-xs sm:text-sm text-[var(--teal-soft)]">
                      <CheckCircle2
                        size={18}
                        className="shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        {isRtl
                          ? "تم تجهيز طلب الحذف وفتح محادثة التحقق مع فريق الدعم. سيتم التنفيذ خلال 7 أيام عمل بعد التأكيد."
                          : "Your deletion request has been prepared for verification with our support team. Completion takes up to 7 business days."}
                      </span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="del-account-ref"
                        className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                      >
                        {isRtl
                          ? "البريد الإلكتروني أو رقم الموبايل المسجل"
                          : "Registered Email or Phone Number"}
                      </label>
                      <input
                        id="del-account-ref"
                        type="text"
                        required
                        value={accountRef}
                        onChange={(e) => setAccountRef(e.target.value)}
                        placeholder={
                          isRtl
                            ? "مثال: 010xxxxxxxx أو owner@venue.com"
                            : "e.g., 010xxxxxxxx or owner@venue.com"
                        }
                        className="w-full min-h-[46px] px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-bold text-[var(--text-secondary)] mb-2.5">
                        {isRtl
                          ? "سبب الحذف (اختياري)"
                          : "Reason (Optional)"}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {REASONS.map((r) => {
                          const active = selectedReason === r.id;
                          return (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() =>
                                setSelectedReason(active ? "" : r.id)
                              }
                              aria-pressed={active}
                              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? "bg-white/[0.12] border-white/[0.28] text-white"
                                  : "bg-white/[0.035] border-white/[0.09] text-[var(--text-muted)] hover:text-white"
                              }`}
                            >
                              {active && <Check size={12} aria-hidden="true" />}
                              <span>{isRtl ? r.ar : r.en}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="del-reason"
                        className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                      >
                        {isRtl ? "ملاحظات إضافية (اختياري)" : "Additional Notes (Optional)"}
                      </label>
                      <textarea
                        id="del-reason"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full p-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] resize-none"
                      />
                    </div>

                    {/* Mandatory Permanent Deletion Confirmation */}
                    <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--rose-pain)]/[0.06] border border-[var(--rose-pain)]/25 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={confirmed}
                        onChange={(e) => setConfirmed(e.target.checked)}
                        required
                        className="mt-1 h-4 w-4 accent-[#F43F5E] shrink-0"
                      />
                      <span className="text-xs sm:text-[13px] text-[var(--text-primary)]/90 leading-relaxed">
                        {isRtl
                          ? "أفهم أن الحذف نهائي لكل المنيوهات والأصناف والفروع المرتبطة بالحساب ولا يمكن التراجع عنه بعد التنفيذ."
                          : "I understand this permanently deletes all menus, items, images, and branches linked to my account and cannot be undone."}
                      </span>
                    </label>

                    <div className="space-y-2.5 pt-1">
                      <button
                        type="submit"
                        disabled={!confirmed || !accountRef.trim()}
                        className="w-full min-h-[48px] px-5 rounded-xl bg-[var(--rose-pain)]/18 hover:bg-[var(--rose-pain)]/28 disabled:opacity-45 disabled:cursor-not-allowed border border-[var(--rose-pain)]/45 text-sm font-display font-bold text-[var(--rose-soft)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        <MessageCircle size={15} aria-hidden="true" />
                        <span>
                          {isRtl
                            ? "إرسال طلب الحذف عبر واتساب"
                            : "Submit Deletion Request via WhatsApp"}
                        </span>
                        <ArrowRight
                          size={14}
                          className="rtl:rotate-180 shrink-0"
                          aria-hidden="true"
                        />
                      </button>

                      {/* Store-Compliant Email Alternative */}
                      <a
                        href={mailtoHref}
                        className="w-full min-h-[44px] px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.11] text-xs font-semibold text-[var(--text-secondary)] hover:text-white inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>
                          {isRtl
                            ? "أو إرسال الطلب عبر البريد الإلكتروني:"
                            : "Or submit via email:"}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-[var(--sky-soft)] inline-block [unicode-bidi:isolate]"
                        >
                          privacy@mot7km.store
                        </span>
                      </a>
                    </div>
                  </form>
                </div>
              </SpotlightCard>
            </div>

            {/* Transparency & Safety Panel (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              {/* What Gets Deleted */}
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                innerClassName="p-5 sm:p-6 space-y-3"
              >
                <h2 className="relative z-10 font-display font-bold text-base text-white">
                  {isRtl
                    ? "ما الذي يتم حذفه نهائياً؟"
                    : "What will be permanently deleted?"}
                </h2>
                <ul className="relative z-10 space-y-2.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                  {(isRtl
                    ? [
                        "حساب المالك وبيانات تسجيل الدخول والصلاحيات.",
                        "جميع المنيوهات والأصناف والأسعار والصور والروابط العامة.",
                        "إعدادات الفروع وأكواد الـ QR والعروض المجدولة.",
                      ]
                    : [
                        "Owner account credentials, profile, and role permissions.",
                        "All digital menus, items, pricing, images, and QR links.",
                        "Branch settings, QR standees, and scheduled promos.",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--rose-soft)] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>

              {/* 3-Step Deletion Timeline */}
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                innerClassName="p-5 sm:p-6 space-y-3.5"
              >
                <div className="relative z-10 flex items-center gap-2 text-sm font-display font-bold text-white">
                  <Clock
                    size={15}
                    className="text-[var(--sky-soft)]"
                    aria-hidden="true"
                  />
                  <span>
                    {isRtl ? "خطوات تنفيذ الطلب" : "How deletion works"}
                  </span>
                </div>

                <div className="relative z-10 space-y-3">
                  {[
                    {
                      num: "01",
                      ar: "استلام الطلب عبر واتساب أو البريد الإلكتروني",
                      en: "Request logged via WhatsApp or email",
                    },
                    {
                      num: "02",
                      ar: "التحقق من ملكية الحساب لحماية بياناتك",
                      en: "Ownership verification for account safety",
                    },
                    {
                      num: "03",
                      ar: "المسح النهائي خلال 7 أيام عمل وتأكيد الإتمام",
                      en: "Permanent purge within 7 business days",
                    },
                  ].map((step) => (
                    <div key={step.num} className="flex items-start gap-3">
                      <LtrNumber className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.10] text-[10.5px] font-bold text-[var(--sky-soft)] shrink-0 mt-0.5">
                        {step.num}
                      </LtrNumber>
                      <span className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {isRtl ? step.ar : step.en}
                      </span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>

              {/* Softer Alternative Card */}
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[24px]"
                innerRadiusClass="rounded-[22.5px]"
                innerClassName="p-5 sm:p-6 space-y-3"
              >
                <div className="relative z-10 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--sky-soft)]">
                  <Sparkles size={13.5} aria-hidden="true" />
                  <span>
                    {isRtl
                      ? "عايز توقف الاشتراك مؤقتاً فقط؟"
                      : "Only want to pause billing?"}
                  </span>
                </div>
                <p className="relative z-10 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {isRtl
                    ? "تقدر تكمل على باقة Free المجانية (0 ج.م) وتحتفظ ببيانات منيو مطعمك جاهزة وقت ما ترجع بدل الحذف النهائي."
                    : "You can downgrade to the Free plan (0 EGP) and keep your menu saved until you are ready to return."}
                </p>
                <div className="relative z-10 flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center min-h-[36px] px-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-semibold text-white transition-colors"
                  >
                    {isRtl ? "عرض باقة Free" : "View Free Plan"}
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center min-h-[36px] px-3.5 rounded-xl text-xs font-semibold text-[var(--sky-soft)] hover:text-white transition-colors"
                  >
                    {isRtl ? "تواصل مع الدعم" : "Contact Support"}
                  </Link>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <Footer />
    </main>
  );
}

function getReasonLabel(selectedReason: string, isRtl: boolean): string {
  const found = REASONS.find((item) => item.id === selectedReason);
  return found ? (isRtl ? found.ar : found.en) : "";
}
