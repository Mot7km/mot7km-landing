"use client";

import { useRef, useCallback, type MouseEvent, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  QrCode,
  ShieldCheck,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import InteractiveGrid from "@/components/ui/InteractiveGrid";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import LtrNumber from "@/components/ui/LtrNumber";

const TRIAL_MESSAGE_AR =
  "أهلاً متحكم، عايز أجرب باقة Pro Brand 14 يوم مجاناً لمنيو مطعمي";
const TRIAL_MESSAGE_EN =
  "Hello Mot7km, I want to start the 14-day free Pro Brand trial for my restaurant menu";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  // Smooth hardware-accelerated pointer parallax for the 3-layer product stage (desktop mouse only)
  const sectionRef = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.65 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.65 });

  // Layer 1 (Back — Admin Dashboard): restrained architectural perspective tilt
  const baseTiltY = isRtl ? 4.5 : -4.5;
  const dashRotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [baseTiltY - 3.5, baseTiltY + 3.5]
  );
  const dashRotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -2.5]);
  const dashX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const dashY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  // Layer 2 (Foreground Start — Customer Live QR Menu): closer physical plane
  const menuPhoneX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const menuPhoneY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  // Layer 3 (Foreground End — Owner Flutter App): distinct secondary depth plane
  const appPhoneX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const appPhoneY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === "touch") return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      rawX.set((event.clientX - rect.left) / rect.width - 0.5);
      rawY.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const trialMessage = isRtl ? TRIAL_MESSAGE_AR : TRIAL_MESSAGE_EN;
  const trialHref = buildWhatsAppUrl(trialMessage);

  const handleTrialClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(trialMessage, refCode);
      }
    },
    [trialMessage]
  );

  const trustItems = [
    {
      icon: ShieldCheck,
      textAr: "بدون بطاقة ائتمانية",
      textEn: "No credit card",
    },
    {
      icon: MessageCircle,
      textAr: "0% عمولة طلبات",
      textEn: "0% order fees",
    },
    {
      icon: Sparkles,
      textAr: "تجهيز مجاني بالـ AI",
      textEn: "Free AI setup",
    },
  ] as const;

  return (
    <section
      ref={sectionRef}
      id="hero"
      dir={isRtl ? "rtl" : "ltr"}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative -mt-[72px] pt-[96px] sm:pt-[108px] lg:pt-[112px] pb-12 sm:pb-16 lg:pb-20 min-h-[min(100dvh,780px)] flex flex-col justify-center bg-transparent overflow-x-clip"
    >
      {/* Interactive Architectural Grid seamlessly extending behind Floating Navbar (80px aligned) */}
      <InteractiveGrid cellSize={80} maskBottomFade forceDark />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* =========================================================
              START COLUMN (5 cols): Conversion Copy, CTAs & Real Proof
              ========================================================= */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-start">
            {/* 1. VIP Founding 30 Announcement Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
              className="mb-5"
            >
              <Link
                href="/pricing"
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] hover:bg-white/[0.065] border border-white/[0.10] hover:border-[var(--founding-gold)]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--founding-gold)] shadow-[0_0_8px_rgba(243,217,139,0.75)] shrink-0"
                />
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  {isRtl ? (
                    <>
                      <span
                        dir="ltr"
                        className="font-latin font-bold text-[var(--founding-gold)] inline-block [unicode-bidi:isolate]"
                      >
                        Founding 30
                      </span>
                      <span className="mx-1.5 opacity-35" aria-hidden="true">
                        •
                      </span>
                      خصم{" "}
                      <LtrNumber
                        variant="display"
                        className="font-bold text-white"
                      >
                        30%
                      </LtrNumber>{" "}
                      لأول{" "}
                      <LtrNumber
                        variant="display"
                        className="font-bold text-white"
                      >
                        30
                      </LtrNumber>{" "}
                      مطعم
                    </>
                  ) : (
                    <>
                      <span className="font-bold text-[var(--founding-gold)]">
                        Founding 30
                      </span>
                      <span className="mx-1.5 opacity-35" aria-hidden="true">
                        •
                      </span>
                      Locked{" "}
                      <span className="font-bold text-white">30% off</span> for
                      first <span className="font-bold text-white">30</span>{" "}
                      venues
                    </>
                  )}
                </span>
                <ArrowRight
                  size={12}
                  aria-hidden="true"
                  className="text-[var(--text-muted)] group-hover:text-[var(--founding-gold)] rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0"
                />
              </Link>
            </motion.div>

            {/* 2. Crisp Architectural Headline (Metallic Silver-White + Sky Accent) */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.05, ease: EASE_OUT_EXPO }}
              className={`font-display font-extrabold text-[clamp(1.85rem,3.1vw,2.85rem)] heading-metallic mb-5 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.09] tracking-[-0.028em]"
              }`}
            >
              {isRtl ? (
                <>
                  حوّل منيو مطعمك الورقي
                  <br />
                  لمنيو{" "}
                  <span
                    dir="ltr"
                    className="inline-block [unicode-bidi:isolate]"
                  >
                    QR
                  </span>{" "}
                  ذكي{" "}
                  <span className="text-accent-sky whitespace-nowrap">
                    في 3 دقايق
                  </span>
                </>
              ) : (
                <>
                  Turn your paper menu
                  <br />
                  into a branded QR menu{" "}
                  <span className="text-accent-sky whitespace-nowrap">
                    in 3 minutes
                  </span>
                </>
              )}
            </motion.h1>

            {/* 3. Concise High-Clarity Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-[15.5px] text-[var(--text-secondary)] max-w-[46ch] leading-[1.72] font-normal mb-7"
            >
              {isRtl ? (
                <>
                  استيراد فوري بالذكاء الاصطناعي بألوان اللوجو، تعديل أسعار جماعي
                  بضغطة مع تراجع خلال{" "}
                  <LtrNumber
                    variant="display"
                    className="text-[var(--text-primary)] font-semibold"
                  >
                    24
                  </LtrNumber>{" "}
                  ساعة، وطلبات واتساب مباشرة بـ{" "}
                  <LtrNumber
                    variant="display"
                    className="text-[var(--text-primary)] font-semibold"
                  >
                    0%
                  </LtrNumber>{" "}
                  عمولة — بدون تطبيق للعميل.
                </>
              ) : (
                "Instant AI menu import matched to your logo, one-click bulk price updates with 24h undo, and direct 0% commission WhatsApp orders — no app required."
              )}
            </motion.p>

            {/* 4. Focused Action Pair (100% Above the Fold) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto mb-7"
            >
              <a
                href={trialHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTrialClick}
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-xl btn-primary font-display font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
              >
                <span>
                  {isRtl ? "جرّب 14 يوم مجاناً" : "Start 14-Day Free Trial"}
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="rtl:rotate-180 shrink-0"
                />
              </a>

              <Link
                href="/demo"
                className="w-full sm:w-auto min-h-[48px] px-6 rounded-xl btn-secondary font-display font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
              >
                <QrCode
                  size={15}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span>{isRtl ? "شوف منيو حيّ" : "Explore Live Menu"}</span>
              </Link>
            </motion.div>

            {/* 5. Quiet Real Trust Guarantees */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="w-full pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[var(--text-muted)]"
            >
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.textEn}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Icon
                      size={13.5}
                      className="text-[var(--teal-soft)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{isRtl ? item.textAr : item.textEn}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* =========================================================
              END COLUMN (7 cols): 3-Layer 3D Depth Studio Stage
              ========================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 relative"
          >
            <div
              className="relative w-full max-w-[740px] mx-auto pt-1 pb-12 sm:pb-16"
              style={{ perspective: "1400px" }}
            >
              {/* Layered Volumetric Studio Light Behind Hardware (Pure radial-gradient, zero blur jank) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 58% at 52% 44%, rgba(24, 138, 194, 0.28) 0%, rgba(16, 107, 163, 0.11) 44%, transparent 74%), radial-gradient(ellipse 42% 42% at 22% 72%, rgba(20, 184, 166, 0.14) 0%, transparent 70%)",
                }}
              />

              {/* Subtle Top Rim Glow Highlight Line Behind Dashboard */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[72%] h-px bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent z-10"
              />

              {/* LAYER 1 (Back Anchor): Full Admin Web Dashboard */}
              <motion.div
                style={{
                  x: dashX,
                  y: dashY,
                  rotateX: dashRotateX,
                  rotateY: dashRotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative z-10 w-[92%] sm:w-[88%] mx-auto"
              >
                <Image
                  src="/hero-admin-dashboard.webp"
                  alt={
                    isRtl
                      ? "لوحة تحكم متحكم لإدارة منيو مطعمك والأسعار والتقارير"
                      : "Mot7km cloud admin dashboard for menu and price control"
                  }
                  width={1280}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 92vw, 650px"
                  className="w-full h-auto drop-shadow-[0_32px_70px_rgba(2,6,23,0.92)]"
                />
              </motion.div>

              {/* LAYER 2 (Foreground Start): Customer Live QR Menu Phone */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.24,
                  ease: EASE_OUT_EXPO,
                }}
                style={{ x: menuPhoneX, y: menuPhoneY }}
                className="absolute bottom-0 sm:bottom-1 start-0 sm:start-1 w-[31%] sm:w-[29%] max-w-[205px] z-20"
              >
                <Image
                  src="/templates/tpl-cafe.webp"
                  alt={
                    isRtl
                      ? "منيو QR التفاعلي للعميل على الموبايل مع صور الأصناف وطلب واتساب"
                      : "Customer live mobile QR menu with dish photography and WhatsApp ordering"
                  }
                  width={600}
                  height={1200}
                  priority
                  sizes="(max-width: 640px) 31vw, 205px"
                  className="w-full h-auto drop-shadow-[0_28px_55px_rgba(2,6,23,0.96)]"
                />
              </motion.div>

              {/* LAYER 3 (Foreground End): Owner Mobile App Dashboard */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.62,
                  delay: 0.32,
                  ease: EASE_OUT_EXPO,
                }}
                style={{ x: appPhoneX, y: appPhoneY }}
                className="absolute -bottom-2 sm:-bottom-1 end-0 sm:end-1 w-[28%] sm:w-[26.5%] max-w-[186px] z-20"
              >
                <Image
                  src="/templates/app-dashboard.webp"
                  alt={
                    isRtl
                      ? "تطبيق مالك المطعم لمتابعة المشاهدات وتعديل الأسعار من الموبايل"
                      : "Mot7km owner mobile app for views tracking and instant price updates"
                  }
                  width={600}
                  height={1200}
                  priority
                  sizes="(max-width: 640px) 28vw, 186px"
                  className="w-full h-auto drop-shadow-[0_28px_55px_rgba(2,6,23,0.96)]"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hairline Section Divider */}
      <div className="divider-hairline absolute bottom-0 inset-x-0" />
    </section>
  );
}
