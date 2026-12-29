"use client";

import { useRef, useState, useMemo, useCallback, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  MessageCircle,
  ArrowRight,
  QrCode,
  ShieldCheck,
  Copy,
  Check,
  Crown,
  Camera,
  Sparkles,
  Rocket,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { generateQrMatrix } from "@/lib/qr";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";

function LaunchQrSvg({ url, label }: { url: string; label: string }) {
  const matrix = useMemo(() => generateQrMatrix(url), [url]);
  const size = matrix.length;
  const quiet = 2;
  const total = size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={label}
      className="w-24 h-24 rounded-xl bg-white p-1.5 shadow-[0_10px_28px_rgba(2,6,23,0.55)] shrink-0"
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width={1}
              height={1}
              fill="#050914"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function FinalCTA() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center 78%"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });

  const cardY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, 0]
  );
  const cardScale = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.975, 1]
  );

  const message = isRtl
    ? "أهلاً متحكم، هبعتلكم صورة منيو مطعمي لتجهيزه مجاناً وتجربة 14 يوم"
    : "Hello Mot7km, I want to send photos of my menu for free onboarding and the 14-day trial";

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);

  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(message, refCode);
      }
    },
    [message]
  );

  const handleCopyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }, []);

  const steps = [
    {
      num: "01",
      icon: Camera,
      labelAr: "ابعت صور المنيو",
      labelEn: "Send menu photos",
    },
    {
      num: "02",
      icon: Sparkles,
      labelAr: "نجهّزه بالـ AI بألوانك",
      labelEn: "AI logo-matched setup",
    },
    {
      num: "03",
      icon: Rocket,
      labelAr: "استلم الرابط + QR",
      labelEn: "Go live with QR PDF",
    },
  ] as const;

  const guarantees = [
    { ar: "14 يوم تجربة مجانية", en: "14-day free trial" },
    { ar: "بدون بطاقة ائتمانية", en: "No credit card" },
    { ar: "0% عمولة على الطلبات", en: "0% order fees" },
  ] as const;

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="default" className="relative z-10">
        <motion.div
          ref={cardRef}
          style={{ y: cardY, scale: cardScale }}
          className="will-change-transform"
        >
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[30px]"
            innerRadiusClass="rounded-[28.5px]"
            topGlowGradient="radial-gradient(ellipse 72% 55% at 50% -12%, rgba(24, 138, 194, 0.32) 0%, rgba(20, 184, 166, 0.12) 44%, transparent 76%)"
            innerClassName="p-6 sm:p-10 lg:p-12 xl:p-14"
          >
            {/* Architectural Blueprint Backdrop Inside Conversion Stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-blueprint-radial opacity-50"
            />
            {/* Soft Secondary Corner Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 end-[-8%] w-[26rem] h-[22rem]"
              style={{
                background:
                  "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
              {/* =========================================================
                  START COLUMN (7 cols): High-Authority Launch Narrative
                  ========================================================= */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start">
                {/* Architectural Eyebrow Pill 06 */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.045] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] mb-5">
                  <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
                    06
                  </LtrNumber>
                  <span aria-hidden="true" className="w-px h-3 bg-white/[0.16]" />
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-70" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-success)]" />
                  </span>
                  <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                    {isRtl ? "تجهيز فوري بالـ AI" : "INSTANT AI ONBOARDING"}
                  </span>
                </div>

                {/* Bold Metallic Headline */}
                <h2
                  className={`font-display font-extrabold text-[clamp(1.7rem,3vw,2.75rem)] heading-metallic mb-4 max-w-[22ch] ${
                    isRtl
                      ? "leading-[1.26] tracking-normal"
                      : "leading-[1.1] tracking-[-0.025em]"
                  }`}
                >
                  {isRtl ? (
                    <>
                      ابعت صورة منيو مطعمك على واتساب{" "}
                      <span className="text-accent-sky">
                        وهنجهزهولك مجاناً في دقايق
                      </span>
                    </>
                  ) : (
                    <>
                      Send a photo of your menu on WhatsApp —{" "}
                      <span className="text-accent-sky">
                        live & branded in minutes
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-[52ch] mb-6">
                  {isRtl ? (
                    <>
                      جرّب{" "}
                      <span
                        dir="ltr"
                        className="font-latin font-semibold text-white inline-block [unicode-bidi:isolate]"
                      >
                        Pro Brand
                      </span>{" "}
                      لمدة{" "}
                      <LtrNumber
                        variant="display"
                        className="text-white font-semibold"
                      >
                        14
                      </LtrNumber>{" "}
                      يوم بدون بطاقة ائتمانية — كل ما تحتاجه صورة واحدة لمنيو مطعمك لنبدأ فوراً.
                    </>
                  ) : (
                    <>
                      Test <strong className="text-white">Pro Brand</strong> free
                      for{" "}
                      <LtrNumber
                        variant="display"
                        className="text-white font-semibold"
                      >
                        14
                      </LtrNumber>{" "}
                      days with no card required — one photo of your menu is all we need to launch.
                    </>
                  )}
                </p>

                {/* 3-Step Onboarding Micro-Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-2xl mb-7">
                  {steps.map((step) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.num}
                        className="px-3.5 py-2.5 rounded-xl bg-[#040813]/72 border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] flex items-center gap-2.5 text-start"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[var(--brand-ocean)]/25 border border-[var(--mot7km-glow)]/35 flex items-center justify-center text-[var(--sky-soft)] shrink-0">
                          <Icon size={13.5} aria-hidden="true" />
                        </span>
                        <div className="min-w-0 leading-tight">
                          <LtrNumber className="block text-[10px] font-bold text-[var(--text-subtle)]">
                            {step.num}
                          </LtrNumber>
                          <span className="block text-xs font-semibold text-white truncate">
                            {isRtl ? step.labelAr : step.labelEn}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Focused Action Pair */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto mb-5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClick}
                    className="w-full sm:w-auto min-h-[50px] px-7 rounded-xl btn-whatsapp-solid font-display font-bold text-sm sm:text-[0.9375rem] inline-flex items-center justify-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-whatsapp)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
                  >
                    <MessageCircle
                      size={17}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {isRtl
                        ? "ابعت المنيو على واتساب"
                        : "Send Menu on WhatsApp"}
                    </span>
                    <ArrowRight
                      size={15}
                      className="rtl:rotate-180 shrink-0"
                      aria-hidden="true"
                    />
                  </a>

                  <Link
                    href="/demo"
                    className="w-full sm:w-auto min-h-[50px] px-6 rounded-xl btn-secondary font-display font-semibold text-sm sm:text-[0.9375rem] inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                  >
                    <QrCode
                      size={16}
                      className="text-[var(--mot7km-glow)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {isRtl ? "شوف النماذج الحيّة" : "Browse Live Demos"}
                    </span>
                  </Link>
                </div>

                {/* Quiet Factual Guarantee Row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-[var(--text-muted)]">
                  {guarantees.map((item) => (
                    <span
                      key={item.en}
                      className="inline-flex items-center gap-1.5"
                    >
                      <ShieldCheck
                        size={13.5}
                        className="text-[var(--teal-soft)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{isRtl ? item.ar : item.en}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* =========================================================
                  END COLUMN (5 cols): Sculpted "Instant Launch Pass" Console
                  ========================================================= */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="rounded-2xl bg-[#040813]/85 backdrop-blur-xl border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.10),0_24px_60px_rgba(2,6,23,0.72)] p-5 sm:p-6 space-y-5">
                  {/* Console Header with Untouched Mini Emblem */}
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Image
                        src="/assets/logo/mot7km_logo%20(2).png"
                        alt="Mot7km"
                        width={28}
                        height={28}
                        loading="lazy"
                        className="w-7 h-7 object-contain shrink-0"
                      />
                      <div className="leading-tight min-w-0">
                        <div
                          dir="ltr"
                          className="font-latin font-bold text-sm text-white truncate [unicode-bidi:isolate]"
                        >
                          {BRAND.nameEn} Concierge
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {isRtl ? "تجهيز المنيو وتفعيل الحساب" : "Menu setup & activation"}
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--whatsapp-green)]/14 border border-[var(--whatsapp-green)]/32 text-[10.5px] font-bold text-[var(--color-whatsapp)] shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-whatsapp)]" />
                      {isRtl ? "رد فوري" : "Fast Reply"}
                    </span>
                  </div>

                  {/* DESKTOP / TABLET: Scannable WhatsApp Launch QR (short clean URL for fast scanning) */}
                  <div className="hidden md:flex items-center gap-4">
                    <LaunchQrSvg
                      url={`https://wa.me/${BRAND.whatsappNumber}`}
                      label={
                        isRtl
                          ? "كود QR لفتح محادثة واتساب متحكم مباشرة"
                          : "QR code to open Mot7km WhatsApp onboarding chat"
                      }
                    />
                    <div className="flex flex-col items-start gap-2 min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white leading-relaxed">
                        {isRtl
                          ? "امسح الكود بكاميرا موبايلك لفتح واتساب فوراً"
                          : "Scan with your phone camera to launch WhatsApp"}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-2 min-h-[38px] px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.11] text-xs font-semibold text-[var(--sky-soft)] transition-colors cursor-pointer"
                      >
                        {copiedPhone ? (
                          <>
                            <Check
                              size={13.5}
                              className="text-[var(--teal-soft)] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="text-[var(--teal-soft)]">
                              {isRtl ? "تم نسخ الرقم" : "Copied!"}
                            </span>
                          </>
                        ) : (
                          <>
                            <LtrNumber>{BRAND.whatsappDisplay}</LtrNumber>
                            <Copy size={13} className="opacity-80 shrink-0" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* MOBILE: Clean 1-Tap Copyable WhatsApp Number (No Self-Scan QR!) */}
                  <div className="flex md:hidden items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {isRtl ? "رقم واتساب المباشر" : "Direct WhatsApp"}
                      </div>
                      <LtrNumber className="text-sm font-bold text-white">
                        {BRAND.whatsappDisplay}
                      </LtrNumber>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-white/[0.06] border border-white/[0.12] text-xs font-semibold text-[var(--sky-soft)] shrink-0 cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check size={14} className="text-[var(--teal-soft)]" />
                          <span className="text-[var(--teal-soft)]">
                            {isRtl ? "تم النسخ" : "Copied"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy size={13.5} />
                          <span>{isRtl ? "نسخ الرقم" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Founding 30 Champagne Gold Micro-Pass */}
                  <Link
                    href="/pricing"
                    className="group flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-[var(--founding-gold-deep)]/10 hover:bg-[var(--founding-gold-deep)]/18 border border-[var(--founding-gold)]/32 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--founding-gold)]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[var(--founding-gold)]/15 border border-[var(--founding-gold)]/35 flex items-center justify-center text-[var(--founding-gold)] shrink-0">
                        <Crown size={14} aria-hidden="true" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <div className="text-xs font-bold text-[var(--founding-gold)] truncate">
                          {isRtl ? (
                            <>
                              <span
                                dir="ltr"
                                className="font-latin inline-block [unicode-bidi:isolate]"
                              >
                                Founding 30
                              </span>{" "}
                              • 665 ج.م/شهر
                            </>
                          ) : (
                            "Founding 30 • 665 EGP/mo"
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--text-secondary)] truncate">
                          {isRtl
                            ? "خصم 30% ثابت لأول 30 مطعم وكافيه"
                            : "Locked 30% off for first 30 venues"}
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      size={14}
                      className="text-[var(--founding-gold)] rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </ResponsiveContainer>
    </section>
  );
}
