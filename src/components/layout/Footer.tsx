"use client";

import { useCallback, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import LtrNumber from "@/components/ui/LtrNumber";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";

export default function Footer() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const pathname = usePathname();
  const year = new Date().getFullYear();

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
    { href: "/delete-account", labelAr: "حذف الحساب والبيانات", labelEn: "Delete Account" },
  ];

  const socialLinks = [
    { href: BRAND.socials.facebook, label: "Facebook" },
    { href: BRAND.socials.instagram, label: "Instagram" },
    { href: BRAND.socials.tiktok, label: "TikTok" },
    { href: BRAND.socials.linkedin, label: "LinkedIn" },
  ];

  return (
    <footer
      dir={isRtl ? "rtl" : "ltr"}
      className="relative bg-[#040813]/92 backdrop-blur-xl pt-14 pb-9 overflow-hidden"
    >
      {/* Top Specular Hairline Divider */}
      <div
        aria-hidden="true"
        className="divider-hairline absolute top-0 inset-x-0"
      />

      <ResponsiveContainer size="default" className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand Column (Untouched Mot7km Lockup + Hover Rotate + Always Hero) */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              onClick={handleGoToHero}
              aria-label={
                isRtl ? `${BRAND.nameAr} - العودة للأعلى` : `${BRAND.nameEn} - Back to Hero`
              }
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] rounded-xl py-0.5"
            >
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[var(--brand-sky)]/20 blur-md scale-125 group-hover:bg-[var(--mot7km-glow)]/35 transition-all duration-500"
                />
                <Image
                  src="/assets/logo/mot7km_logo%20(2).png"
                  alt="Mot7km Logo"
                  width={36}
                  height={36}
                  loading="lazy"
                  className="w-9 h-9 object-contain relative z-10 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col leading-none">
                <div className="flex items-center gap-1.5">
                  <span
                    dir="ltr"
                    className="font-latin font-extrabold text-xl tracking-tight text-white group-hover:text-[var(--mot7km-glow)] transition-colors [unicode-bidi:isolate]"
                  >
                    {BRAND.nameEn}
                  </span>
                  <span className="relative flex h-2 w-2" aria-hidden="true">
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

            <p className="text-sm text-[var(--text-secondary)] leading-[1.7] max-w-sm">
              {isRtl
                ? "حوّل منيو مطعمك الورقي لمنيو QR فخم بألوان اللوجو بالذكاء الاصطناعي مع تعديل أسعار جماعي وطلبات واتساب بـ 0% عمولة."
                : "Turn your paper menu into a luxury branded QR menu with AI in minutes, bulk price controls, and 0% commission WhatsApp orders."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(supportMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--whatsapp-green)]/12 hover:bg-[var(--whatsapp-green)]/20 border border-[var(--whatsapp-green)]/32 text-xs font-semibold text-[var(--color-whatsapp)] transition-colors"
              >
                <MessageCircle size={14} className="shrink-0" aria-hidden="true" />
                <LtrNumber>{BRAND.whatsappDisplay}</LtrNumber>
              </a>

              <a
                href={BRAND.adminDomain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.035] hover:bg-white/[0.08] border border-white/[0.10] text-xs font-medium text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <span>{isRtl ? "لوحة التحكم" : "Owner Dashboard"}</span>
                <ArrowUpRight size={13} className="opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Product Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              {isRtl ? "الصفحات" : "Product"}
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={link.href === "/" ? handleGoToHero : undefined}
                    className="text-sm text-[var(--text-muted)] hover:text-white transition-colors"
                  >
                    {isRtl ? link.labelAr : link.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="md:col-span-3">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              {isRtl ? "الدعم والقانوني" : "Company & Legal"}
            </h3>
            <ul className="space-y-2.5">
              {companyLegalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-white transition-colors"
                  >
                    {isRtl ? link.labelAr : link.labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels */}
          <div className="md:col-span-2">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              <LtrNumber>{BRAND.handle}</LtrNumber>
            </h3>
            <ul className="space-y-2.5">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-white transition-colors group"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      size={13.5}
                      className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Live Domains */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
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

          <div className="flex items-center gap-3">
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
              href={BRAND.domain}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--sky-soft)] transition-colors"
            >
              <LtrNumber>mot7km.store</LtrNumber>
            </a>
          </div>
        </div>
      </ResponsiveContainer>
    </footer>
  );
}
