"use client";

import { useState, useCallback, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Trash2, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { buildWhatsAppUrl } from "@/lib/constants";

export default function DeleteAccountPage() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [accountRef, setAccountRef] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const msg = isRtl
        ? `طلب حذف حساب وبيانات متحكم — الحساب/الرقم المسجل: ${accountRef.trim()}${
            reason.trim() ? ` — ملاحظة: ${reason.trim()}` : ""
          }`
        : `Mot7km Account & Data Deletion Request — Registered Account/Phone: ${accountRef.trim()}${
            reason.trim() ? ` — Note: ${reason.trim()}` : ""
          }`;
      setSubmitted(true);
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    },
    [accountRef, reason, isRtl]
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <section className="flex-1 pt-14 sm:pt-20 pb-20 sm:pb-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--rose-pain)]/12 border border-[var(--rose-pain)]/30 mb-4">
              <ShieldAlert
                size={13.5}
                className="text-[var(--rose-soft)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--rose-soft)]">
                {isRtl ? "الخصوصية وحذف البيانات" : "DATA & ACCOUNT DELETION"}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl heading-metallic mb-3">
              {isRtl ? "طلب حذف الحساب والبيانات" : "Request Account & Data Deletion"}
            </h1>

            <p className="text-sm text-[var(--text-secondary)] leading-[1.7]">
              {isRtl
                ? "يمكنك طلب الحذف النهائي لحسابك في متحكم وكل بيانات المنيو والفروع المرتبطة به. يتم تنفيذ الطلب خلال 7 أيام عمل بعد التحقق من ملكية الحساب."
                : "You can permanently delete your Mot7km owner account and all associated menus, branches, and media. Requests are processed within 7 business days after ownership verification."}
            </p>
          </div>

          <SpotlightCard
            variant="default"
            radiusClass="rounded-[24px]"
            innerRadiusClass="rounded-[23px]"
            innerClassName="p-6 sm:p-8"
          >
            <div className="relative z-10 space-y-6">
              {submitted && (
                <div className="p-4 rounded-xl bg-[var(--growth-teal)]/12 border border-[var(--growth-teal)]/35 flex items-start gap-3 text-xs sm:text-sm text-[var(--teal-soft)]">
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  <span>
                    {isRtl
                      ? "تم تجهيز طلب الحذف وفتح محادثة التحقق مع فريق الدعم."
                      : "Your deletion request has been prepared for verification with our support team."}
                  </span>
                </div>
              )}

              <div className="rounded-xl bg-[#040813]/75 border border-white/[0.08] p-4 space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                <div className="font-bold text-white">
                  {isRtl ? "ما الذي يتم حذفه نهائياً؟" : "What will be permanently deleted?"}
                </div>
                <ul className="list-disc list-inside space-y-1 text-[var(--text-muted)]">
                  <li>
                    {isRtl
                      ? "حساب المالك وبيانات تسجيل الدخول والصلاحيات."
                      : "Owner account credentials, profile, and roles."}
                  </li>
                  <li>
                    {isRtl
                      ? "جميع المنيوهات والأصناف والأسعار والصور والروابط العامة."
                      : "All digital menus, items, pricing, images, and public QR links."}
                  </li>
                  <li>
                    {isRtl
                      ? "إعدادات الفروع وأكواد الـ QR والعروض المجدولة."
                      : "Branch settings, QR standees, and scheduled promotions."}
                  </li>
                </ul>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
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
                    className="w-full h-11 px-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="del-reason"
                    className="block text-xs font-bold text-[var(--text-secondary)] mb-2"
                  >
                    {isRtl ? "سبب الحذف (اختياري)" : "Reason (Optional)"}
                  </label>
                  <textarea
                    id="del-reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full p-4 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[46px] px-5 rounded-xl bg-[var(--rose-pain)]/16 hover:bg-[var(--rose-pain)]/25 border border-[var(--rose-pain)]/40 text-sm font-display font-bold text-[var(--rose-soft)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Trash2 size={15} aria-hidden="true" />
                  <span>
                    {isRtl ? "إرسال طلب حذف الحساب" : "Submit Deletion Request"}
                  </span>
                  <ArrowRight size={14} className="rtl:rotate-180" aria-hidden="true" />
                </button>
              </form>
            </div>
          </SpotlightCard>
        </div>
      </section>

      <Footer />
    </main>
  );
}
