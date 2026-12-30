"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ExternalLink, QrCode, Sparkles, ChevronDown } from "lucide-react";
import { LIVE_TEMPLATES } from "@/lib/constants";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  EASE_OUT_EXPO,
  QrSvg,
  TEMPLATE_HIGHLIGHTS,
  TEMPLATE_ICONS,
  TemplatesDemoLink,
  TemplatesHeader,
  TemplatesTabs,
} from "./shared";

/**
 * Mobile TemplatesShowcase (< 768px — true Adaptive UX!).
 * Replaces desktop's "scan QR with your phone" with a direct 1-tap "Open Live Menu" button
 * (plus an optional expandable QR card when an owner wants to share it).
 */
export default function TemplatesShowcaseMobile() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const isOnDemoPage = usePathname() === "/demo";

  const [activeIndex, setActiveIndex] = useState(0);
  const [showQr, setShowQr] = useState(false);

  const activeTemplate = LIVE_TEMPLATES[activeIndex] ?? LIVE_TEMPLATES[0];
  const ActiveIcon = TEMPLATE_ICONS[activeTemplate.id];
  const highlights = TEMPLATE_HIGHLIGHTS[activeTemplate.id];

  return (
    <section
      id="templates"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 sm:py-20 bg-transparent overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[96%] h-[420px] -z-10 transition-all duration-500"
        style={{
          background: `radial-gradient(ellipse 68% 55% at 50% 52%, rgba(${activeTemplate.accentRgb}, 0.16) 0%, transparent 74%)`,
        }}
      />

      <ResponsiveContainer size="default" className="relative z-10">
        <TemplatesHeader isRtl={isRtl} />
        <TemplatesTabs
          isRtl={isRtl}
          activeIndex={activeIndex}
          onSelect={(idx) => {
            setActiveIndex(idx);
            setShowQr(false);
          }}
          layoutId="templates-tab-mobile"
        />

        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[24px]"
          innerRadiusClass="rounded-[22.5px]"
          innerClassName="p-5 sm:p-6"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTemplate.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="flex flex-col items-center text-center"
            >
              {/* Phone Preview */}
              <div className="relative w-[205px] mob-lg:w-[225px] mb-5">
                <Image
                  src={activeTemplate.image}
                  alt={
                    isRtl
                      ? `نموذج منيو ${activeTemplate.sampleBrandAr} على الموبايل`
                      : `${activeTemplate.sampleBrandEn} mobile menu preview`
                  }
                  width={600}
                  height={1200}
                  sizes="(max-width: 479px) 205px, 225px"
                  loading="lazy"
                  className="w-full h-auto drop-shadow-[0_24px_50px_rgba(2,6,23,0.92)]"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] mb-3">
                <ActiveIcon
                  size={13}
                  style={{ color: activeTemplate.accentVar }}
                  aria-hidden="true"
                />
                <span>{isRtl ? activeTemplate.nameAr : activeTemplate.nameEn}</span>
              </div>

              <h3 className="font-display font-extrabold text-xl text-white mb-2">
                {isRtl
                  ? activeTemplate.sampleBrandAr
                  : activeTemplate.sampleBrandEn}
              </h3>

              <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.65] max-w-[38ch] mb-4">
                {isRtl ? activeTemplate.descAr : activeTemplate.descEn}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5">
                {(isRtl ? highlights.ar : highlights.en).map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.035] border border-white/[0.08] text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    <Sparkles
                      size={10.5}
                      style={{ color: activeTemplate.accentVar }}
                      aria-hidden="true"
                    />
                    <span>{chip}</span>
                  </span>
                ))}
              </div>

              {/* Mobile-Native Direct Action (NO pointless scan-your-own-phone QR!) */}
              <a
                href={activeTemplate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 rounded-xl btn-primary font-display font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <span>
                  {isRtl ? "افتح المنيو الحي الآن" : "Open Live Menu Now"}
                </span>
                <ExternalLink size={15} className="shrink-0" aria-hidden="true" />
              </a>

              {/* Optional Collapsible Share QR Toggle */}
              <button
                type="button"
                onClick={() => setShowQr((s) => !s)}
                aria-expanded={showQr}
                className="mt-3 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 text-xs font-medium text-[var(--text-muted)] hover:text-white cursor-pointer"
              >
                <QrCode size={13.5} aria-hidden="true" />
                <span>
                  {isRtl ? "اعرض كود QR للمشاركة" : "Show QR to share"}
                </span>
                <ChevronDown
                  size={13.5}
                  className={`transition-transform duration-200 ${showQr ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {showQr && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden w-full"
                  >
                    <div className="pt-3 flex flex-col items-center gap-2">
                      <QrSvg
                        url={activeTemplate.url}
                        sizeClass="w-28 h-28"
                        label={
                          isRtl
                            ? `كود QR لمعاينة منيو ${activeTemplate.sampleBrandAr}`
                            : `QR code for ${activeTemplate.sampleBrandEn} live menu`
                        }
                      />
                      <LtrNumber className="text-[11px] text-[var(--text-muted)]">
                        {activeTemplate.url.replace("https://", "")}
                      </LtrNumber>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>

        <TemplatesDemoLink isRtl={isRtl} isOnDemoPage={isOnDemoPage} />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
