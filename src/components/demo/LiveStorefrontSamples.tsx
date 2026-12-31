"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  QrCode,
  Smartphone,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  QrSvg,
  TEMPLATE_HIGHLIGHTS,
  TEMPLATE_ICONS,
} from "@/components/sections/TemplatesShowcase/shared";
import { LIVE_TEMPLATES } from "@/lib/constants";
import type {
  StudioTemplateId,
  StudioVenueType,
} from "@/components/demo/LiveMenuStudio/shared";

const TEMPLATE_TO_STUDIO: Record<
  (typeof LIVE_TEMPLATES)[number]["id"],
  { venueType: StudioVenueType; templateId: StudioTemplateId }
> = {
  cafe: { venueType: "cafe", templateId: "cafe" },
  bakery: { venueType: "bakery", templateId: "bakery" },
  qsr: { venueType: "qsr", templateId: "qsr" },
  dining: { venueType: "restaurant", templateId: "dining" },
};

export default function LiveStorefrontSamples({
  isRtl,
  onLoadInStudio,
}: {
  isRtl: boolean;
  onLoadInStudio: (venue: StudioVenueType, tpl: StudioTemplateId) => void;
}) {
  const [qrModeId, setQrModeId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = useCallback(async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }, []);

  return (
    <section
      id="live-samples"
      className="relative py-16 sm:py-24 overflow-x-clip scroll-mt-24"
    >
      <ResponsiveContainer size="wide">
        {/* Centered Architectural Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] mb-4">
            <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)]">
              03
            </LtrNumber>
            <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
            <QrCode
              size={13}
              className="text-[var(--teal-soft)] shrink-0"
              aria-hidden="true"
            />
            <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
              {isRtl ? "نماذج جاهزة على أرض الواقع" : "LIVE PRODUCTION MENUS"}
            </span>
          </div>

          <h2
            className={`font-display font-extrabold text-[clamp(1.6rem,3vw,2.55rem)] heading-metallic text-balance mb-3 ${
              isRtl
                ? "leading-[1.24] tracking-normal"
                : "leading-[1.12] tracking-[-0.025em]"
            }`}
          >
            {isRtl ? (
              <>
                أو جرّب{" "}
                <span className="text-accent-sky">4 منيوهات حقيقية</span>{" "}
                بالمسح على موبايلك
              </>
            ) : (
              <>
                Or scan{" "}
                <span className="text-accent-sky">4 production storefronts</span>{" "}
                on your phone
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
            {isRtl
              ? "كل نموذج شغال فعلياً على menu.mot7km.store — افتحه مباشرة، امسح الـ QR من كمبيوترك، أو حمّله في الاستوديو فوق لتخصيصه باسم مكانك."
              : "Each preset runs live on menu.mot7km.store — open it directly, scan its QR code, or load it into the Studio above."}
          </p>
        </div>

        {/* Symmetric 4-Card Architectural Grid (Zero Orphans: 1 -> 2x2 -> 4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LIVE_TEMPLATES.map((tpl) => {
            const Icon = TEMPLATE_ICONS[tpl.id];
            const points = isRtl
              ? TEMPLATE_HIGHLIGHTS[tpl.id].ar.slice(0, 2)
              : TEMPLATE_HIGHLIGHTS[tpl.id].en.slice(0, 2);
            const showQr = qrModeId === tpl.id;
            const isCopied = copiedId === tpl.id;
            const mapping = TEMPLATE_TO_STUDIO[tpl.id];

            return (
              <div key={tpl.id} className="@container flex">
                <SpotlightCard
                  variant={showQr ? "sky" : "default"}
                  radiusClass="rounded-[24px] w-full"
                  innerRadiusClass="rounded-[22.5px] h-full"
                  innerClassName="p-4 sm:p-5 flex flex-col gap-4 h-full"
                >
                  {/* Visual Stage (Mockup OR Tablet/Desktop Scannable QR Pass) */}
                  <div className="relative z-10 rounded-2xl bg-[#040813]/90 border border-white/[0.08] min-h-[15.5rem] p-4 flex flex-col items-center justify-center overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at 50% 55%, rgba(${tpl.accentRgb}, 0.20) 0%, transparent 72%)`,
                      }}
                    />

                    {/* Tablet/Desktop Only: Clean Flip Pill (Mockup <-> QR Scan) */}
                    <button
                      type="button"
                      onClick={() => setQrModeId(showQr ? null : tpl.id)}
                      aria-pressed={showQr}
                      className="hidden md:inline-flex items-center gap-1.5 absolute top-2.5 end-2.5 z-20 min-h-[36px] px-2.5 rounded-full bg-[#070D1D]/90 hover:bg-white/[0.12] border border-white/[0.14] text-[10.5px] font-bold text-white transition-colors cursor-pointer"
                    >
                      {showQr ? (
                        <>
                          <Smartphone
                            size={12}
                            className="text-[var(--sky-soft)]"
                            aria-hidden="true"
                          />
                          <span>{isRtl ? "عرض الهاتف" : "Mockup"}</span>
                        </>
                      ) : (
                        <>
                          <QrCode
                            size={12}
                            className="text-[var(--teal-soft)]"
                            aria-hidden="true"
                          />
                          <span>{isRtl ? "كود QR" : "Scan QR"}</span>
                        </>
                      )}
                    </button>

                    {showQr ? (
                      <div className="relative z-10 flex flex-col items-center gap-3 text-center pt-5">
                        <QrSvg
                          url={tpl.url}
                          sizeClass="w-32 h-32"
                          label={
                            isRtl
                              ? `كود QR لمعاينة ${tpl.sampleBrandAr}`
                              : `QR code for ${tpl.sampleBrandEn}`
                          }
                        />
                        <div className="space-y-1">
                          <div className="text-[11px] font-semibold text-[var(--sky-soft)]">
                            {isRtl
                              ? "امسح بكاميرا موبايلك الآن"
                              : "Scan with your phone camera"}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(tpl.id, tpl.url)}
                            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.10] text-[11px] text-[var(--text-secondary)] hover:text-white cursor-pointer"
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  size={12}
                                  className="text-[var(--teal-soft)]"
                                  aria-hidden="true"
                                />
                                <span className="text-[var(--teal-soft)]">
                                  {isRtl ? "تم نسخ الرابط" : "URL Copied"}
                                </span>
                              </>
                            ) : (
                              <>
                                <Copy size={12} aria-hidden="true" />
                                <LtrNumber>
                                  {tpl.url.replace("https://", "")}
                                </LtrNumber>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={tpl.image}
                        alt={isRtl ? tpl.sampleBrandAr : tpl.sampleBrandEn}
                        width={600}
                        height={1200}
                        sizes="(max-width: 639px) 58vw, (max-width: 1023px) 28vw, 180px"
                        className="relative z-10 w-[9.25rem] h-auto drop-shadow-[0_18px_36px_rgba(2,6,23,0.92)]"
                      />
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="relative z-10 flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
                        <Icon
                          size={13}
                          style={{ color: tpl.accentVar }}
                          aria-hidden="true"
                        />
                        <span>{isRtl ? tpl.nameAr : tpl.nameEn}</span>
                      </span>
                      <LtrNumber className="text-[var(--text-muted)]">
                        {isRtl ? tpl.layoutAr : tpl.layoutEn}
                      </LtrNumber>
                    </div>

                    <h3 className="font-display font-bold text-base text-white">
                      {isRtl ? tpl.sampleBrandAr : tpl.sampleBrandEn}
                    </h3>

                    <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] pt-0.5">
                      {points.map((point) => (
                        <li key={point} className="flex items-center gap-1.5">
                          <Check
                            size={12}
                            style={{ color: tpl.accentVar }}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Footer: Direct Open + Cross-Link into Chapter 1 Live Studio */}
                  <div className="relative z-10 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onLoadInStudio(mapping.venueType, mapping.templateId)
                      }
                      className="min-h-[44px] inline-flex items-center gap-1 text-xs font-semibold text-[var(--sky-soft)] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowUp size={12.5} aria-hidden="true" />
                      <span>{isRtl ? "خصّص فوق" : "Customize"}</span>
                    </button>

                    <a
                      href={tpl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 rounded-xl bg-white/[0.05] hover:bg-[var(--brand-ocean)]/35 border border-white/[0.10] hover:border-[#38BDF8]/45 inline-flex items-center gap-1.5 text-xs font-display font-bold text-white transition-colors"
                    >
                      <span>{isRtl ? "افتح الحيّ" : "Open Live"}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
