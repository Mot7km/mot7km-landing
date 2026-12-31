"use client";

import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { LayoutDashboard, QrCode, Sparkles } from "lucide-react";
import Footer from "@/components/layout/Footer";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import LiveMenuStudio from "@/components/demo/LiveMenuStudio";
import type {
  ExternalStudioPreset,
  StudioTemplateId,
  StudioVenueType,
} from "@/components/demo/LiveMenuStudio/shared";
import OwnerCommandShowcase from "@/components/demo/OwnerCommandShowcase";
import LiveStorefrontSamples from "@/components/demo/LiveStorefrontSamples";
import DemoFinalCta from "@/components/demo/DemoFinalCta";

export default function DemoPageClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const [externalPreset, setExternalPreset] =
    useState<ExternalStudioPreset | null>(null);

  const handleLoadInStudio = useCallback(
    (venueType: StudioVenueType, templateId: StudioTemplateId) => {
      setExternalPreset({ venueType, templateId, nonce: Date.now() });
      document
        .getElementById("live-studio")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    []
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      {/* =========================================================
          CHAPTER 01: COMPACT ABOVE-THE-FOLD HERO + LIVE 10-TEMPLATE STUDIO
          (Single unified header — puts the real interactive phone above the fold!)
          ========================================================= */}
      <section
        id="live-studio"
        className="relative pt-6 sm:pt-9 lg:pt-10 pb-16 sm:pb-24 overflow-x-clip scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1080px] h-[380px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 62% 52% at 50% 18%, rgba(24, 138, 194, 0.20) 0%, rgba(20, 184, 166, 0.08) 52%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="wide">
          {/* Compact Editorial Intro Bar (Eliminates Double Headers) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div className="space-y-2.5 text-center lg:text-start max-w-3xl mx-auto lg:mx-0">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
                <Sparkles
                  size={12.5}
                  className="text-[var(--mot7km-glow)] shrink-0"
                  aria-hidden="true"
                />
                <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                  {isRtl ? "استوديو المعاينة الحقيقي 100%" : "100% REAL LIVE MENU STUDIO"}
                </span>
                <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
                <span className="text-[11px] font-bold text-[var(--sky-soft)]">
                  <LtrNumber>10</LtrNumber>{" "}
                  {isRtl ? "قوالب فعلية" : "Live Templates"}
                </span>
              </div>

              <h1
                className={`font-display font-extrabold text-[clamp(1.6rem,3.1vw,2.65rem)] heading-metallic text-balance ${
                  isRtl
                    ? "leading-[1.22] tracking-normal"
                    : "leading-[1.1] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    جرّب{" "}
                    <span className="text-accent-sky">منيو مطعمك الحقيقي</span>{" "}
                    بكل الـ <LtrNumber variant="display">10</LtrNumber> قوالب
                    لايف
                  </>
                ) : (
                  <>
                    Preview{" "}
                    <span className="text-accent-sky">your real QR menu</span>{" "}
                    across all 10 live templates
                  </>
                )}
              </h1>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-[1.65] max-w-[58ch] mx-auto lg:mx-0">
                {isRtl
                  ? "اكتب اسم مكانك، ارفع الشعار، بدّل بين الـ 10 قوالب والألوان، وجرّب التصفح وسلة واتساب مباشرة جوه الموبايل — نفس محرك menu.mot7km.store 100%."
                  : "Type your venue name, upload your logo, switch across all 10 real templates & colors, and test the live cart right inside the phone."}
              </p>
            </div>

            {/* Quiet Chapter Jump Links (Desktop/Tablet) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 shrink-0">
              <a
                href="#owner-experience"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <LayoutDashboard
                  size={13}
                  className="text-[var(--mot7km-glow)]"
                  aria-hidden="true"
                />
                <span>{isRtl ? "لوحة المالك" : "Owner Panel"}</span>
              </a>
              <a
                href="#live-samples"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
              >
                <QrCode
                  size={13}
                  className="text-[var(--teal-soft)]"
                  aria-hidden="true"
                />
                <span>{isRtl ? "أكواد QR جاهزة" : "Scan Ready QRs"}</span>
              </a>
            </div>
          </div>

          {/* 100% Real Embedded Mot7km Studio Workbench */}
          <LiveMenuStudio isRtl={isRtl} externalPreset={externalPreset} />
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      {/* =========================================================
          CHAPTER 02: OWNER COMMAND CENTER EXPERIENCE
          ========================================================= */}
      <OwnerCommandShowcase isRtl={isRtl} />

      {/* =========================================================
          CHAPTER 03: READY LIVE PRODUCTION STOREFRONTS & QR PASSES
          ========================================================= */}
      <LiveStorefrontSamples
        isRtl={isRtl}
        onLoadInStudio={handleLoadInStudio}
      />

      {/* =========================================================
          CHAPTER 04: DEMO LAUNCH PASS FINALE + MONUMENTAL FOOTER
          ========================================================= */}
      <DemoFinalCta isRtl={isRtl} />

      <Footer />
    </main>
  );
}
