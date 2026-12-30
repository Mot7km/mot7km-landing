"use client";

import { useRef, useCallback, type PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import { useViewport } from "@/lib/responsive/useViewport";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  EASE_OUT_EXPO,
  FoundingPill,
  HeroAccentPhrase,
  HeroCtas,
  TrustStrip,
  useHeroTrial,
} from "./shared";

/**
 * Desktop Hero (>= 1024px through 4K UHD 3840px).
 * Split 5/7 architectural layout with 3-layer 3D depth parallax (enabled strictly
 * on fine-pointer hover devices so iPad Pro landscape stays smooth).
 */
export default function HeroDesktop() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const { canHover, reducedMotion } = useViewport();
  const parallaxEnabled = canHover && !reducedMotion;

  const { trialHref, handleTrialClick } = useHeroTrial(isRtl);

  const stageRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.65 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.65 });

  const baseTiltY = isRtl ? 4.5 : -4.5;
  const dashRotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [baseTiltY - 3.5, baseTiltY + 3.5]
  );
  const dashRotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -2.5]);
  const dashX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);
  const dashY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const menuPhoneX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const menuPhoneY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const appPhoneX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const appPhoneY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!parallaxEnabled || event.pointerType === "touch") return;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      rawX.set((event.clientX - rect.left) / rect.width - 0.5);
      rawY.set((event.clientY - rect.top) / rect.height - 0.5);
    },
    [parallaxEnabled, rawX, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="pt-[104px] pb-14 xl:pb-16 min-h-[100dvh] flex flex-col justify-center"
    >
      <ResponsiveContainer size="stage" className="my-auto">
        <div className="grid grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* START COLUMN (5 cols — balanced inside wide 2K/4K container) */}
          <div className="col-span-5 flex flex-col items-start text-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
              className="mb-5"
            >
              <FoundingPill isRtl={isRtl} />
            </motion.div>

            <h1
              className={`font-display font-extrabold text-[clamp(2rem,2.55vw,3.1rem)] heading-metallic mb-5 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.028em]"
              }`}
            >
              {isRtl ? (
                <>
                  <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <motion.span
                      initial={reducedMotion ? false : { y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.04,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="block will-change-transform"
                    >
                      حوّل منيو مطعمك الورقي
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <motion.span
                      initial={reducedMotion ? false : { y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.12,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="block will-change-transform"
                    >
                      لمنيو{" "}
                      <span
                        dir="ltr"
                        className="inline-block [unicode-bidi:isolate]"
                      >
                        QR
                      </span>{" "}
                      ذكي{" "}
                      <HeroAccentPhrase>في 3 دقايق</HeroAccentPhrase>
                    </motion.span>
                  </span>
                </>
              ) : (
                <>
                  <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <motion.span
                      initial={reducedMotion ? false : { y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.04,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="block will-change-transform"
                    >
                      Turn your paper menu
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <motion.span
                      initial={reducedMotion ? false : { y: "105%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.58,
                        delay: 0.12,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="block will-change-transform"
                    >
                      into a branded QR menu{" "}
                      <HeroAccentPhrase>in 3 minutes</HeroAccentPhrase>
                    </motion.span>
                  </span>
                </>
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="text-base text-[var(--text-secondary)] max-w-[44ch] leading-[1.72] font-normal mb-7"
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

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="mb-7"
            >
              <HeroCtas
                isRtl={isRtl}
                trialHref={trialHref}
                handleTrialClick={handleTrialClick}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="w-full"
            >
              <TrustStrip isRtl={isRtl} />
            </motion.div>
          </div>

          {/* END COLUMN (7 cols): Expansive Unobstructed 3-Layer 3D Depth Studio Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="col-span-7 relative"
          >
            <div
              className="relative w-full max-w-[66rem] mx-auto pt-2 pb-12 xl:pb-16"
              style={{ perspective: "1400px" }}
            >
              <motion.div
                aria-hidden="true"
                animate={
                  reducedMotion ? undefined : { opacity: [0.84, 1, 0.84] }
                }
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-8 z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 58% at 52% 44%, rgba(24, 138, 194, 0.28) 0%, rgba(16, 107, 163, 0.11) 44%, transparent 74%), radial-gradient(ellipse 42% 42% at 22% 72%, rgba(20, 184, 166, 0.14) 0%, transparent 70%)",
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[72%] h-px bg-gradient-to-r from-transparent via-[#38BDF8]/45 to-transparent z-10"
              />

              <motion.div
                style={
                  parallaxEnabled
                    ? {
                        x: dashX,
                        y: dashY,
                        rotateX: dashRotateX,
                        rotateY: dashRotateY,
                        transformStyle: "preserve-3d",
                      }
                    : undefined
                }
                className="relative z-10 w-[78%] mx-auto"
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
                  loading="eager"
                  sizes="(max-width: 1439px) 48vw, 960px"
                  className="w-full h-auto drop-shadow-[0_32px_70px_rgba(2,6,23,0.92)]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT_EXPO }}
                style={
                  parallaxEnabled
                    ? { x: menuPhoneX, y: menuPhoneY }
                    : undefined
                }
                className="absolute bottom-0 start-0 w-[23%] max-w-[14.5rem] z-20"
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
                  loading="eager"
                  sizes="(max-width: 1439px) 14vw, 280px"
                  className="w-full h-auto drop-shadow-[0_28px_55px_rgba(2,6,23,0.96)]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.32, ease: EASE_OUT_EXPO }}
                style={
                  parallaxEnabled ? { x: appPhoneX, y: appPhoneY } : undefined
                }
                className="absolute bottom-0 end-0 w-[21.5%] max-w-[13.5rem] z-20"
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
                  loading="eager"
                  sizes="(max-width: 1439px) 13vw, 260px"
                  className="w-full h-auto drop-shadow-[0_28px_55px_rgba(2,6,23,0.96)]"
                />
              </motion.div>

              {/* Grounded Obsidian Floor Pool & Expanding Horizon Floor Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[88%] z-0 flex flex-col items-center"
              >
                <div className="w-[82%] h-10 -mb-5 rounded-full blur-xl bg-[#188AC2]/18" />
                <motion.div
                  initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.32,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent shadow-[0_0_18px_rgba(56,189,248,0.55)] origin-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </ResponsiveContainer>
    </div>
  );
}
