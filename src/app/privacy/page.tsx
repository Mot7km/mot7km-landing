"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ShieldCheck, Trash2, MessageCircle } from "lucide-react";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";

export default function PrivacyPolicy() {
  const { t, i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const sections = Array.from({ length: 16 }, (_, i) => ({
    title: t(`privacy.sections.s${i + 1}.title`),
    content: t(`privacy.sections.s${i + 1}.content`),
  })).filter((s) => s.title && !s.title.startsWith("privacy.sections."));

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] flex flex-col bg-transparent text-white"
    >
      <div className="flex-1 pt-14 sm:pt-20 pb-20 sm:pb-24 relative z-10">
        <ResponsiveContainer size="narrow">
          <motion.header
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-obsidian border border-[var(--mot7km-glow)]/30 mb-5">
              <ShieldCheck
                size={13}
                className="text-[var(--mot7km-glow)]"
                aria-hidden="true"
              />
              <span className="text-[11px] sm:text-xs font-semibold text-[var(--sky-soft)] font-latin tracking-[0.1em] uppercase">
                {isRtl ? "الخصوصية وحماية البيانات" : "PRIVACY & DATA PROTECTION"}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2rem,4vw,3.1rem)] leading-[1.18] heading-metallic mb-4">
              {t("privacy.title")}
            </h1>

            <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7] mb-5">
              {t("privacy.desc")}
            </p>

            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.10] text-xs font-medium text-[var(--text-muted)]">
              {t("privacy.lastUpdated")}
            </div>
          </motion.header>

          <SpotlightCard
            variant="default"
            radiusClass="rounded-3xl"
            innerRadiusClass="rounded-[22.5px]"
            innerClassName="p-6 sm:p-10 md:p-12"
          >
            <div className="space-y-8">
              {sections.map((section, index) => (
                <section key={index} className="group">
                  <h2 className="font-display font-bold text-lg sm:text-xl text-white mb-3 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[var(--sky-soft)]/80 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </h2>
                  <div className="ps-4 border-s-2 border-[var(--mot7km-glow)]/25 group-hover:border-[var(--mot7km-glow)]/65 transition-colors duration-300">
                    <p className="text-[var(--text-secondary)] leading-[1.8] text-sm sm:text-base whitespace-pre-wrap">
                      {section.content}
                    </p>
                  </div>
                  {index < sections.length - 1 && (
                    <div className="mt-8 h-px bg-white/[0.07] w-full" />
                  )}
                </section>
              ))}
            </div>
          </SpotlightCard>

          {/* Related Legal Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Link
              href="/delete-account"
              className="btn-secondary rounded-xl px-4 py-2.5 text-xs sm:text-sm"
            >
              <Trash2 size={14} className="text-[var(--rose-soft)]" aria-hidden="true" />
              <span>{isRtl ? "طلب حذف الحساب والبيانات" : "Request Account Deletion"}</span>
            </Link>
            <Link
              href="/contact"
              className="btn-secondary rounded-xl px-4 py-2.5 text-xs sm:text-sm"
            >
              <MessageCircle size={14} className="text-[var(--mot7km-glow)]" aria-hidden="true" />
              <span>{isRtl ? "تواصل مع فريق الدعم" : "Contact Support"}</span>
            </Link>
          </div>
        </ResponsiveContainer>
      </div>

      <Footer />
    </main>
  );
}
