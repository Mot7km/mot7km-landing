"use client";

import { useRef, useState, useCallback, type MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { HOME_FAQ_ITEMS } from "@/lib/seo";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function FAQ() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();

  const listRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start end", "center 78%"],
  });
  const smoothEnter = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
  });

  const listY = useTransform(
    smoothEnter,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [20, 0]
  );

  const supportMsg = isRtl
    ? "أهلاً متحكم، عندي استفسار بخصوص منيو مطعمي"
    : "Hello Mot7km, I have a question about setting up my restaurant menu";

  const handleSupportClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(supportMsg, refCode);
      }
    },
    [supportMsg]
  );

  return (
    <section
      id="faq"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="default" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* START COLUMN (5 cols — Sticky Editorial Header + Quick Support Card) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[112px]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
                <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                  06
                </LtrNumber>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <HelpCircle
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "الأسئلة الشائعة" : "FAQ"}
                </span>
              </div>

              <h2
                className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.5rem)] heading-metallic mb-3.5 ${
                  isRtl
                    ? "leading-[1.28] tracking-normal"
                    : "leading-[1.14] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    عندك سؤال؟{" "}
                    <span className="heading-metallic-muted">
                      إجابات واضحة ومباشرة.
                    </span>
                  </>
                ) : (
                  <>
                    Have questions?{" "}
                    <span className="heading-metallic-muted">
                      Clear, direct answers.
                    </span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.7] max-w-[42ch] mb-7">
                {isRtl
                  ? "كل التفاصيل اللي تهمك عن الدفع بـ InstaPay، التجربة المجانية، وتجهيز منيو مكانك."
                  : "Everything you need to know about InstaPay setup, free trials, and launching your menu."}
              </p>

              {/* Machined Frosted Support Box */}
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[21px]"
                innerClassName="p-5 space-y-4"
              >
                  <div className="relative z-10">
                    <h3 className="font-display font-bold text-base text-white mb-1">
                      {isRtl
                        ? "لسه عندك استفسار خاص بمطعمك؟"
                        : "Still have a specific question?"}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                      {isRtl
                        ? "فريقنا متاح مباشرة على واتساب للرد خلال دقائق أو عبر صفحة التواصل."
                        : "Reach our team straight on WhatsApp for a quick reply or visit our contact page."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildWhatsAppUrl(supportMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleSupportClick}
                      aria-label={
                        isRtl
                          ? `اسأل فريق متحكم عبر واتساب ${BRAND.whatsappDisplay}`
                          : `Ask Mot7km support on WhatsApp ${BRAND.whatsappDisplay}`
                      }
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[var(--whatsapp-green)]/14 hover:bg-[var(--whatsapp-green)]/22 border border-[var(--whatsapp-green)]/35 text-xs font-bold text-[var(--color-whatsapp)] transition-colors"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      <LtrNumber>{BRAND.whatsappDisplay}</LtrNumber>
                    </a>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl btn-secondary text-xs font-semibold group"
                    >
                      <span>{isRtl ? "تواصل معنا" : "Contact us"}</span>
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="rtl:rotate-180 text-[var(--mot7km-glow)] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      />
                    </Link>
                  </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* END COLUMN (7 cols — Frosted Glass Accordion Stack) */}
          <motion.div
            ref={listRef}
            style={{ y: listY }}
            className="lg:col-span-7 space-y-3 will-change-transform"
          >
            {HOME_FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const numLabel = String(idx + 1).padStart(2, "0");
              return (
                <motion.div
                  key={item.qAr}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.045, 0.28),
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <SpotlightCard
                    variant={isOpen ? "sky" : "default"}
                    radiusClass="rounded-[20px]"
                    innerRadiusClass="rounded-[18.5px]"
                    className="transition-all duration-200"
                  >
                    {isOpen && (
                      <motion.span
                        layoutId="faq-active-bar"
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
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="relative z-10 w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--mot7km-glow)]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <LtrNumber
                          className={
                            isOpen
                              ? "text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--mot7km-glow)]/14 border border-[var(--mot7km-glow)]/35 text-[var(--sky-soft)] shrink-0"
                              : "text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[var(--text-subtle)] shrink-0"
                          }
                        >
                          {numLabel}
                        </LtrNumber>
                        <span
                          className={`font-display font-bold text-sm sm:text-base leading-snug transition-colors ${
                            isOpen
                              ? "text-white"
                              : "text-[var(--text-primary)]/90 hover:text-white"
                          }`}
                        >
                          {isRtl ? item.qAr : item.qEn}
                        </span>
                      </div>

                      <span
                        className={`flex items-center justify-center w-8 h-8 rounded-full border shrink-0 transition-all duration-200 ${
                          isOpen
                            ? "bg-[var(--brand-ocean)]/28 border-[var(--mot7km-glow)]/40 text-[var(--sky-soft)]"
                            : "bg-white/[0.04] border-white/[0.10] text-[var(--text-muted)]"
                        }`}
                      >
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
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
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
