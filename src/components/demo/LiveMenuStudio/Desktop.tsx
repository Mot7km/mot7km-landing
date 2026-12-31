"use client";

import { Check, Crown, Layers, Palette, UtensilsCrossed } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  BrandEditorFields,
  ConversionActions,
  ItemsEditorFields,
  LivePhoneStage,
  VENUE_PRESETS,
  tierBadgeStyle,
  tierLabel,
  useLiveMenuStudioState,
} from "./shared";

export default function LiveMenuStudioDesktop({ isRtl }: { isRtl: boolean }) {
  const studio = useLiveMenuStudioState(isRtl);

  return (
    <div className="grid grid-cols-12 gap-6 xl:gap-8 items-start">
      {/* =========================================================
          START PANEL: COMPACT SINGLE-SCREEN STUDIO CONTROLS (7 COLS)
          ========================================================= */}
      <div className="col-span-7">
        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[26px]"
          innerRadiusClass="rounded-[24.5px]"
          topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(24, 138, 194, 0.20) 0%, transparent 74%)"
          innerClassName="p-5 xl:p-6"
        >
          <form
            onSubmit={studio.handleAdoptDesign}
            className="relative z-10 space-y-5"
          >
            {/* 1. Venue Type Bar */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-[var(--text-secondary)]">
                  {isRtl ? "1. اختر نوع نشاطك" : "1. Choose Your Venue Type"}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {isRtl
                    ? "بيملأ المنيو بأصناف واقعية فوراً"
                    : "Loads real sample dishes instantly"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {VENUE_PRESETS.map((v) => {
                  const selected = studio.venueType === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => studio.handleSelectVenue(v.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? "bg-[var(--brand-ocean)]/42 border border-[#38BDF8]/60 text-white shadow-[0_6px_18px_rgba(24,138,194,0.22)]"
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
            </div>

            {/* 2. 3-Tab Studio Switcher */}
            <div
              role="tablist"
              aria-label={isRtl ? "أدوات تخصيص المنيو" : "Menu studio tabs"}
              className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#040813]/82 border border-white/[0.09]"
            >
              {(
                [
                  {
                    id: "templates" as const,
                    icon: Layers,
                    ar: "القوالب (10)",
                    en: "Templates (10)",
                  },
                  {
                    id: "brand" as const,
                    icon: Palette,
                    ar: "الهوية واللوجو",
                    en: "Brand & Logo",
                  },
                  {
                    id: "items" as const,
                    icon: UtensilsCrossed,
                    ar: "أصنافك وأسعارك",
                    en: "Your Items",
                  },
                ] as const
              ).map((tab) => {
                const TabIcon = tab.icon;
                const active = studio.activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => studio.setActiveTab(tab.id)}
                    className={`min-h-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[var(--brand-ocean)]/45 border border-[#38BDF8]/50 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                        : "text-[var(--text-secondary)] hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <TabIcon size={14} className="shrink-0" aria-hidden="true" />
                    <span className="truncate">{isRtl ? tab.ar : tab.en}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: ZERO-ORPHAN BALANCED 10-TEMPLATE MATRIX */}
            {studio.activeTab === "templates" && (
              <div className="space-y-4">
                {studio.groupedTemplates.map((group) => {
                  // 4 Pro Brand items -> 2x2 grid (zero orphans)
                  // 3 Starter / 3 Free items -> 3x1 grid (zero orphans!)
                  const colsClass =
                    group.items.length === 4 ? "grid-cols-2" : "grid-cols-3";
                  return (
                    <div key={group.tier} className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                          {group.tier === "pro_brand" && (
                            <Crown
                              size={13}
                              className="text-[var(--founding-gold)] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{isRtl ? group.titleAr : group.titleEn}</span>
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${tierBadgeStyle(
                            group.tier
                          )}`}
                        >
                          {tierLabel(group.tier, isRtl)}
                        </span>
                      </div>

                      <div className={`grid ${colsClass} gap-2`}>
                        {group.items.map((tpl) => {
                          const selected = studio.templateId === tpl.id;
                          return (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() => studio.setTemplateId(tpl.id)}
                              aria-pressed={selected}
                              className={`text-start p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                                selected
                                  ? tpl.tier === "pro_brand"
                                    ? "bg-[var(--founding-gold)]/12 border-[var(--founding-gold)]/65 shadow-[0_0_20px_rgba(212,175,55,0.16)]"
                                    : "bg-[var(--brand-ocean)]/26 border-[#38BDF8]/65 shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                                  : "bg-[#040813]/72 hover:bg-white/[0.045] border-white/[0.09] hover:border-white/[0.18]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1.5">
                                <span className="font-display font-bold text-xs xl:text-[13px] text-white truncate">
                                  {isRtl ? tpl.nameAr : tpl.nameEn}
                                </span>
                                {selected ? (
                                  <span className="w-4.5 h-4.5 rounded-full bg-[#38BDF8]/25 border border-[#38BDF8]/60 flex items-center justify-center text-[#7DD3FC] shrink-0">
                                    <Check size={10.5} aria-hidden="true" />
                                  </span>
                                ) : (
                                  <LtrNumber className="text-[9.5px] text-[var(--text-muted)] shrink-0">
                                    {tpl.id}
                                  </LtrNumber>
                                )}
                              </div>
                              <p className="text-[11px] text-[var(--text-secondary)] leading-snug line-clamp-2">
                                {isRtl ? tpl.descAr : tpl.descEn}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {studio.activeTab === "brand" && (
              <BrandEditorFields studio={studio} isRtl={isRtl} />
            )}

            {studio.activeTab === "items" && (
              <ItemsEditorFields studio={studio} isRtl={isRtl} />
            )}

            <ConversionActions studio={studio} isRtl={isRtl} />
          </form>
        </SpotlightCard>
      </div>

      {/* =========================================================
          END PANEL: STICKY VIEWPORT-CLAMPED LIVE PHONE STAGE (5 COLS)
          Clears floating Navbar (`top-28`) & fits inside single screen!
          ========================================================= */}
      <div className="col-span-5 sticky top-28 flex justify-center">
        <LivePhoneStage
          studio={studio}
          isRtl={isRtl}
          frameHeightClass="h-[clamp(500px,64dvh,630px)]"
          maxWidthClass="max-w-[24.25rem]"
          showPhase2Note
        />
      </div>
    </div>
  );
}
