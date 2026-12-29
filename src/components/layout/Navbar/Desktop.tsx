"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Languages, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import { BrandLockup, NAV_LINKS, useNavbarState } from "./shared";

/**
 * Desktop Navbar (>= 1024px through 4K UHD 3840px).
 * Preserves the machined obsidian glass specular pill, magnetic hover pill (layoutId),
 * active Sky micro-beam, untouched Mot7km lockup with rotate-12 hover, and language dropdown.
 */
export default function NavbarDesktop() {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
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
    const closeMenus = () => setIsLangMenuOpen(false);
    window.addEventListener("click", closeMenus);
    return () => window.removeEventListener("click", closeMenus);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsLangMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed top-0 inset-x-0 z-50 pt-4 pointer-events-none"
    >
      {/* Subtle scroll-activated top scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 inset-x-0 h-24 -z-10 transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(4, 8, 19, 0.90) 0%, rgba(4, 8, 19, 0.48) 58%, transparent 100%)",
        }}
      />

      <ResponsiveContainer
        size="stage"
        className="flex items-center justify-between pointer-events-auto relative"
      >
        <BrandLockup
          isRtl={isRtl}
          onClick={(e) => handleGoToHero(e, () => setIsLangMenuOpen(false))}
        />

        {/* CENTER: MACHINED OBSIDIAN GLASS NAV PILL (Dedicated Pages) */}
        <div
          className="rounded-full p-[1px] shadow-[0_16px_44px_rgba(2,6,23,0.72),0_2px_10px_rgba(2,6,23,0.5)]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.03) 100%)",
          }}
        >
          <nav
            aria-label={isRtl ? "التنقل الرئيسي" : "Main navigation"}
            onMouseLeave={() => setHoveredHref(null)}
            className="relative flex items-center gap-0.5 p-1.5 rounded-full backdrop-blur-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item.href, item.exact);
              const hovered = hoveredHref === item.href && !active;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onClick={item.exact ? (e) => handleGoToHero(e) : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-4 py-1.5 rounded-full text-[13.5px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                    active
                      ? "font-semibold text-white"
                      : "font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {hovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="absolute inset-0 rounded-full bg-white/[0.055]"
                    />
                  )}

                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-inset ring-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(0,0,0,0.4),0_4px_14px_rgba(2,6,23,0.48)]"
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
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-px bg-gradient-to-r from-transparent via-[#7DD3FC]/90 to-transparent"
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
        </div>

        {/* END ACTIONS */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLangMenuOpen((prev) => !prev);
              }}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[linear-gradient(180deg,rgba(14,22,42,0.88)_0%,rgba(6,11,24,0.94)_100%)] hover:bg-[var(--bg-surface)] backdrop-blur-2xl border border-white/[0.12] hover:border-white/[0.22] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_24px_rgba(2,6,23,0.5)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
              aria-label={isRtl ? "تغيير اللغة" : "Select Language"}
              aria-expanded={isLangMenuOpen}
            >
              <Languages size={16} aria-hidden="true" />
            </button>

            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 rtl:left-0 rtl:right-auto mt-2.5 w-36 bg-[#0A1124]/95 backdrop-blur-xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_40px_rgba(2,6,23,0.72)] rounded-2xl p-1.5 z-50"
                >
                  <button
                    type="button"
                    onClick={() => {
                      toggleLanguage("ar");
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full text-start px-3 py-2 rounded-xl text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                      language === "ar"
                        ? "bg-[var(--brand-ocean)]/28 text-[var(--text-primary)] font-bold"
                        : "text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-[var(--text-primary)] font-medium"
                    }`}
                  >
                    <span>العربية</span>
                    {language === "ar" && (
                      <Check size={14} className="text-[var(--mot7km-glow)]" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleLanguage("en");
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full text-start px-3 py-2 rounded-xl text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                      language === "en"
                        ? "bg-[var(--brand-ocean)]/28 text-[var(--text-primary)] font-bold"
                        : "text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-[var(--text-primary)] font-medium"
                    }`}
                  >
                    <span>English</span>
                    {language === "en" && (
                      <Check size={14} className="text-[var(--mot7km-glow)]" />
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrialClick()}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full btn-primary font-display font-bold text-[13px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
          >
            <span>{isRtl ? "جرّب 14 يوم مجاناً" : "Try 14 Days Free"}</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="rtl:rotate-180 shrink-0"
            />
          </a>
        </div>
      </ResponsiveContainer>
    </header>
  );
}
