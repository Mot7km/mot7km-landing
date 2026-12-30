"use client";

import {
  useRef,
  useState,
  useCallback,
  type MouseEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  MessageCircle,
  ArrowUpRight,
  ArrowUp,
  Languages,
  MapPin,
  Copy,
  Check,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { useViewport } from "@/lib/responsive/useViewport";
import LtrNumber from "@/components/ui/LtrNumber";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WORDMARK_LETTERS = BRAND.nameEn.split("");

/* Crisp Official Monochrome Social Brand SVGs (16x16, currentColor) */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a2.01 2.01 0 1 0 0 4.02 2.01 2.01 0 0 0 0-4.02ZM20.44 13.02c0-3.04-1.62-4.46-3.79-4.46-1.75 0-2.53.96-2.97 1.64V8.5H10.3c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.35 1.87-1.35 1.32 0 1.85 1.01 1.85 2.49v5.89h3.38v-6.48Z" />
    </svg>
  );
}

export default function Footer() {
  const { i18n } = useTranslation();
  const language: "ar" | "en" = i18n.language?.startsWith("en") ? "en" : "ar";
  const isRtl = language === "ar";
  const pathname = usePathname();
  const year = new Date().getFullYear();

  const prefersReducedMotion = useReducedMotion();
  const { canHover } = useViewport();
  const allowMotion = !prefersReducedMotion;
  const allowSpotlight = canHover && allowMotion;

  const [copiedHandle, setCopiedHandle] = useState(false);
  const [isMarkHovered, setIsMarkHovered] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const monumentRef = useRef<HTMLDivElement>(null);
  const textStageRef = useRef<HTMLDivElement>(null);

  // Observe the STATIONARY wrapper so transformed y:110% children ALWAYS trigger cleanly
  const isMonumentInView = useInView(monumentRef, {
    once: false,
    amount: 0.15,
  });
  const showMonument = !allowMotion || isMonumentInView;

  // Scroll-driven horizon reveal as the footer enters the viewport
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
  });

  const topBeamScaleX = useTransform(
    smoothProgress,
    [0, 0.85],
    allowMotion ? [0.25, 1] : [1, 1]
  );
  const topBeamOpacity = useTransform(
    smoothProgress,
    [0, 0.7],
    allowMotion ? [0.35, 1] : [1, 1]
  );
  const glowOpacity = useTransform(
    smoothProgress,
    [0, 1],
    allowMotion ? [0.3, 1] : [1, 1]
  );
  const glowScale = useTransform(
    smoothProgress,
    [0, 1],
    allowMotion ? [0.92, 1.02] : [1, 1]
  );

  // Zero-re-render pointer spotlight tracking aligned precisely to the Mot7km text bounds
  const handleWordmarkPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!allowSpotlight || event.pointerType === "touch") return;
      const el = textStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--fy", `${event.clientY - rect.top}px`);
    },
    [allowSpotlight]
  );

  const handleCopyHandle = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRAND.handle);
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  const handleGoToHero = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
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

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const supportMsg = isRtl
    ? "أهلاً متحكم، محتاج مساعدة بخصوص منيو مطعمي"
    : "Hello Mot7km, I need help with my restaurant menu";

  const handleWhatsAppClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(supportMsg, refCode);
      }
    },
    [supportMsg]
  );

  const productLinks = [
    { href: "/", labelAr: "الرئيسية", labelEn: "Home" },
    { href: "/features", labelAr: "المميزات", labelEn: "Features" },
    { href: "/demo", labelAr: "نماذج حيّة", labelEn: "Live Demos" },
    { href: "/pricing", labelAr: "الأسعار", labelEn: "Pricing" },
    { href: "/blog", labelAr: "المدونة", labelEn: "Blog" },
  ];

  const companyLegalLinks = [
    { href: "/contact", labelAr: "تواصل معنا", labelEn: "Contact Us" },
    { href: "/about", labelAr: "عن متحكم", labelEn: "About Mot7km" },
    { href: "/privacy", labelAr: "سياسة الخصوصية", labelEn: "Privacy Policy" },
    { href: "/terms", labelAr: "الشروط والأحكام", labelEn: "Terms of Service" },
    { href: "/usage", labelAr: "سياسة الاستخدام", labelEn: "Acceptable Use" },
    {
      href: "/delete-account",
      labelAr: "حذف الحساب والبيانات",
      labelEn: "Delete Account",
    },
  ];

  const socialLinks = [
    {
      href: BRAND.socials.instagram,
      label: "Instagram",
      subAr: "ريلز ونماذج",
      subEn: "Reels & UI",
      icon: InstagramIcon,
    },
    {
      href: BRAND.socials.facebook,
      label: "Facebook",
      subAr: "التحديثات",
      subEn: "Updates",
      icon: FacebookIcon,
    },
    {
      href: BRAND.socials.tiktok,
      label: "TikTok",
      subAr: "فيديوهات",
      subEn: "Short Clips",
      icon: TikTokIcon,
    },
    {
      href: BRAND.socials.linkedin,
      label: "LinkedIn",
      subAr: "الرسمية",
      subEn: "Company",
      icon: LinkedInIcon,
    },
  ] as const;

  return (
    <footer
      ref={footerRef}
      dir={isRtl ? "rtl" : "ltr"}
      className="relative bg-[#040813]/94 backdrop-blur-xl pt-12 sm:pt-14 pb-8 overflow-hidden"
    >
      {/* Top Base Hairline Divider */}
      <div
        aria-hidden="true"
        className="divider-hairline absolute top-0 inset-x-0"
      />

      {/* Scroll-Lit Luminous Top Specular Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: topBeamScaleX, opacity: topBeamOpacity }}
        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] origin-center z-20"
      >
        <div className="w-full h-full bg-gradient-to-r from-transparent via-[#38BDF8]/85 to-transparent shadow-[0_0_18px_rgba(56,189,248,0.65)]" />
      </motion.div>

      {/* Scroll-Reactive Bottom Horizon Ocean-to-Sky Ambient Glow */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity, scale: glowScale }}
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[92%] max-w-[82rem] h-[25rem] -z-0 will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 82%, rgba(24, 138, 194, 0.22) 0%, rgba(16, 107, 163, 0.09) 46%, transparent 74%)",
          }}
        />
      </motion.div>

      <ResponsiveContainer size="default" className="relative z-10">
        {/* =========================================================
            LAYER 1: Top Brand Lockup + Live Ecosystem Quick Strip
            ========================================================= */}
        <motion.div
          initial={allowMotion ? { opacity: 0, y: 12 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 pb-10 border-b border-white/[0.08]"
        >
          {/* Untouched Official Mot7km Lockup + Hover Rotate + Always Hero */}
          <Link
            href="/"
            onClick={handleGoToHero}
            aria-label={
              isRtl
                ? `${BRAND.nameAr} - العودة للأعلى`
                : `${BRAND.nameEn} - Back to Hero`
            }
            className="inline-flex items-center gap-3 group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-xl py-0.5"
          >
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[var(--brand-sky)]/22 blur-md scale-125 group-hover:bg-[var(--mot7km-glow)]/40 transition-all duration-500"
              />
              <Image
                src="/assets/logo/mot7km_logo%20(2).png"
                alt="Mot7km Logo"
                width={40}
                height={40}
                loading="lazy"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain relative z-10 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-2">
                <span
                  dir="ltr"
                  className="font-latin font-extrabold text-xl sm:text-2xl tracking-tight text-white group-hover:text-[var(--mot7km-glow)] transition-colors [unicode-bidi:isolate]"
                >
                  {BRAND.nameEn}
                </span>
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
                </span>
              </div>
              <span
                dir="ltr"
                className="font-latin text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--text-subtle)] mt-1"
              >
                {BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Compact Machined Glass Quick Actions + Back to Top */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={buildWhatsAppUrl(supportMsg)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              aria-label={
                isRtl
                  ? `تواصل مباشر مع متحكم عبر واتساب ${BRAND.whatsappDisplay}`
                  : `Direct WhatsApp contact with Mot7km ${BRAND.whatsappDisplay}`
              }
              className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-[var(--whatsapp-green)]/12 hover:bg-[var(--whatsapp-green)]/20 border border-[var(--whatsapp-green)]/32 text-xs font-semibold text-[var(--color-whatsapp)] transition-all hover-elevate"
            >
              <MessageCircle size={14} className="shrink-0" aria-hidden="true" />
              <LtrNumber>{BRAND.whatsappDisplay}</LtrNumber>
            </a>

            <a
              href={BRAND.adminDomain}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-white/[0.035] hover:bg-white/[0.08] border border-white/[0.10] hover:border-white/[0.20] text-xs font-medium text-[var(--text-secondary)] hover:text-white transition-all hover-elevate"
            >
              <span>{isRtl ? "لوحة التحكم" : "Owner Dashboard"}</span>
              <ArrowUpRight
                size={13}
                className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </a>

            <a
              href={BRAND.menuDomain}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-white/[0.035] hover:bg-white/[0.08] border border-white/[0.10] hover:border-white/[0.20] text-xs font-medium text-[var(--text-secondary)] hover:text-white transition-all hover-elevate"
            >
              <span>{isRtl ? "المنيو الحيّ" : "Live Menu"}</span>
              <ArrowUpRight
                size={13}
                className="opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label={isRtl ? "العودة لأعلى الصفحة" : "Back to top"}
              className="group inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-white/[0.04] hover:bg-[var(--brand-ocean)]/35 border border-white/[0.12] hover:border-[var(--mot7km-glow)]/55 text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
            >
              <span>{isRtl ? "أعلى الصفحة" : "Top"}</span>
              <ArrowUp
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>

        {/* =========================================================
            LAYER 2: Structured 12-Column Editorial Navigation Grid
            ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 sm:py-12">
          {/* Brand Summary + Spring-Animated Language Switcher + Egypt Origin */}
          <motion.div
            initial={allowMotion ? { opacity: 0, y: 14 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EASE_OUT_EXPO }}
            className="md:col-span-5 lg:col-span-4 space-y-5"
          >
            <p className="text-sm text-[var(--text-secondary)] leading-[1.72] max-w-[38ch]">
              {isRtl
                ? "حوّل منيو مطعمك الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي مع تعديل أسعار جماعي وطلبات واتساب بـ 0% عمولة."
                : "Turn your paper menu into a luxury branded QR menu with AI in minutes, bulk price controls, and 0% commission WhatsApp orders."}
            </p>

            {/* Spring-Gliding Bilingual Switcher Pill */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.09] backdrop-blur-md">
              <span className="ps-2.5 pe-1 text-[var(--text-subtle)]" aria-hidden="true">
                <Languages size={13.5} />
              </span>

              {(["ar", "en"] as const).map((langOption) => {
                const active = language === langOption;
                return (
                  <button
                    key={langOption}
                    type="button"
                    onClick={() => i18n.changeLanguage(langOption)}
                    className={`relative min-h-[34px] px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[var(--text-muted)] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="footer-lang-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full ring-1 ring-inset ring-[var(--mot7km-glow)]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(16,107,163,0.52) 0%, rgba(24,138,194,0.34) 100%)",
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {langOption === "ar" ? "العربية" : "English"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <MapPin
                size={13.5}
                className="text-[var(--sky-soft)] shrink-0"
                aria-hidden="true"
              />
              <span>
                {isRtl ? (
                  <>
                    القاهرة، مصر • تفعيل فوري عبر{" "}
                    <span
                      dir="ltr"
                      className="font-latin font-semibold text-[var(--text-secondary)] inline-block [unicode-bidi:isolate]"
                    >
                      InstaPay
                    </span>
                  </>
                ) : (
                  "Cairo, Egypt • Instant InstaPay activation"
                )}
              </span>
            </div>
          </motion.div>

          {/* Product Pages with Illuminated Dot Slide */}
          <motion.div
            initial={allowMotion ? { opacity: 0, y: 14 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="md:col-span-3 lg:col-span-2"
          >
            <h3 className="font-display font-bold text-sm text-white mb-4">
              {isRtl ? "الصفحات" : "Product"}
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={link.href === "/" ? handleGoToHero : undefined}
                      className={`group inline-flex items-center gap-2 text-sm transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1 ${
                        isActive
                          ? "text-white font-semibold"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full bg-[var(--mot7km-glow)] transition-all duration-200 shrink-0 ${
                          isActive
                            ? "opacity-100 scale-100 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                            : "opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100"
                        }`}
                      />
                      <span
                        className={`transition-[margin] duration-200 ${
                          isActive ? "ms-0" : "-ms-3.5 group-hover:ms-0"
                        }`}
                      >
                        {isRtl ? link.labelAr : link.labelEn}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Company & Legal with Illuminated Dot Slide */}
          <motion.div
            initial={allowMotion ? { opacity: 0, y: 14 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="md:col-span-4 lg:col-span-3"
          >
            <h3 className="font-display font-bold text-sm text-white mb-4">
              {isRtl ? "الدعم والقانوني" : "Company & Legal"}
            </h3>
            <ul className="space-y-2.5">
              {companyLegalLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`group inline-flex items-center gap-2 text-sm transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1 ${
                        isActive
                          ? "text-white font-semibold"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full bg-[var(--mot7km-glow)] transition-all duration-200 shrink-0 ${
                          isActive
                            ? "opacity-100 scale-100 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                            : "opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100"
                        }`}
                      />
                      <span
                        className={`transition-[margin] duration-200 ${
                          isActive ? "ms-0" : "-ms-3.5 group-hover:ms-0"
                        }`}
                      >
                        {isRtl ? link.labelAr : link.labelEn}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Harmonized Editorial Social Column (Matches sibling columns directly on canvas) */}
          <motion.div
            initial={allowMotion ? { opacity: 0, y: 14 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="md:col-span-12 lg:col-span-3"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-bold text-sm text-white">
                {isRtl ? "تابع متحكم" : "Follow Mot7km"}
              </h3>

              <button
                type="button"
                onClick={handleCopyHandle}
                aria-label={isRtl ? "نسخ حساب @mot7km" : "Copy @mot7km handle"}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sky-soft)]/85 hover:text-[var(--sky-soft)] transition-colors cursor-pointer"
              >
                {copiedHandle ? (
                  <>
                    <Check size={12} className="text-[var(--teal-soft)]" aria-hidden="true" />
                    <span className="text-[var(--teal-soft)]">
                      {isRtl ? "تم النسخ" : "Copied"}
                    </span>
                  </>
                ) : (
                  <>
                    <LtrNumber>{BRAND.handle}</LtrNumber>
                    <Copy size={11.5} className="opacity-70" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            <ul className="space-y-1.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-1.5 px-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.04] transition-all duration-200"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-white/[0.035] border border-white/[0.08] group-hover:bg-[var(--brand-ocean)]/25 group-hover:border-[var(--mot7km-glow)]/40 text-[var(--text-muted)] group-hover:text-[var(--sky-soft)] flex items-center justify-center shrink-0 transition-all duration-200">
                          <Icon />
                        </span>
                        <span className="text-sm font-medium text-[var(--text-muted)] group-hover:text-white transition-colors truncate">
                          {social.label}
                        </span>
                        <span className="hidden sm:inline text-xs text-[var(--text-subtle)] truncate">
                          · {isRtl ? social.subAr : social.subEn}
                        </span>
                      </div>

                      <ArrowUpRight
                        size={14}
                        className="opacity-40 group-hover:opacity-100 text-[var(--sky-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* =========================================================
            LAYER 3: Brushed-Titanium Emblem + Mot7km Monument Finale
            (Stationary ref drives all children so y:110% always reveals!)
            ========================================================= */}
        <div
          ref={monumentRef}
          aria-hidden="true"
          className="relative flex flex-col items-center justify-center pt-6 pb-5 sm:pt-9 sm:pb-6"
        >
          <div
            onPointerMove={handleWordmarkPointerMove}
            onPointerEnter={() => setIsMarkHovered(true)}
            onPointerLeave={() => setIsMarkHovered(false)}
            onClick={handleScrollTop}
            title={isRtl ? "العودة لأعلى الصفحة" : "Back to top"}
            className="group/mark relative inline-flex items-center justify-center gap-[clamp(0.75rem,2.4vw,2.5rem)] select-none px-8 sm:px-14 py-2 sm:py-3 cursor-pointer"
            dir="ltr"
            style={{
              perspective: "900px",
              clipPath: "inset(-64px -120px 0px -120px)",
            }}
          >
            {/* Untouched Official Mot7km Emblem Rising Softly Beside Wordmark */}
            <motion.div
              initial={
                allowMotion
                  ? { y: "100%", opacity: 0, scale: 0.86, rotate: -10 }
                  : false
              }
              animate={
                showMonument
                  ? { y: "0%", opacity: 1, scale: 1, rotate: 0 }
                  : { y: "100%", opacity: 0, scale: 0.86, rotate: -10 }
              }
              transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
              className="relative shrink-0 will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,transparent_68%)] opacity-30 group-hover/mark:opacity-95 transition-opacity duration-500"
              />
              <Image
                src="/assets/logo/mot7km_logo%20(2).png"
                alt=""
                width={180}
                height={180}
                loading="lazy"
                className="relative z-10 w-[clamp(2.8rem,9.5vw,9.5rem)] h-[clamp(2.8rem,9.5vw,9.5rem)] object-contain opacity-[0.26] group-hover/mark:opacity-95 group-hover/mark:rotate-12 group-hover/mark:scale-105 transition-all duration-500 ease-out drop-shadow-[0_14px_30px_rgba(2,6,23,0.85)]"
              />
            </motion.div>

            {/* Wordmark Container (Clean Brushed Titanium + Sheen + Exact Cursor Spotlight) */}
            <div ref={textStageRef} className="relative inline-block">
              {/* Beat 1: Per-Letter Engraved Brushed-Titanium Rise */}
              <div className="flex items-baseline justify-center">
                {WORDMARK_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={
                      allowMotion
                        ? { y: "110%", opacity: 0, rotateX: 24 }
                        : false
                    }
                    animate={
                      showMonument
                        ? { y: "0%", opacity: 1, rotateX: 0 }
                        : { y: "110%", opacity: 0, rotateX: 24 }
                    }
                    transition={{
                      duration: 0.82,
                      delay: showMonument ? 0.06 + idx * 0.065 : 0,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="inline-block font-latin font-extrabold tracking-[-0.045em] leading-[0.96] text-[clamp(3.1rem,11.8vw,11.8rem)] bg-clip-text text-transparent drop-shadow-[0_14px_34px_rgba(2,6,23,0.85)] will-change-transform"
                    style={{
                      transformOrigin: "50% 100%",
                      backgroundImage:
                        "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(186,230,253,0.12) 45%, rgba(56,189,248,0.05) 82%, transparent 100%)",
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* Beat 2: Glyph-Locked Metallic Light Sheen Sweep */}
              {allowMotion && (
                <motion.span
                  initial={{ opacity: 0, backgroundPosition: "160% 0%" }}
                  animate={
                    showMonument
                      ? {
                          opacity: [0, 0.72, 0],
                          backgroundPosition: ["160% 0%", "-60% 0%"],
                        }
                      : { opacity: 0, backgroundPosition: "160% 0%" }
                  }
                  transition={{
                    duration: 1.45,
                    delay: showMonument ? 0.65 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute inset-0 flex items-baseline justify-center font-latin font-extrabold tracking-[-0.045em] leading-[0.96] text-[clamp(3.1rem,11.8vw,11.8rem)] bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(110deg, transparent 34%, rgba(255,255,255,0.95) 48%, rgba(125,211,252,0.88) 52%, transparent 66%)",
                    backgroundSize: "240% 100%",
                  }}
                >
                  {BRAND.nameEn}
                </motion.span>
              )}

              {/* Beat 3: Live 60fps Cursor-Illuminated Titanium Spotlight */}
              {allowSpotlight && (
                <span
                  className="pointer-events-none absolute inset-0 flex items-baseline justify-center font-latin font-extrabold tracking-[-0.045em] leading-[0.96] text-[clamp(3.1rem,11.8vw,11.8rem)] bg-gradient-to-b from-white via-[#BAE6FD] to-[#188AC2] bg-clip-text text-transparent opacity-0 group-hover/mark:opacity-100 transition-opacity duration-300"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(280px circle at var(--fx, -400px) var(--fy, -400px), rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.5) 40%, transparent 72%)",
                    maskImage:
                      "radial-gradient(280px circle at var(--fx, -400px) var(--fy, -400px), rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.5) 40%, transparent 72%)",
                  }}
                >
                  {BRAND.nameEn}
                </span>
              )}
            </div>
          </div>

          {/* Expanding Luminous Horizon Baseline Beam */}
          <motion.div
            initial={allowMotion ? { scaleX: 0, opacity: 0 } : false}
            animate={
              showMonument
                ? { scaleX: 1, opacity: 1 }
                : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="h-px w-full max-w-[62rem] mx-auto bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent shadow-[0_0_22px_rgba(56,189,248,0.6)] origin-center"
          />

          {/* Subtle Mirrored Obsidian Glass Floor Reflection (Synced to Hover + Emblem) */}
          <motion.div
            initial={allowMotion ? { opacity: 0 } : false}
            animate={{
              opacity: showMonument ? (isMarkHovered ? 0.21 : 0.1) : 0,
            }}
            transition={{
              duration: isMarkHovered ? 0.35 : 0.65,
              delay: showMonument && !isMarkHovered ? 0.2 : 0,
              ease: EASE_OUT_EXPO,
            }}
            dir="ltr"
            className="relative w-full h-7 sm:h-11 overflow-hidden flex items-start justify-center pointer-events-none select-none"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, transparent 90%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, transparent 90%)",
            }}
          >
            <div className="inline-flex items-start justify-center gap-[clamp(0.75rem,2.4vw,2.5rem)]">
              <Image
                src="/assets/logo/mot7km_logo%20(2).png"
                alt=""
                width={180}
                height={180}
                loading="lazy"
                className="w-[clamp(2.8rem,9.5vw,9.5rem)] h-[clamp(2.8rem,9.5vw,9.5rem)] object-contain scale-y-[-1] -translate-y-[22%] opacity-45 shrink-0"
              />
              <span className="font-latin font-extrabold tracking-[-0.045em] leading-[0.8] text-[clamp(3.1rem,11.8vw,11.8rem)] text-[#BAE6FD] scale-y-[-1] -translate-y-[18%]">
                {BRAND.nameEn}
              </span>
            </div>
          </motion.div>

          {/* Architectural Spaced Sub-Signature */}
          <motion.span
            dir="ltr"
            initial={allowMotion ? { opacity: 0, y: 6 } : false}
            animate={
              showMonument ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
            }
            transition={{
              duration: 0.6,
              delay: showMonument ? 0.55 : 0,
              ease: EASE_OUT_EXPO,
            }}
            className="font-latin text-[10px] sm:text-[11px] font-semibold tracking-[0.38em] uppercase text-[var(--sky-soft)]/50 -mt-1"
          >
            {BRAND.tagline}
          </motion.span>
        </div>

        {/* =========================================================
            LAYER 4: Clean Bottom Copyright & Live Domains Bar
            ========================================================= */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
          <p>
            {isRtl ? (
              <>
                جميع الحقوق محفوظة لـ متحكم (
                <span
                  dir="ltr"
                  className="font-latin inline-block [unicode-bidi:isolate]"
                >
                  {BRAND.nameEn}
                </span>
                ) © <LtrNumber>{year}</LtrNumber>
              </>
            ) : (
              <>
                © <LtrNumber>{year}</LtrNumber> {BRAND.nameEn}. All rights
                reserved.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={BRAND.domain}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--sky-soft)] transition-colors"
            >
              <LtrNumber>mot7km.store</LtrNumber>
            </a>
            <span aria-hidden="true" className="opacity-30">
              •
            </span>
            <a
              href={BRAND.menuDomain}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--sky-soft)] transition-colors"
            >
              <LtrNumber>menu.mot7km.store</LtrNumber>
            </a>
            <span aria-hidden="true" className="opacity-30">
              •
            </span>
            <a
              href={BRAND.adminDomain}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--sky-soft)] transition-colors"
            >
              <LtrNumber>admin.mot7km.store</LtrNumber>
            </a>
          </div>
        </div>
      </ResponsiveContainer>
    </footer>
  );
}
