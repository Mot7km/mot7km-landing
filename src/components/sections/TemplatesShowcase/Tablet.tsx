"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ExternalLink, Smartphone, Sparkles } from "lucide-react";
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
 * Tablet TemplatesShowcase (768px – 1023px).
 * Clean 2-column stage with active phone + clickable next peek, direct CTA, and compact QR card.
 */
export default function TemplatesShowcaseTablet() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const isOnDemoPage = usePathname() === "/demo";
  const [activeIndex, setActiveIndex] = useState(0);

  const count = LIVE_TEMPLATES.length;
  const activeTemplate = LIVE_TEMPLATES[activeIndex] ?? LIVE_TEMPLATES[0];
  const nextIndex = (activeIndex + 1) % count;
  const nextTemplate = LIVE_TEMPLATES[nextIndex];
  const ActiveIcon = TEMPLATE_ICONS[activeTemplate.id];
  const highlights = TEMPLATE_HIGHLIGHTS[activeTemplate.id];

  return (
    <section
      id="templates"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 bg-transparent overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[760px] h-[460px] -z-10 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 65% 58% at 50% 52%, rgba(${activeTemplate.accentRgb}, 0.16) 0%, transparent 74%)`,
        }}
      />

      <ResponsiveContainer size="default" className="relative z-10">
        <TemplatesHeader isRtl={isRtl} />
        <TemplatesTabs
          isRtl={isRtl}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          layoutId="templates-tab-tablet"
        />

        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[26px]"
          innerRadiusClass="rounded-[24.5px]"
          innerClassName="p-7"
        >
          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTemplate.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.045] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] mb-3">
                    <ActiveIcon
                      size={13}
                      style={{ color: activeTemplate.accentVar }}
                      aria-hidden="true"
                    />
                    <span>{isRtl ? activeTemplate.nameAr : activeTemplate.nameEn}</span>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl text-white mb-2.5">
                    {isRtl
                      ? activeTemplate.sampleBrandAr
                      : activeTemplate.sampleBrandEn}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-[1.68] mb-4">
                    {isRtl ? activeTemplate.descAr : activeTemplate.descEn}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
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

                  <div className="rounded-2xl bg-[#040813]/75 border border-white/[0.10] p-3.5 flex items-center gap-3.5">
                    <QrSvg
                      url={activeTemplate.url}
                      sizeClass="w-20 h-20"
                      label={
                        isRtl
                          ? `كود QR لمعاينة منيو ${activeTemplate.sampleBrandAr}`
                          : `QR code for ${activeTemplate.sampleBrandEn}`
                      }
                    />
                    <div className="space-y-1.5 min-w-0">
                      <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--sky-soft)]">
                        <Smartphone size={12.5} aria-hidden="true" />
                        <span>{isRtl ? "امسح أو افتح" : "Scan or open"}</span>
                      </div>
                      <LtrNumber className="block text-[11px] text-[var(--text-muted)] truncate">
                        {activeTemplate.url.replace("https://", "")}
                      </LtrNumber>
                      <a
                        href={activeTemplate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl btn-primary font-display font-bold text-xs"
                      >
                        <span>{isRtl ? "افتح المنيو" : "Open Menu"}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="col-span-6 relative flex items-center justify-center min-h-[390px]">
              <button
                type="button"
                onClick={() => setActiveIndex(nextIndex)}
                aria-label={
                  isRtl
                    ? `عرض قالب ${nextTemplate.nameAr}`
                    : `View ${nextTemplate.nameEn}`
                }
                className="absolute end-0 w-36 opacity-35 active:opacity-70 -rotate-3 scale-90 transition-opacity cursor-pointer"
              >
                <Image
                  src={nextTemplate.image}
                  alt=""
                  width={600}
                  height={1200}
                  sizes="144px"
                  loading="lazy"
                  className="w-full h-auto drop-shadow-[0_18px_36px_rgba(2,6,23,0.85)]"
                />
              </button>

              <div className="relative z-10 w-[210px] -translate-x-5 rtl:translate-x-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTemplate.id}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    <Image
                      src={activeTemplate.image}
                      alt={
                        isRtl
                          ? `نموذج منيو ${activeTemplate.sampleBrandAr}`
                          : `${activeTemplate.sampleBrandEn} preview`
                      }
                      width={600}
                      height={1200}
                      sizes="210px"
                      loading="lazy"
                      className="w-full h-auto drop-shadow-[0_28px_56px_rgba(2,6,23,0.95)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </SpotlightCard>

        <TemplatesDemoLink isRtl={isRtl} isOnDemoPage={isOnDemoPage} />
      </ResponsiveContainer>

      <ScrollHorizonDivider />
    </section>
  );
}
