"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Languages,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { BrandLockup, NAV_LINKS, useNavbarState } from "./shared";

/**
 * Mobile Navbar (< 768px — tuned for iPhone 7 375x667 through 767px).
 * Compact floating glass bar (h-14) with persistent CTA, 44x44px drawer button,
 * and safe-area-padded floating drawer containing language switcher + all 5 pages.
 */
export default function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed top-0 inset-x-0 z-50 pt-2.5 px-3 mob-lg:px-4 pointer-events-none"
    >
      {/* Subtle scroll scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 inset-x-0 h-20 -z-10 transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(4, 8, 19, 0.92) 0%, rgba(4, 8, 19, 0.48) 60%, transparent 100%)",
        }}
      />

      <div
        className="pointer-events-auto h-[54px] px-3 mob-lg:px-3.5 rounded-full flex items-center justify-between gap-2 backdrop-blur-2xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(2,6,23,0.68)]"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
        }}
      >
        <BrandLockup
          isRtl={isRtl}
          compact
          onClick={(e) => handleGoToHero(e, () => setIsOpen(false))}
        />

        <div className="flex items-center gap-1.5 mob-lg:gap-2 shrink-0">
          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrialClick(() => setIsOpen(false))}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 mob-lg:px-4 rounded-full btn-primary btn-shimmer font-display font-bold text-xs whitespace-nowrap"
          >
            <span>{isRtl ? "جرّب مجاناً" : "Try Free"}</span>
            <ArrowRight
              size={12.5}
              aria-hidden="true"
              className="rtl:rotate-180 shrink-0 hidden mob-lg:inline-block"
            />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={
              isOpen
                ? isRtl
                  ? "إغلاق القائمة"
                  : "Close menu"
                : isRtl
                ? "فتح القائمة"
                : "Open menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="flex items-center justify-center w-11 h-11 -me-1 rounded-full text-[var(--text-secondary)] hover:text-white active:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Floating Obsidian Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-[#02050E]/75 backdrop-blur-xs pointer-events-auto z-40"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            <motion.nav
              id="mobile-nav-drawer"
              aria-label={isRtl ? "قائمة التنقل للموبايل" : "Mobile navigation"}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto absolute top-[68px] inset-x-3 mob-lg:inset-x-4 bg-[#0A1124]/96 backdrop-blur-xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_60px_rgba(2,6,23,0.85)] rounded-[22px] p-4 pb-safe flex flex-col gap-3 z-50 overflow-y-auto overscroll-contain max-h-[calc(100dvh_-_84px)]"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item, idx) => {
                  const Icon = item.icon;
                  const active = isActiveLink(item.href, item.exact);
                  return (
                    <motion.div
                      key={item.href}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: isRtl ? 8 : -8 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={(e) => {
                          if (item.exact) {
                            handleGoToHero(e, () => setIsOpen(false));
                          } else {
                            setIsOpen(false);
                          }
                        }}
                        className={`relative overflow-hidden flex items-center gap-3 min-h-[46px] px-3.5 rounded-xl text-sm mob-lg:text-base transition-colors ${
                          active
                            ? "bg-white/[0.08] text-white font-bold border border-white/[0.14]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.05] font-medium border border-transparent"
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-2.5 start-0 w-[2.5px] rounded-full bg-gradient-to-b from-[#38BDF8] to-[#14B8A6] shadow-[0_0_10px_rgba(56,189,248,0.65)]"
                          />
                        )}
                        <Icon
                          size={17}
                          className={
                            active
                              ? "text-[var(--mot7km-glow)] shrink-0"
                              : "text-[var(--text-muted)] shrink-0"
                          }
                          aria-hidden="true"
                        />
                        <span>{isRtl ? item.labelAr : item.labelEn}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="divider-hairline" />

              {/* Touch-friendly Language Switcher */}
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                  <Languages size={14} aria-hidden="true" />
                  <span>{isRtl ? "اللغة" : "Language"}</span>
                </span>
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.09]">
                  <button
                    type="button"
                    onClick={() => {
                      toggleLanguage("ar");
                      setIsOpen(false);
                    }}
                    className={`min-h-[34px] px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      language === "ar"
                        ? "bg-[var(--brand-ocean)]/40 text-white border border-[var(--mot7km-glow)]/40"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    العربية
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleLanguage("en");
                      setIsOpen(false);
                    }}
                    className={`min-h-[34px] px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      language === "en"
                        ? "bg-[var(--brand-ocean)]/40 text-white border border-[var(--mot7km-glow)]/40"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              {/* Compact Quick-Access Row */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
                >
                  <MessageCircle size={13.5} aria-hidden="true" />
                  <span>{isRtl ? "تواصل معنا" : "Contact Us"}</span>
                </Link>

                <a
                  href={BRAND.adminDomain}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
                >
                  <span>{isRtl ? "لوحة التحكم" : "Dashboard"}</span>
                  <ArrowUpRight size={13.5} aria-hidden="true" />
                </a>
              </div>

              <a
                href={trialHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTrialClick(() => setIsOpen(false))}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full btn-primary btn-shimmer font-display font-bold text-sm"
              >
                <span>{isRtl ? "جرّب 14 يوم مجاناً" : "Try 14 Days Free"}</span>
                <ArrowRight
                  size={15}
                  className="rtl:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
