"use client";

import { useState, useEffect, useCallback, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  Languages,
  Check,
  Home,
  Sparkles,
  PlayCircle,
  CreditCard,
  BookOpen,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

const TRIAL_MESSAGE_AR =
  "أهلاً متحكم، عايز أجرب باقة Pro Brand 14 يوم مجاناً لمنيو مطعمي";
const TRIAL_MESSAGE_EN =
  "Hello Mot7km, I want to start the 14-day free Pro Brand trial for my restaurant menu";

const NAV_LINKS = [
  { href: "/", labelAr: "الرئيسية", labelEn: "Home", icon: Home, exact: true },
  { href: "/features", labelAr: "المميزات", labelEn: "Features", icon: Sparkles, exact: false },
  { href: "/demo", labelAr: "نماذج حيّة", labelEn: "Live Demos", icon: PlayCircle, exact: false },
  { href: "/pricing", labelAr: "الأسعار", labelEn: "Pricing", icon: CreditCard, exact: false },
  { href: "/blog", labelAr: "المدونة", labelEn: "Blog", icon: BookOpen, exact: false },
] as const;

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { i18n } = useTranslation();
  const language = i18n.language?.startsWith("en") ? "en" : "ar";
  const isRtl = language === "ar";
  const pathname = usePathname();

  useEffect(() => {
    const closeMenus = () => setIsLangMenuOpen(false);
    window.addEventListener("click", closeMenus);
    return () => window.removeEventListener("click", closeMenus);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLangMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileMenuOpen]);

  const toggleLanguage = (newLang: "ar" | "en") => {
    i18n.changeLanguage(newLang);
    setIsLangMenuOpen(false);
  };

  const isActiveLink = useCallback(
    (href: string, exact: boolean) => {
      if (exact) return pathname === href;
      return pathname === href || pathname.startsWith(`${href}/`);
    },
    [pathname]
  );

  const handleGoToHero = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      setIsMobileMenuOpen(false);
      setIsLangMenuOpen(false);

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

  const handleTrialClick = useCallback(
    (baseMessage: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(baseMessage, refCode);
      }
      setIsMobileMenuOpen(false);
    },
    []
  );

  const trialMessage = isRtl ? TRIAL_MESSAGE_AR : TRIAL_MESSAGE_EN;
  const trialHref = buildWhatsAppUrl(trialMessage);

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-4 sm:px-8 pointer-events-none"
    >
      {/* Subtle scroll-activated top scrim so floating logo & actions stay crystal clear */}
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

      <div className="mx-auto max-w-7xl flex items-center justify-between pointer-events-auto relative">
        {/* 1. UNTOUCHED BRAND LOCKUP: Mot7km Logo + Name + Hover Rotate + Always Go To Hero */}
        <Link
          href="/"
          onClick={handleGoToHero}
          aria-label={isRtl ? `${BRAND.nameAr} - العودة للأعلى` : `${BRAND.nameEn} - Back to Hero`}
          className="flex items-center gap-3 shrink-0 group py-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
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
              priority
              className="h-8 sm:h-9 w-8 sm:w-9 object-contain shrink-0 relative z-10 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span
              dir="ltr"
              className="font-latin font-extrabold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--mot7km-glow)] transition-colors duration-200 [unicode-bidi:isolate]"
            >
              {BRAND.nameEn}
            </span>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
            </span>
          </div>
        </Link>

        {/* 2. CENTER: MACHINED OBSIDIAN GLASS NAV PILL (Dedicated Pages) */}
        <div
          className="hidden lg:block rounded-full p-[1px] shadow-[0_16px_44px_rgba(2,6,23,0.72),0_2px_10px_rgba(2,6,23,0.5)]"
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
            {/* Top-center specular hairline sheen across the glass capsule */}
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
                  onClick={item.exact ? handleGoToHero : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-4 py-1.5 rounded-full text-[13.5px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                    active
                      ? "font-semibold text-white"
                      : "font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {/* Magnetic hover highlight gliding across inactive items */}
                  {hovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="absolute inset-0 rounded-full bg-white/[0.055]"
                    />
                  )}

                  {/* Active illuminated glass pill + Mot7km Sky specular micro-beam */}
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

        {/* 3. END ACTIONS: LANGUAGE DROPDOWN + LINEAR IVORY PRIMARY CTA + MOBILE TOGGLE */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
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
                    onClick={() => toggleLanguage("ar")}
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
                    onClick={() => toggleLanguage("en")}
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

          {/* Primary Linear Luxury CTA */}
          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrialClick(trialMessage)}
            className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full btn-primary font-display font-bold text-[13px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
          >
            <span>{isRtl ? "جرّب 14 يوم مجاناً" : "Try 14 Days Free"}</span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="rtl:rotate-180 shrink-0"
            />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[linear-gradient(180deg,rgba(14,22,42,0.88)_0%,rgba(6,11,24,0.94)_100%)] hover:bg-[var(--bg-surface)] backdrop-blur-2xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
            onClick={() => {
              setIsLangMenuOpen(false);
              setIsMobileMenuOpen((prev) => !prev);
            }}
            aria-label={
              isMobileMenuOpen
                ? isRtl
                  ? "إغلاق القائمة"
                  : "Close menu"
                : isRtl
                ? "فتح القائمة"
                : "Open menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Floating Obsidian Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-[#02050E]/75 backdrop-blur-xs pointer-events-auto z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <motion.nav
              id="mobile-nav-drawer"
              aria-label={isRtl ? "قائمة التنقل للموبايل" : "Mobile navigation"}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden pointer-events-auto absolute top-16 left-4 right-4 bg-[#0A1124]/96 backdrop-blur-xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_60px_rgba(2,6,23,0.85)] rounded-[22px] p-4 flex flex-col gap-3 z-50 overflow-y-auto max-h-[82dvh]"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = isActiveLink(item.href, item.exact);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={(e) => {
                        if (item.exact) {
                          handleGoToHero(e);
                        } else {
                          setIsMobileMenuOpen(false);
                        }
                      }}
                      className={`flex items-center gap-3 min-h-[46px] px-3.5 rounded-xl text-sm transition-colors ${
                        active
                          ? "bg-white/[0.08] text-white font-bold border border-white/[0.14]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.05] font-medium border border-transparent"
                      }`}
                    >
                      <Icon
                        size={17}
                        className={active ? "text-[var(--mot7km-glow)] shrink-0" : "text-[var(--text-muted)] shrink-0"}
                        aria-hidden="true"
                      />
                      <span>{isRtl ? item.labelAr : item.labelEn}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="divider-hairline" />

              <a
                href={trialHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTrialClick(trialMessage)}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full btn-primary font-display font-bold text-sm"
              >
                <span>{isRtl ? "جرّب 14 يوم مجاناً" : "Try 14 Days Free"}</span>
                <ArrowRight size={15} className="rtl:rotate-180 shrink-0" aria-hidden="true" />
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
