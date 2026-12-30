"use client";

import { useState, useRef, useCallback, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight, Languages } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import { useViewport } from "@/lib/responsive/useViewport";
import { BrandLockup, NAV_LINKS, useNavbarState } from "./shared";

/**
 * Desktop Navbar (>= 1024px through 4K UHD 3840px).
 * Features a machined obsidian glass specular pill with cursor-tracking rim spotlight,
 * scroll-reactive elevation, magnetic hover/active pills, one-click bilingual toggle,
 * untouched Mot7km lockup with rotate-12 hover, and shimmer trial CTA.
 */
export default function NavbarDesktop() {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const navPillRef = useRef<HTMLDivElement>(null);
  const { canHover } = useViewport();
  const prefersReducedMotion = useReducedMotion();
  const allowRimSpot = canHover && !prefersReducedMotion;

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

  const handlePillPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!allowRimSpot || event.pointerType === "touch") return;
      const el = navPillRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--nx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--ny", `${event.clientY - rect.top}px`);
    },
    [allowRimSpot]
  );

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-[padding] duration-300 ${
        isScrolled ? "pt-2.5" : "pt-4"
      }`}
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
        <BrandLockup isRtl={isRtl} onClick={(e) => handleGoToHero(e)} />

        {/* CENTER: MACHINED OBSIDIAN GLASS NAV PILL + CURSOR RIM SPOTLIGHT */}
        <div
          ref={navPillRef}
          onPointerMove={handlePillPointerMove}
          className="group/navpill relative overflow-hidden rounded-full p-[1px] shadow-[0_16px_44px_rgba(2,6,23,0.72),0_2px_10px_rgba(2,6,23,0.5)]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.03) 100%)",
          }}
        >
          {/* Mouse-tracking luminous rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover/navpill:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(240px circle at var(--nx, -300px) var(--ny, -300px), rgba(125,211,252,0.85), rgba(56,189,248,0.28) 45%, transparent 72%)",
            }}
          />

          <nav
            aria-label={isRtl ? "التنقل الرئيسي" : "Main navigation"}
            onMouseLeave={() => setHoveredHref(null)}
            className="relative z-10 flex items-center gap-0.5 p-1.5 rounded-full backdrop-blur-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,22,42,0.88) 0%, rgba(6,11,24,0.94) 100%)",
            }}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent to-transparent transition-colors duration-300 ${
                isScrolled ? "via-[#7DD3FC]/55" : "via-white/25"
              }`}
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
                  className={`relative px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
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

        {/* END ACTIONS: One-Click Language Pill + Shimmer Trial CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => toggleLanguage(language === "ar" ? "en" : "ar")}
            aria-label={isRtl ? "Switch to English" : "التبديل للعربية"}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-full bg-[linear-gradient(180deg,rgba(14,22,42,0.88)_0%,rgba(6,11,24,0.94)_100%)] hover:bg-[var(--bg-surface)] backdrop-blur-2xl border border-white/[0.12] hover:border-[var(--mot7km-glow)]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_24px_rgba(2,6,23,0.5)] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
          >
            <Languages size={15} aria-hidden="true" />
            <span className={language === "ar" ? "font-latin" : ""}>
              {language === "ar" ? "EN" : "عربي"}
            </span>
          </button>

          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrialClick()}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full btn-primary btn-shimmer font-display font-bold text-[0.8125rem] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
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
