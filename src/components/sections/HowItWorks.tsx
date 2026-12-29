"use client";

import { useRef, useState, useCallback, type MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import {
  Camera,
  Palette,
  QrCode,
  Smartphone,
  ArrowRight,
  Check,
} from "lucide-react";
import LtrNumber from "@/components/ui/LtrNumber";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ONBOARD_MESSAGE_AR =
  "أهلاً متحكم، هبعتلكم صورة منيو مطعمي لتجهيزه مجاناً في 3 دقايق";
const ONBOARD_MESSAGE_EN =
  "Hello Mot7km, I want to send photos of my paper menu for free AI setup";

const STEPS = [
  {
    num: "01",
    icon: Camera,
    tagAr: "3 دقايق بالـ AI",
    tagEn: "~3 MIN WITH AI",
    titleAr: "صوّر المنيو الورقي أو ابعتهولنا",
    titleEn: "Snap your paper menu or send it over",
    descAr:
      "ارفع صور المنيو الحالي أو ابعتها على واتساب، والذكاء الاصطناعي يستخرج الأقسام والأصناف والأسعار عربي وإنجليزي بدقة.",
    descEn:
      "Upload photos of your current menu or send them on WhatsApp — AI extracts categories, items, and prices in Arabic & English.",
    statusAr: "استخراج الأصناف والأسعار تلقائياً",
    statusEn: "Auto-extracting dishes & prices",
  },
  {
    num: "02",
    icon: Palette,
    tagAr: "ألوان اللوجو + Undo 24h",
    tagEn: "BRAND STUDIO + UNDO",
    titleAr: "راجع واضبط الهوية والأسعار",
    titleEn: "Match your brand & fine-tune prices",
    descAr:
      "اختر القالب المناسب لنشاطك واضبط ألوان اللوجو بضغطة، وعدّل الأسعار فردياً أو جماعياً مع إمكانية التراجع خلال 24 ساعة.",
    descEn:
      "Pick your industry template, auto-match your logo palette, and adjust prices individually or in bulk with a 24h safety undo.",
    statusAr: "تطبيق ألوان الهوية ومراجعة المنيو",
    statusEn: "Applying brand colors & review",
  },
  {
    num: "03",
    icon: QrCode,
    tagAr: "0% عمولة واتساب",
    tagEn: "0% WHATSAPP FEES",
    titleAr: "اطبع الـ QR واستقبل الطلبات فوراً",
    titleEn: "Print table QR & take 0% fee orders",
    descAr:
      "حمّل ملف QR Standee PDF عالي الدقة للطاولات وابدأ استقبال طلبات العملاء مباشرةً على واتساب مطعمك بدون أي عمولة.",
    descEn:
      "Download print-ready QR Standee PDFs for your tables and start taking structured WhatsApp orders with zero commission.",
    statusAr: "جاهز للطباعة واستقبال الطلبات",
    statusEn: "Live & taking direct orders",
  },
] as const;

export default function HowItWorks() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const stepsListRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll-linked spine fill & phone depth parallax
  const { scrollYProgress: stepsScroll } = useScroll({
    target: stepsListRef,
    offset: ["start 72%", "end 58%"],
  });

  const smoothSpine = useSpring(stepsScroll, {
    stiffness: 170,
    damping: 28,
    mass: 0.3,
  });

  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothSection = useSpring(sectionScroll, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  const phoneY = useTransform(
    smoothSection,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [26, -22]
  );
  const phoneRotateY = useTransform(
    smoothSection,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : isRtl ? [5, 0, -3] : [-5, 0, 3]
  );

  useMotionValueEvent(stepsScroll, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const idx = Math.floor(clamped * STEPS.length);
    setActiveStep((prev) => (prev === idx ? prev : idx));
  });

  const onboardMessage = isRtl ? ONBOARD_MESSAGE_AR : ONBOARD_MESSAGE_EN;
  const onboardHref = buildWhatsAppUrl(onboardMessage);

  const handleOnboardClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(onboardMessage, refCode);
      }
    },
    [onboardMessage]
  );

  const currentStep = STEPS[activeStep] ?? STEPS[0];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      {/* Subtle Directional Ocean/Teal Studio Glow behind Owner App */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 end-[-4%] -translate-y-1/2 w-[540px] h-[520px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 50% 50%, rgba(24, 138, 194, 0.18) 0%, rgba(20, 184, 166, 0.08) 46%, transparent 74%)",
        }}
      />

      <ResponsiveContainer size="default" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* =========================================================
              START COLUMN (7 cols): Scroll-Lit 3-Step Glass Timeline
              ========================================================= */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="mb-9 sm:mb-10"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
                <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                  04
                </LtrNumber>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <Smartphone
                  size={13}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "3 خطوات فقط" : "3 SIMPLE STEPS"}
                </span>
              </div>

              <h2
                className={`font-display font-extrabold text-[clamp(1.65rem,3vw,2.55rem)] heading-metallic mb-3.5 ${
                  isRtl
                    ? "leading-[1.28] tracking-normal"
                    : "leading-[1.14] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    منيو مطعمك جاهز في{" "}
                    <span className="text-accent-sky">3 خطوات بسيطة</span>
                  </>
                ) : (
                  <>
                    Launch your menu in{" "}
                    <span className="text-accent-sky">3 simple steps</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[50ch]">
                {isRtl
                  ? "بدون خبرة تقنية أو انتظار مصممين — أو ابعتلنا صور المنيو وهنجهزهولك بالكامل مجاناً."
                  : "Zero technical setup or designer delays — or simply send your menu photos and we onboard you free."}
              </p>
            </motion.div>

            {/* Scroll-Filled Vertical Luminous Spine + 3 Frosted Glass Steps */}
            <div ref={stepsListRef} className="relative ps-0 sm:ps-9 space-y-4">
              {/* Vertical Rail Track (sm+) */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-7 bottom-7 start-[11px] w-[2px] rounded-full bg-white/[0.08] overflow-hidden"
              >
                <motion.div
                  style={{ scaleY: smoothSpine, transformOrigin: "50% 0%" }}
                  className="w-full h-full rounded-full bg-gradient-to-b from-[var(--brand-ocean)] via-[var(--mot7km-glow)] to-[var(--teal-soft)]"
                />
              </div>

              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeStep;
                const isPassed = index < activeStep;
                return (
                  <div key={step.num} className="relative">
                    {/* Glowing Timeline Node Dot (sm+) */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:flex items-center justify-center absolute top-7 -start-9 w-6 h-6 rounded-full border transition-all duration-300 z-10 ${
                        isActive
                          ? "bg-[var(--brand-ocean)] border-[var(--mot7km-glow)] text-white shadow-[0_0_16px_rgba(56,189,248,0.65)] scale-110"
                          : isPassed
                          ? "bg-[var(--growth-teal)]/25 border-[var(--teal-soft)]/60 text-[var(--teal-soft)]"
                          : "bg-[#070D1D] border-white/[0.15] text-[var(--text-subtle)]"
                      }`}
                    >
                      {isPassed ? (
                        <Check size={12} />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      )}
                    </span>

                    <motion.button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.06,
                        ease: EASE_OUT_EXPO,
                      }}
                      className={`w-full text-start rounded-[22px] block transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                        isActive ? "glass-bezel-sky" : "glass-bezel opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="glass-obsidian rounded-[21px] p-5 sm:p-6 flex items-start gap-4 relative overflow-hidden">
                        {/* Top specular micro-beam on active step */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/85 to-transparent"
                          />
                        )}

                        <span
                          className={`flex items-center justify-center w-11 h-11 rounded-2xl border shrink-0 transition-all duration-300 ${
                            isActive
                              ? "bg-[var(--brand-ocean)]/28 border-[var(--mot7km-glow)]/45 text-[var(--sky-soft)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                              : "bg-white/[0.04] border-white/[0.10] text-[var(--text-muted)]"
                          }`}
                        >
                          <Icon size={19} aria-hidden="true" />
                        </span>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <LtrNumber
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                                isActive
                                  ? "bg-[var(--mot7km-glow)]/14 border-[var(--mot7km-glow)]/35 text-[var(--sky-soft)]"
                                  : "bg-white/[0.04] border-white/[0.09] text-[var(--text-muted)]"
                              }`}
                            >
                              {step.num}
                            </LtrNumber>
                            <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                              {isRtl ? step.tagAr : step.tagEn}
                            </span>
                          </div>

                          <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug mb-1.5">
                            {isRtl ? step.titleAr : step.titleEn}
                          </h3>

                          <p className="text-sm text-[var(--text-secondary)] leading-[1.68]">
                            {isRtl ? step.descAr : step.descEn}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            {/* Direct Done-For-You CTA */}
            <div className="mt-7 sm:ps-9">
              <a
                href={onboardHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOnboardClick}
                className="inline-flex items-center gap-2 text-sm font-display font-bold text-[var(--sky-soft)] hover:text-white transition-colors group"
              >
                <span>
                  {isRtl
                    ? "أو ابعتلنا صورة منيو مطعمك وهنجهزهولك مجاناً"
                    : "Or send your menu photo and we set it up free"}
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* =========================================================
              END COLUMN (5 cols): 3D Scroll-Parallax Owner App Stage
              ========================================================= */}
          <div
            className="lg:col-span-5 flex flex-col items-center"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              style={{
                y: phoneY,
                rotateY: phoneRotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative flex flex-col items-center"
            >
              {/* Soft inner radial light right behind phone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -m-8 z-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(24, 138, 194, 0.28) 0%, rgba(20, 184, 166, 0.10) 48%, transparent 72%)",
                }}
              />

              <Image
                src="/templates/app-dashboard.webp"
                alt={
                  isRtl
                    ? "تطبيق إدارة متحكم على الموبايل لتعديل الأسعار ومتابعة الطلبات"
                    : "Mot7km owner mobile app dashboard"
                }
                width={600}
                height={1200}
                sizes="(max-width: 640px) 232px, 340px"
                loading="lazy"
                className="relative z-10 w-[14.5rem] sm:w-[17.5rem] lg:w-[19rem] xl:w-[21rem] h-auto drop-shadow-[0_32px_70px_rgba(2,6,23,0.94)]"
              />

              {/* Live Synced Machined Glass Step Status Pill */}
              <div className="relative z-20 mt-6 glass-bezel rounded-full">
                <div className="glass-obsidian rounded-full px-4 py-2 flex items-center gap-2.5 text-xs">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--mot7km-glow)] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--mot7km-glow)]" />
                  </span>
                  <LtrNumber className="font-bold text-[var(--sky-soft)]">
                    {currentStep.num}
                  </LtrNumber>
                  <span className="text-[var(--text-secondary)] font-medium">
                    {isRtl ? currentStep.statusAr : currentStep.statusEn}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </ResponsiveContainer>

      {/* Hairline Section Divider */}
      <div className="divider-hairline absolute bottom-0 inset-x-0" />
    </section>
  );
}
