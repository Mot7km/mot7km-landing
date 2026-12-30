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
 * Tablet Hero (768px – 1023px).
 * Centered editorial composition with balanced 2-layer hardware showcase
 * and zero mouse-parallax overhead on touch tablets.
 */
export default function HeroTablet() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();
  const { trialHref, handleTrialClick } = useHeroTrial(isRtl);

  return (
    <div className="pt-[100px] pb-14 flex flex-col justify-center">
      <ResponsiveContainer size="default">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
            className="mb-4"
          >
            <FoundingPill isRtl={isRtl} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05, ease: EASE_OUT_EXPO }}
            className={`font-display font-extrabold text-[clamp(2.25rem,4.5vw,2.85rem)] heading-metallic mb-4 max-w-[18ch] ${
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
                <HeroAccentPhrase>in 3 minutes</HeroAccentPhrase>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="text-[15.5px] text-[var(--text-secondary)] max-w-[54ch] leading-[1.7] mb-6"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="mb-6"
          >
            <HeroCtas
              isRtl={isRtl}
              trialHref={trialHref}
              handleTrialClick={handleTrialClick}
            />
          </motion.div>

          <div className="max-w-[520px] mb-10">
            <TrustStrip isRtl={isRtl} />
          </div>

          {/* Crisp 2-layer Tablet Stage (No Pointer Parallax Thrashing) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="relative w-full max-w-[680px] mx-auto pb-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 z-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 50% 44%, rgba(24, 138, 194, 0.28) 0%, rgba(16, 107, 163, 0.10) 45%, transparent 74%)",
              }}
            />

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
              sizes="(max-width: 1023px) 86vw, 680px"
              className="relative z-10 w-[90%] mx-auto h-auto drop-shadow-[0_28px_60px_rgba(2,6,23,0.92)]"
            />

            <div className="absolute bottom-0 start-1 w-[26%] max-w-[175px] z-20">
              <Image
                src="/templates/tpl-cafe.webp"
                alt={
                  isRtl
                    ? "منيو QR التفاعلي للعميل على الموبايل"
                    : "Customer live mobile QR menu"
                }
                width={600}
                height={1200}
                priority
                sizes="(max-width: 1023px) 24vw, 175px"
                className="w-full h-auto drop-shadow-[0_24px_48px_rgba(2,6,23,0.96)]"
              />
            </div>

            <div className="absolute bottom-0 end-1 w-[24%] max-w-[162px] z-20">
              <Image
                src="/templates/app-dashboard.webp"
                alt={
                  isRtl
                    ? "تطبيق مالك المطعم لمتابعة المنيو"
                    : "Mot7km owner mobile app"
                }
                width={600}
                height={1200}
                priority
                sizes="(max-width: 1023px) 22vw, 162px"
                className="w-full h-auto drop-shadow-[0_24px_48px_rgba(2,6,23,0.96)]"
              />
            </div>

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute bottom-2 inset-x-4 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent shadow-[0_0_16px_rgba(56,189,248,0.5)] origin-center z-0"
            />
          </motion.div>
        </div>
      </ResponsiveContainer>
    </div>
  );
}
