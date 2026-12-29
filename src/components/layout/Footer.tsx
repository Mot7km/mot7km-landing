"use client";

import { useRef, useCallback, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  motion,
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
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { useViewport } from "@/lib/responsive/useViewport";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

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

  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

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
    allowMotion ? [0.35, 1] : [1, 1]
  );
  const glowScale = useTransform(
    smoothProgress,
    [0, 1],
    allowMotion ? [0.94, 1] : [1, 1]
  );
  const wordmarkY = useTransform(
    smoothProgress,
    [0.15, 1],
    allowMotion ? [34, 0] : [0, 0]
  );
  const wordmarkOpacity = useTransform(
    smoothProgress,
    [0.15, 0.95],
    allowMotion ? [0.4, 1] : [1, 1]
  );

  // Zero-re-render pointer spotlight tracking over the monumental Mot7km wordmark
  const handleWordmarkPointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!allowSpotlight || event.pointerType === "touch") return;
      const el = wordmarkRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--fy", `${event.clientY - rect.top}px`);
    },
    [allowSpotlight]
  );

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
    { href: BRAND.socials.instagram, label: "Instagram" },
    { href: BRAND.socials.facebook, label: "Facebook" },
    { href: BRAND.socials.tiktok, label: "TikTok" },
    { href: BRAND.socials.linkedin, label: "LinkedIn" },
  ];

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
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[92%] max-w-[82rem] h-[24rem] -z-0 will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 82%, rgba(24, 138, 194, 0.18) 0%, rgba(16, 107, 163, 0.08) 46%, transparent 74%)",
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
              className="group inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.04] hover:bg-[var(--brand-ocean)]/35 border border-white/[0.12] hover:border-[var(--mot7km-glow)]/55 text-[var(--text-secondary)] hover:text-white transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
            >
              <ArrowUp
                size={15}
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

            {/* Spring-Gliding Bilingual Switcher Pill (Matches Navbar & Pricing) */}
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
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={link.href === "/" ? handleGoToHero : undefined}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-white transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--mot7km-glow)] opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shrink-0"
                    />
                    <span className="-ms-3.5 group-hover:ms-0 transition-[margin] duration-200">
                      {isRtl ? link.labelAr : link.labelEn}
                    </span>
                  </Link>
                </li>
              ))}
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
              {companyLegalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-white transition-all duration-200 hover:translate-x-1 rtl:hover:-translate-x-1"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--mot7km-glow)] opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shrink-0"
                    />
                    <span className="-ms-3.5 group-hover:ms-0 transition-[margin] duration-200">
                      {isRtl ? link.labelAr : link.labelEn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Sculpted 2x2 Social Tile Grid inside Specular SpotlightCard */}
          <motion.div
            initial={allowMotion ? { opacity: 0, y: 14 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="md:col-span-12 lg:col-span-3"
          >
            <SpotlightCard
              variant="default"
              radiusClass="rounded-2xl"
              innerRadiusClass="rounded-[15px]"
              innerClassName="p-4"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="font-display font-bold text-sm text-white">
                    {isRtl ? "تابع متحكم" : "Follow Mot7km"}
                  </h3>
                  <LtrNumber className="text-xs font-semibold text-[var(--sky-soft)]">
                    {BRAND.handle}
                  </LtrNumber>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group min-h-[44px] px-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.09] hover:border-[var(--mot7km-glow)]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-white transition-all hover-elevate"
                    >
                      <span className="truncate">{social.label}</span>
                      <ArrowUpRight
                        size={13.5}
                        className="opacity-50 group-hover:opacity-100 text-[var(--sky-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* =========================================================
            LAYER 3: Cursor-Illuminated Monumental Mot7km Wordmark
            (Zero-re-render brushed obsidian titanium beam spotlight)
            ========================================================= */}
        <motion.div
          aria-hidden="true"
          style={{ y: wordmarkY, opacity: wordmarkOpacity }}
          className="relative flex items-center justify-center pt-4 pb-6 sm:pt-6 sm:pb-8 overflow-hidden will-change-transform"
        >
          <div
            ref={wordmarkRef}
            onPointerMove={handleWordmarkPointerMove}
            className="group/mark relative inline-block select-none"
          >
            {/* Base Engraved Translucent Layer */}
            <span
              dir="ltr"
              className="block font-latin font-extrabold tracking-[-0.04em] leading-[0.86] text-[clamp(3.6rem,13.5vw,13.5rem)] bg-gradient-to-b from-white/[0.12] via-[#7DD3FC]/[0.06] to-transparent bg-clip-text text-transparent"
            >
              {BRAND.nameEn}
            </span>

            {/* Cursor-Illuminated Titanium Overlay Layer (Desktop fine pointer only) */}
            {allowSpotlight && (
              <span
                dir="ltr"
                className="pointer-events-none absolute inset-0 block font-latin font-extrabold tracking-[-0.04em] leading-[0.86] text-[clamp(3.6rem,13.5vw,13.5rem)] bg-gradient-to-b from-white via-[#7DD3FC] to-[#106BA3] bg-clip-text text-transparent opacity-0 group-hover/mark:opacity-100 transition-opacity duration-300"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(280px circle at var(--fx, -400px) var(--fy, -400px), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 40%, transparent 72%)",
                  maskImage:
                    "radial-gradient(280px circle at var(--fx, -400px) var(--fy, -400px), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 40%, transparent 72%)",
                }}
              >
                {BRAND.nameEn}
              </span>
            )}
          </div>
        </motion.div>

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
