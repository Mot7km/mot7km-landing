"use client";

import { useState } from "react";
import { Check, Crown, Layers, Palette, UtensilsCrossed } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import LtrNumber from "@/components/ui/LtrNumber";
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
  type StudioPlanTier,
} from "./shared";

type TierFilter = "all" | StudioPlanTier;

export default function LiveMenuStudioTablet({ isRtl }: { isRtl: boolean }) {
  const studio = useLiveMenuStudioState(isRtl);
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");

  const visibleTemplates =
    tierFilter === "all"
      ? ALL_TEMPLATES
      : ALL_TEMPLATES.filter((t) => t.tier === tierFilter);

  return (
    <div className="space-y-5">
      {/* Top Compact Venue Selector Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {VENUE_PRESETS.map((v) => {
          const selected = studio.venueType === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => studio.handleSelectVenue(v.id)}
              className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selected
                  ? "bg-[var(--brand-ocean)]/42 border border-[#38BDF8]/60 text-white"
                  : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.10] text-[var(--text-secondary)]"
              }`}
            >
              {selected && (
                <Check
                  size={12.5}
                  className="text-[#7DD3FC] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>{isRtl ? v.nameAr : v.nameEn}</span>
            </button>
          );
        })}
      </div>

      {/* Balanced 12-Col Split: 6 Cols Controls + 6 Cols Sticky Live Phone */}
      <div className="grid grid-cols-12 gap-5 items-start">
        <div className="col-span-6">
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[24px]"
            innerRadiusClass="rounded-[22.5px]"
            innerClassName="p-4"
          >
            <form
              onSubmit={studio.handleAdoptDesign}
              className="relative z-10 space-y-4"
            >
              {/* 3 Studio Control Tabs */}
              <div
                role="tablist"
                aria-label={isRtl ? "أدوات التخصيص" : "Customization tabs"}
                className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#040813]/85 border border-white/[0.09]"
              >
                {(
                  [
                    { id: "templates" as const, icon: Layers, ar: "القوالب", en: "Themes" },
                    { id: "brand" as const, icon: Palette, ar: "الهوية", en: "Brand" },
                    { id: "items" as const, icon: UtensilsCrossed, ar: "الأصناف", en: "Items" },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = studio.activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => studio.setActiveTab(tab.id)}
                      className={`min-h-[42px] px-2 rounded-lg inline-flex items-center justify-center gap-1.5 text-xs font-bold cursor-pointer ${
                        active
                          ? "bg-[var(--brand-ocean)]/45 border border-[#38BDF8]/50 text-white"
                          : "text-[var(--text-secondary)] hover:text-white"
                      }`}
                    >
                      <Icon size={13.5} aria-hidden="true" />
                      <span>{isRtl ? tab.ar : tab.en}</span>
                    </button>
                  );
                })}
              </div>

              {studio.activeTab === "templates" && (
                <div className="space-y-3">
                  {/* Compact Tier Filter Pills so Tablet stays clean & non-scrolling */}
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "all" as const, ar: "الكل (10)", en: "All (10)" },
                        { id: "pro_brand" as const, ar: "Pro Brand (4)", en: "Pro (4)" },
                        { id: "starter" as const, ar: "Starter (3)", en: "Starter (3)" },
                        { id: "free" as const, ar: "مجاني (3)", en: "Free (3)" },
                      ] as const
                    ).map((f) => {
                      const active = tierFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setTierFilter(f.id)}
                          className={`min-h-[36px] px-2.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                            active
                              ? "bg-white/[0.12] border-white/40 text-white"
                              : "bg-white/[0.03] border-white/[0.09] text-[var(--text-muted)] hover:text-white"
                          }`}
                        >
                          {isRtl ? f.ar : f.en}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 gap-2 max-h-[430px] overflow-y-auto overscroll-contain pe-1">
                    {visibleTemplates.map((tpl) => {
                      const selected = studio.templateId === tpl.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => studio.setTemplateId(tpl.id)}
                          aria-pressed={selected}
                          className={`text-start p-3 rounded-xl border transition-all cursor-pointer ${
                            selected
                              ? tpl.tier === "pro_brand"
                                ? "bg-[var(--founding-gold)]/12 border-[var(--founding-gold)]/65"
                                : "bg-[var(--brand-ocean)]/26 border-[#38BDF8]/65"
                              : "bg-[#040813]/75 hover:bg-white/[0.045] border-white/[0.09]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1 mb-1">
                            <span className="inline-flex items-center gap-1 font-display font-bold text-xs text-white truncate">
                              {tpl.tier === "pro_brand" && (
                                <Crown
                                  size={11}
                                  className="text-[var(--founding-gold)] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="truncate">
                                {isRtl ? tpl.nameAr : tpl.nameEn}
                              </span>
                            </span>
                            {selected && (
                              <Check
                                size={12}
                                className="text-[#7DD3FC] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p className="text-[10.5px] text-[var(--text-secondary)] line-clamp-2 leading-snug mb-1.5">
                            {isRtl ? tpl.descAr : tpl.descEn}
                          </p>
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`px-1.5 py-0.5 rounded border text-[9.5px] font-bold ${tierBadgeStyle(
                                tpl.tier
                              )}`}
                            >
                              {tierLabel(tpl.tier, isRtl)}
                            </span>
                            <LtrNumber className="text-[9.5px] text-[var(--text-muted)]">
                              {tpl.id}
                            </LtrNumber>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {studio.activeTab === "brand" && (
                <BrandEditorFields studio={studio} isRtl={isRtl} />
              )}

              {studio.activeTab === "items" && (
                <ItemsEditorFields studio={studio} isRtl={isRtl} />
              )}

              <ConversionActions studio={studio} isRtl={isRtl} stacked />
            </form>
          </SpotlightCard>
        </div>

        <div className="col-span-6 sticky top-[var(--navbar-clearance)] flex justify-center">
          <LivePhoneStage
            studio={studio}
            isRtl={isRtl}
            frameHeightClass="h-[clamp(440px,calc(100dvh-var(--navbar-clearance)-8.5rem),590px)]"
            maxWidthClass="max-w-[22rem]"
            showPhase2Note={false}
          />
        </div>
      </div>
    </div>
  );
}
