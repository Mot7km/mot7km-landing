"use client";

import { useState, useEffect, useCallback, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  Home,
  Sparkles,
  PlayCircle,
  CreditCard,
  BookOpen,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

export const TRIAL_MESSAGE_AR =
  "أهلاً متحكم، عايز أجرب باقة Pro Brand 14 يوم مجاناً لمنيو مطعمي";
export const TRIAL_MESSAGE_EN =
  "Hello Mot7km, I want to start the 14-day free Pro Brand trial for my restaurant menu";

export const NAV_LINKS = [
  { href: "/", labelAr: "الرئيسية", labelEn: "Home", icon: Home, exact: true },
  {
    href: "/features",
    labelAr: "المميزات",
    labelEn: "Features",
    icon: Sparkles,
    exact: false,
  },
  {
    href: "/demo",
    labelAr: "نماذج حيّة",
    labelEn: "Live Demos",
    icon: PlayCircle,
    exact: false,
  },
  {
    href: "/pricing",
    labelAr: "الأسعار",
    labelEn: "Pricing",
    icon: CreditCard,
    exact: false,
  },
  {
    href: "/blog",
    labelAr: "المدونة",
    labelEn: "Blog",
    icon: BookOpen,
    exact: false,
  },
] as const;

export function useNavbarState() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { i18n } = useTranslation();
  const language: "ar" | "en" = i18n.language?.startsWith("en") ? "en" : "ar";
  const isRtl = language === "ar";
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleLanguage = useCallback(
    (newLang: "ar" | "en") => {
      i18n.changeLanguage(newLang);
    },
    [i18n]
  );

  const isActiveLink = useCallback(
    (href: string, exact: boolean) => {
      if (exact) return pathname === href;
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const handleGoToHero = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, onDone?: () => void) => {
      onDone?.();
      if (pathname === "/") {
        event.preventDefault();
        if (window.location.hash) {
          window.history.replaceState(null, "", "/");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pathname]
  );

  const trialMessage = isRtl ? TRIAL_MESSAGE_AR : TRIAL_MESSAGE_EN;
  const trialHref = buildWhatsAppUrl(trialMessage);

  const handleTrialClick = useCallback(
    (onDone?: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(trialMessage, refCode);
      }
      onDone?.();
    },
    [trialMessage]
  );

  return {
    language,
    isRtl,
    isScrolled,
    trialHref,
    toggleLanguage,
    isActiveLink,
    handleGoToHero,
    handleTrialClick,
  };
}

interface BrandLockupProps {
  isRtl: boolean;
  compact?: boolean;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/** Untouched official Mot7km emblem + wordmark + rotate-12 hover + click-to-hero */
export function BrandLockup({
  isRtl,
  compact = false,
  onClick,
}: BrandLockupProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={
        isRtl
          ? `${BRAND.nameAr} - العودة للأعلى`
          : `${BRAND.nameEn} - Back to Hero`
      }
      className="flex items-center gap-2 mob-lg:gap-2.5 sm:gap-3 shrink-0 group py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
    >
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[var(--brand-sky)]/25 blur-md scale-125 group-hover:bg-[var(--mot7km-glow)]/40 transition-all duration-500"
        />
        <Image
          src="/assets/logo/mot7km_logo%20(2).png"
          alt="Mot7km Logo"
          width={36}
          height={36}
          loading="eager"
          fetchPriority="high"
          className={`${
            compact ? "h-7 w-7" : "h-8 lg:h-9 w-8 lg:w-9"
          } object-contain shrink-0 relative z-10 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-105`}
        />
      </div>
      <div className="flex items-center gap-1.5">
        <span
          dir="ltr"
          className={`font-latin font-extrabold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--mot7km-glow)] transition-colors duration-200 [unicode-bidi:isolate] ${
            compact ? "text-base mob-lg:text-lg" : "text-lg lg:text-xl"
          }`}
        >
          {BRAND.nameEn}
        </span>
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
        </span>
      </div>
    </Link>
  );
}
