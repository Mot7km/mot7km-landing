"use client";

import { useState } from "react";
import {
  Check,
  Crown,
  Layers,
  Palette,
  Smartphone,
  UtensilsCrossed,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { TemplateWireframeThumb } from "./TemplateThumbnails";
import {
  ALL_TEMPLATES,
  BrandEditorFields,
  ConversionActions,
  ItemsEditorFields,
  LivePhoneStage,
  VENUE_PRESETS,
  tierBadgeStyle,
  tierLabel,
  useLiveMenuStudioState,
  type ExternalStudioPreset,
} from "./shared";

type MobileView = "preview" | "customize";
type CustomizeSubTab = "brand" | "items";

export default function LiveMenuStudioMobile({
  isRtl,
  externalPreset,
}: {
  isRtl: boolean;
  externalPreset?: ExternalStudioPreset | null;
}) {
  const studio = useLiveMenuStudioState(isRtl, externalPreset);
  const [mobileView, setMobileView] = useState<MobileView>("preview");
  const [subTab, setSubTab] = useState<CustomizeSubTab>("brand");

  return (
    <form onSubmit={studio.handleAdoptDesign} className="space-y-4">
      {/* Compact Horizontal Venue Ribbon */}
      <div className="flex items-center gap-1.5 overflow-x-auto overscroll-contain no-scrollbar snap-x snap-mandatory pb-0.5">
        {VENUE_PRESETS.map((v) => {
          const selected = studio.venueType === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => studio.handleSelectVenue(v.id)}
              className={`snap-start shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selected
                  ? "bg-[var(--brand-ocean)]/42 border border-[#38BDF8]/60 text-white"
                  : "bg-white/[0.04] border border-white/[0.10] text-[var(--text-secondary)]"
              }`}
            >
              {selected && (
                <Check
                  size={12}
                  className="text-[#7DD3FC] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{isRtl ? v.nameAr : v.nameEn}</span>
            </button>
          );
        })}
      </div>

      {/* App-Like 2-Mode Switcher */}
      <div
        role="tablist"
        aria-label={isRtl ? "وضع المعاينة على الموبايل" : "Mobile studio mode"}
        className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#040813]/90 border border-white/[0.10]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileView === "preview"}
          onClick={() => setMobileView("preview")}
          className={`min-h-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
            mobileView === "preview"
              ? "bg-[var(--brand-ocean)]/48 border border-[#38BDF8]/55 text-white"
              : "text-[var(--text-secondary)]"
          }`}
        >
          <Smartphone size={14} aria-hidden="true" />
          <span>{isRtl ? "المعاينة والقوالب (10)" : "Preview & 10 Themes"}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mobileView === "customize"}
          onClick={() => setMobileView("customize")}
          className={`min-h-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
            mobileView === "customize"
              ? "bg-[var(--brand-ocean)]/48 border border-[#38BDF8]/55 text-white"
              : "text-[var(--text-secondary)]"
          }`}
        >
          <Palette size={14} aria-hidden="true" />
          <span>{isRtl ? "بيانات مطعمك وأصنافك" : "Brand & Dishes"}</span>
        </button>
      </div>

      {/* Keep Phone mounted via CSS hide when customizing so iframe NEVER reloads */}
      <div className={mobileView === "preview" ? "space-y-3" : "hidden"}>
        {/* Thumb-Zone 10-Template Visual Wireframe Ribbon RIGHT Above the Phone */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] px-0.5">
            <span className="inline-flex items-center gap-1 font-bold text-[var(--text-secondary)]">
              <Layers
                size={12}
                className="text-[var(--sky-soft)]"
                aria-hidden="true"
              />
              <span>
                {isRtl
                  ? "بدّل بين القوالب الـ 10 فوراً:"
                  : "Tap any of the 10 templates:"}
              </span>
            </span>
            <span className="text-[var(--text-muted)]">
              {isRtl ? "اسحب ←" : "Swipe →"}
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto overscroll-contain no-scrollbar snap-x snap-mandatory pb-1">
            {ALL_TEMPLATES.map((tpl) => {
              const selected = studio.templateId === tpl.id;
              const accent =
                tpl.tier === "pro_brand"
                  ? "#F3D98B"
                  : tpl.tier === "starter"
                    ? "#38BDF8"
                    : "#94A3B8";
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => studio.setTemplateId(tpl.id)}
                  aria-pressed={selected}
                  className={`snap-start shrink-0 min-h-[54px] px-2.5 py-2 rounded-xl border text-start transition-all cursor-pointer flex items-center gap-2.5 ${
                    selected
                      ? tpl.tier === "pro_brand"
                        ? "bg-[var(--founding-gold)]/16 border-[var(--founding-gold)]/65 text-white"
                        : "bg-[var(--brand-ocean)]/36 border-[#38BDF8]/65 text-white"
                      : "bg-[#070D1D]/90 border-white/[0.10] text-[var(--text-secondary)]"
                  }`}
                >
                  <TemplateWireframeThumb
                    templateId={tpl.id}
                    accentColor={accent}
                    active={selected}
                  />
                  <div>
                    <div className="flex items-center gap-1">
                      {tpl.tier === "pro_brand" && (
                        <Crown
                          size={10.5}
                          className="text-[var(--founding-gold)] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-display font-bold text-xs whitespace-nowrap text-white">
                        {isRtl ? tpl.nameAr : tpl.nameEn}
                      </span>
                    </div>
                    <span
                      className={`mt-1 inline-block px-1.5 py-0.5 rounded border text-[9.5px] font-bold ${tierBadgeStyle(
                        tpl.tier
                      )}`}
                    >
                      {tierLabel(tpl.tier, isRtl)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <LivePhoneStage
          studio={studio}
          isRtl={isRtl}
          frameless
          enableTouchScrollGuard
          showTryHints
        />
      </div>

      {/* Customize Card */}
      {mobileView === "customize" && (
        <div className="@container">
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[22px]"
            innerRadiusClass="rounded-[20.5px]"
            innerClassName="p-4 space-y-4"
          >
            <div className="relative z-10 space-y-4">
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#040813]/85 border border-white/[0.09]">
                <button
                  type="button"
                  onClick={() => setSubTab("brand")}
                  className={`min-h-[44px] rounded-lg inline-flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer ${
                    subTab === "brand"
                      ? "bg-white/[0.10] text-white"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  <Palette size={13.5} aria-hidden="true" />
                  <span>{isRtl ? "الهوية والألوان" : "Brand & Colors"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubTab("items")}
                  className={`min-h-[44px] rounded-lg inline-flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer ${
                    subTab === "items"
                      ? "bg-white/[0.10] text-white"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  <UtensilsCrossed size={13.5} aria-hidden="true" />
                  <span>{isRtl ? "أصنافك وأسعارك" : "Your Dishes"}</span>
                </button>
              </div>

              {subTab === "brand" ? (
                <BrandEditorFields studio={studio} isRtl={isRtl} />
              ) : (
                <ItemsEditorFields studio={studio} isRtl={isRtl} />
              )}

              <button
                type="button"
                onClick={() => setMobileView("preview")}
                className="w-full min-h-[48px] rounded-xl btn-primary font-display font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Smartphone size={15} aria-hidden="true" />
                <span>
                  {isRtl
                    ? "شاهد تعديلاتك في المعاينة الحية"
                    : "See Live Changes Now"}
                </span>
              </button>
            </div>
          </SpotlightCard>
        </div>
      )}

      <ConversionActions studio={studio} isRtl={isRtl} stacked />
    </form>
  );
}
