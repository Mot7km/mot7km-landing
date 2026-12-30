"use client";

import { useCallback, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, QrCode, ShieldCheck, Sparkles, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import LtrNumber from "@/components/ui/LtrNumber";

export const TRIAL_MESSAGE_AR =
  "أهلاً متحكم، عايز أجرب باقة Pro Brand 14 يوم مجاناً لمنيو مطعمي";
export const TRIAL_MESSAGE_EN =
  "Hello Mot7km, I want to start the 14-day free Pro Brand trial for my restaurant menu";

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const TRUST_ITEMS = [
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

export function useHeroTrial(isRtl: boolean) {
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

  return { trialHref, handleTrialClick };
}

export function HeroAccentPhrase({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="text-accent-sky">{children}</span>
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, backgroundPosition: "165% 0%" }}
          animate={{
            opacity: [0, 0.9, 0],
            backgroundPosition: ["165% 0%", "-65% 0%"],
          }}
          transition={{
            duration: 1.35,
            delay: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute inset-0 bg-clip-text text-transparent select-none"
          style={{
            backgroundImage:
              "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.95) 48%, rgba(186,230,253,0.9) 52%, transparent 70%)",
            backgroundSize: "240% 100%",
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

export function FoundingPill({ isRtl, compact = false }: { isRtl: boolean; compact?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Link
      href="/pricing"
      className={`group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-white/[0.035] hover:bg-white/[0.065] border border-white/[0.10] hover:border-[var(--founding-gold)]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
        compact ? "px-3 py-1" : "px-3.5 py-1.5"
      }`}
    >
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ x: "-120%", opacity: 0 }}
          animate={{ x: "140%", opacity: [0, 0.85, 0] }}
          transition={{ duration: 1.2, delay: 0.85, ease: EASE_OUT_EXPO }}
          className="pointer-events-none absolute inset-y-0 -inset-x-8"
          style={{
            background:
              "linear-gradient(110deg, transparent 35%, rgba(243,217,139,0.22) 50%, transparent 65%)",
          }}
        />
      )}
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-[var(--founding-gold)] shadow-[0_0_8px_rgba(243,217,139,0.75)] shrink-0"
      />
      <span className={`${compact ? "text-[11px]" : "text-xs"} font-medium text-[var(--text-secondary)]`}>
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
            <LtrNumber variant="display" className="font-bold text-white">
              30%
            </LtrNumber>{" "}
            لأول{" "}
            <LtrNumber variant="display" className="font-bold text-white">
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
            Locked <span className="font-bold text-white">30% off</span> for first{" "}
            <span className="font-bold text-white">30</span> venues
          </>
        )}
      </span>
      <ArrowRight
        size={12}
        aria-hidden="true"
        className="text-[var(--text-muted)] group-hover:text-[var(--founding-gold)] rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0"
      />
    </Link>
  );
}

export function HeroCtas({
  isRtl,
  trialHref,
  handleTrialClick,
  stackedOnMobile = false,
}: {
  isRtl: boolean;
  trialHref: string;
  handleTrialClick: (e: MouseEvent<HTMLAnchorElement>) => void;
  stackedOnMobile?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 ${
        stackedOnMobile ? "flex-col mob-lg:flex-row w-full" : "flex-row flex-wrap"
      }`}
    >
      <a
        href={trialHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleTrialClick}
        className={`${
          stackedOnMobile ? "w-full mob-lg:w-auto" : ""
        } min-h-[48px] px-6 sm:px-7 rounded-xl btn-primary btn-shimmer font-display font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]`}
      >
        <span>{isRtl ? "جرّب 14 يوم مجاناً" : "Start 14-Day Free Trial"}</span>
        <ArrowRight
          size={15}
          aria-hidden="true"
          className="rtl:rotate-180 shrink-0"
        />
      </a>

      <Link
        href="/demo"
        className={`${
          stackedOnMobile ? "w-full mob-lg:w-auto" : ""
        } min-h-[48px] px-5 sm:px-6 rounded-xl btn-secondary font-display font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]`}
      >
        <QrCode
          size={15}
          className="text-[var(--mot7km-glow)] shrink-0"
          aria-hidden="true"
        />
        <span>{isRtl ? "شوف منيو حيّ" : "Explore Live Menu"}</span>
      </Link>
    </div>
  );
}

export function TrustStrip({ isRtl, compact = false }: { isRtl: boolean; compact?: boolean }) {
  return (
    <div
      className={`w-full border-t border-white/[0.07] flex flex-wrap items-center justify-center lg:justify-start text-[var(--text-muted)] ${
        compact
          ? "pt-3.5 gap-x-3.5 gap-y-1.5 text-[11.5px]"
          : "pt-5 gap-x-5 gap-y-2 text-xs sm:text-[13px]"
      }`}
    >
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.textEn} className="inline-flex items-center gap-1.5">
            <Icon
              size={compact ? 12.5 : 13.5}
              className="text-[var(--teal-soft)] shrink-0"
              aria-hidden="true"
            />
            <span>{isRtl ? item.textAr : item.textEn}</span>
          </div>
        );
      })}
    </div>
  );
}
