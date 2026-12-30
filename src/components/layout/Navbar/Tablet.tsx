"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Languages } from "lucide-react";
import { BrandLockup, NAV_LINKS, useNavbarState } from "./shared";

/**
 * Tablet Navbar (768px – 1023px).
 * Streamlined touch-safe floating pill with spring active indicator,
 * scroll-reactive elevation, direct language toggle, and shimmer CTA.
 */
export default function NavbarTablet() {
  const {
    language,
    isRtl,
    isScrolled,
    trialHref,
    toggleLanguage,
    isActiveLink,
    handleGoToHero,
    handleTrialClick,
  } = useNavbarState();

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className={`fixed top-0 inset-x-0 z-50 px-5 pointer-events-none transition-[padding] duration-300 ${
        isScrolled ? "pt-2" : "pt-3"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 inset-x-0 h-22 -z-10 transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(4, 8, 19, 0.90) 0%, rgba(4, 8, 19, 0.48) 58%, transparent 100%)",
        }}
      />

      <div
        className="mx-auto max-w-[960px] pointer-events-auto h-[58px] px-4 rounded-full flex items-center justify-between gap-3 backdrop-blur-2xl border border-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_14px_38px_rgba(2,6,23,0.72)]"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
        }}
      >
        <BrandLockup
          isRtl={isRtl}
          compact
          onClick={(e) => handleGoToHero(e)}
        />

        <nav
          aria-label={isRtl ? "التنقل الرئيسي" : "Main navigation"}
          className="flex items-center gap-0.5"
        >
          {NAV_LINKS.map((item) => {
            const active = isActiveLink(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={item.exact ? (e) => handleGoToHero(e) : undefined}
                aria-current={active ? "page" : undefined}
                className={`relative min-h-[40px] px-2.5 tab-md:px-3 inline-flex items-center rounded-full text-xs whitespace-nowrap transition-colors ${
                  active
                    ? "text-white font-semibold"
                    : "text-[var(--text-muted)] active:bg-white/[0.06] font-medium"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-tablet-active"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-inset ring-white/[0.15] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(75% 95% at 50% 0%, rgba(56,189,248,0.24) 0%, transparent 75%)",
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/90 to-transparent"
                    />
                  </motion.span>
                )}
                <span className="relative z-10">
                  {isRtl ? item.labelAr : item.labelEn}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => toggleLanguage(language === "ar" ? "en" : "ar")}
            aria-label={isRtl ? "Switch to English" : "التبديل للعربية"}
            className="inline-flex items-center justify-center gap-1 min-h-[40px] px-2.5 rounded-full bg-white/[0.04] border border-white/[0.11] text-xs font-semibold text-[var(--text-secondary)] active:bg-white/[0.10] transition-colors cursor-pointer"
          >
            <Languages size={14} aria-hidden="true" />
            <span className="font-latin">{language === "ar" ? "EN" : "ع"}</span>
          </button>

          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrialClick()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full btn-primary btn-shimmer font-display font-bold text-xs whitespace-nowrap"
          >
            <span>{isRtl ? "جرّب مجاناً" : "Try Free"}</span>
            <ArrowRight
              size={13}
              aria-hidden="true"
              className="rtl:rotate-180 shrink-0"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
