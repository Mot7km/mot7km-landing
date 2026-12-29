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

const WHATSAPP_NUMBER = "201289099780";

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

function buildWhatsAppUrl(baseMessage: string, refCode?: string | null): string {
  const cleanRef = refCode?.trim();
  const message = cleanRef
    ? `${baseMessage} (Ref: ${cleanRef})`
    : baseMessage;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function readReferralFromClient(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const paramRef = new URLSearchParams(window.location.search).get("ref");
    if (paramRef) return paramRef;

    const stored = window.localStorage.getItem("mot7km_attribution");
    if (stored) {
      const parsed = JSON.parse(stored) as { ref?: string };
      if (parsed?.ref) return parsed.ref;
    }

    const cookieMatch = document.cookie.match(/(?:^|;\s*)mot7km_ref=([^;]+)/);
    if (cookieMatch?.[1]) return decodeURIComponent(cookieMatch[1]);
  } catch {
    return null;
  }
  return null;
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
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

  const handleTrialClick = useCallback(
    (baseMessage: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = readReferralFromClient();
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
      className="fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-4 sm:px-8 pointer-events-none transition-all duration-300"
    >
      <div className="container mx-auto flex items-center justify-between pointer-events-auto relative">
        {/* 1. BRAND LOGO & NAME (Outside pill) */}
        <Link
          href="/"
          aria-label={isRtl ? "متحكم - الصفحة الرئيسية" : "Mot7km - Home"}
          className="flex items-center gap-3 shrink-0 group py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-full"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[var(--brand-sky)]/25 blur-md rounded-full group-hover:bg-[var(--brand-sky)]/45 transition-all duration-500 scale-125" />
            <Image
              src="/assets/logo/mot7km_logo%20(2).png"
              alt="Mot7km Logo"
              width={36}
              height={36}
              priority
              className="h-8 sm:h-9 w-8 sm:w-9 object-contain relative z-10 group-hover:rotate-12 transition-transform duration-300"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span
              dir="ltr"
              className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--mot7km-glow)] transition-colors"
            >
              Mot7km
            </span>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
            </span>
          </div>
        </Link>

        {/* 2. CENTER: SPECULAR DARK OBSIDIAN GLASS PILL */}
        <nav
          aria-label={isRtl ? "التنقل الرئيسي" : "Main navigation"}
          className="hidden lg:flex items-center gap-0.5 p-1.5 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.065)_0%,rgba(11,18,38,0.84)_100%)] backdrop-blur-2xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(255,255,255,0.04),0_18px_40px_-14px_rgba(2,6,23,0.85)] relative"
        >
          {NAV_LINKS.map((item) => {
            const active = isActiveLink(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-4 py-1.5 rounded-full text-[13.5px] tracking-normal whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                  active
                    ? "font-semibold text-[var(--text-primary)]"
                    : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.045]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(24,138,194,0.30)_0%,rgba(16,107,163,0.16)_100%)] border border-[var(--brand-sky)]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_16px_-4px_rgba(24,138,194,0.48)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-6 bg-gradient-to-r from-transparent via-[var(--mot7km-glow)] to-transparent opacity-85"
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

        {/* 3. ACTIONS: SPECULAR LANGUAGE SWITCHER + PREMIUM CTA + MOBILE MENU */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Language Switcher (Cohesive Specular Obsidian Glass) */}
          <div className="relative">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsLangMenuOpen((prev) => !prev);
              }}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.07)_0%,rgba(11,18,38,0.82)_100%)] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(17,25,46,0.9)_100%)] border border-white/[0.12] hover:border-[var(--brand-sky)]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_-8px_rgba(2,6,23,0.75)] backdrop-blur-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
              aria-label={isRtl ? "تغيير اللغة" : "Select Language"}
              aria-expanded={isLangMenuOpen}
            >
              <Languages size={16} aria-hidden="true" />
            </motion.button>

            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 rtl:left-0 rtl:right-auto mt-2.5 w-36 bg-[var(--bg-obsidian)]/92 backdrop-blur-2xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_-12px_rgba(2,6,23,0.92)] rounded-2xl p-1.5 z-50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleLanguage("ar")}
                    className={`w-full text-start px-3 py-2 rounded-xl text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                      language === "ar"
                        ? "bg-[var(--brand-sky)]/15 text-[var(--text-primary)] font-semibold"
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
                        ? "bg-[var(--brand-sky)]/15 text-[var(--text-primary)] font-semibold"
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

          {/* Primary Specular Mot7km Ocean-to-Sky CTA */}
          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleTrialClick(trialMessage)}
            className="hidden sm:inline-flex items-center gap-2 relative overflow-hidden group px-5 py-2 rounded-full bg-[linear-gradient(180deg,var(--brand-sky)_0%,var(--brand-ocean)_100%)] hover:brightness-110 border border-white/25 text-[var(--text-on-primary)] font-semibold text-[13px] tracking-normal whitespace-nowrap transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.34),inset_0_-1px_0_rgba(2,6,23,0.22),0_1px_2px_rgba(2,6,23,0.65),0_10px_28px_-8px_rgba(24,138,194,0.58)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_12px_32px_-8px_rgba(56,189,248,0.68)] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
          >
            {/* Subtle specular light sweep on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <span className="relative z-10">
              {isRtl ? "جرّب 14 يوم مجاناً" : "Try 14 Days Free"}
            </span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="relative z-10 shrink-0 transition-transform duration-200 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.07)_0%,rgba(11,18,38,0.82)_100%)] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
            onClick={() => {
              setIsLangMenuOpen(false);
              setIsMobileMenuOpen((prev) => !prev);
            }}
            aria-label={
              isMobileMenuOpen
                ? isRtl ? "إغلاق القائمة" : "Close menu"
                : isRtl ? "فتح القائمة" : "Open menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Floating Obsidian Glass rounded-3xl Card) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[var(--bg-void)]/75 backdrop-blur-md pointer-events-auto z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <motion.nav
              id="mobile-nav-drawer"
              aria-label={isRtl ? "قائمة التنقل للموبايل" : "Mobile navigation"}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="lg:hidden pointer-events-auto absolute top-16 left-4 right-4 bg-[var(--bg-navy)]/95 backdrop-blur-3xl border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_64px_-16px_rgba(2,6,23,0.95)] rounded-3xl p-4 flex flex-col gap-3 z-50 overflow-y-auto max-h-[85vh]"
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
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm transition-colors ${
                        active
                          ? "bg-[var(--brand-sky)]/15 text-[var(--text-primary)] font-semibold border border-[var(--brand-sky)]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.05] font-medium border border-transparent"
                      }`}
                    >
                      <Icon
                        size={17}
                        className={active ? "text-[var(--mot7km-glow)] shrink-0" : "shrink-0"}
                        aria-hidden="true"
                      />
                      <span>{isRtl ? item.labelAr : item.labelEn}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="h-px bg-white/10" />

              <a
                href={trialHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTrialClick(trialMessage)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[linear-gradient(180deg,var(--brand-sky)_0%,var(--brand-ocean)_100%)] border border-white/25 text-[var(--text-on-primary)] font-semibold text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_10px_28px_-8px_rgba(24,138,194,0.55)] cursor-pointer"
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
