"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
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
 * Mobile Hero (< 768px — explicitly tuned for iPhone 7 375x667 above-the-fold).
 * Uses the dedicated vertical /hero-mobile-pair.webp visual with crisp hierarchy
 * and zero mouse-parallax overhead.
 */
export default function HeroMobile() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();
  const { trialHref, handleTrialClick } = useHeroTrial(isRtl);

  return (
    <div className="pt-[76px] mob-lg:pt-[84px] pb-10 min-h-[min(100dvh,760px)] flex flex-col justify-center">
      <ResponsiveContainer size="default">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="mb-3.5"
          >
            <FoundingPill isRtl={isRtl} compact />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.04, ease: EASE_OUT_EXPO }}
            className={`font-display font-extrabold text-[clamp(1.65rem,6.8vw,2.3rem)] heading-metallic mb-3 ${
              isRtl
                ? "leading-[1.24] tracking-normal"
                : "leading-[1.1] tracking-[-0.025em]"
            }`}
          >
            {isRtl ? (
              <>
                حوّل منيو مطعمك الورقي
                <br />
                لمنيو{" "}
                <span dir="ltr" className="inline-block [unicode-bidi:isolate]">
                  QR
                </span>{" "}
                ذكي{" "}
                <HeroAccentPhrase>في 3 دقايق</HeroAccentPhrase>
              </>
            ) : (
              <>
                Turn your paper menu
                <br />
                into a branded QR menu{" "}
                <HeroAccentPhrase>in 3 min</HeroAccentPhrase>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="text-[13.5px] mob-lg:text-sm text-[var(--text-secondary)] max-w-[38ch] leading-[1.65] mb-5"
          >
            {isRtl ? (
              <>
                بألوان اللوجو بالذكاء الاصطناعي، تعديل أسعار بضغطة مع{" "}
                <LtrNumber variant="display" className="text-white font-semibold">
                  Undo 24h
                </LtrNumber>
                ، وطلبات واتساب بـ{" "}
                <LtrNumber variant="display" className="text-white font-semibold">
                  0%
                </LtrNumber>{" "}
                عمولة.
              </>
            ) : (
              "AI logo-matched menu, bulk pricing with 24h Undo, and 0% commission WhatsApp orders — zero app needed."
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="w-full max-w-[420px] mb-4"
          >
            <HeroCtas
              isRtl={isRtl}
              trialHref={trialHref}
              handleTrialClick={handleTrialClick}
              stackedOnMobile
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="w-full max-w-[380px] mb-5"
          >
            <TrustStrip isRtl={isRtl} compact />
          </motion.div>

          {/* Compact Phone-Pair Showcase tuned for 375x667 above-the-fold presence */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="relative w-full max-w-[340px] mob-lg:max-w-[390px] sm:max-w-[460px] mx-auto"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 z-0"
              style={{
                background:
                  "radial-gradient(ellipse 72% 60% at 50% 48%, rgba(24, 138, 194, 0.28) 0%, rgba(16, 107, 163, 0.10) 48%, transparent 76%)",
              }}
            />
            <Image
              src="/hero-mobile-pair.webp"
              alt={
                isRtl
                  ? "منيو QR للعميل وتطبيق مالك المطعم من متحكم"
                  : "Mot7km customer QR menu and owner mobile app preview"
              }
              width={900}
              height={700}
              priority
              sizes="(max-width: 479px) 90vw, 460px"
              className="relative z-10 w-full h-auto drop-shadow-[0_24px_50px_rgba(2,6,23,0.9)]"
            />
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute -bottom-1 inset-x-4 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent shadow-[0_0_14px_rgba(56,189,248,0.48)] origin-center z-0"
            />
          </motion.div>
        </div>
      </ResponsiveContainer>
    </div>
  );
}
