"use client";

import { Check } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { useViewport } from "@/lib/responsive/useViewport";
import { tierAtLeast } from "@/lib/responsive/breakpoints";
import {
  BrandEditorFields,
  ConversionActions,
  ItemsEditorFields,
  LivePhoneStage,
  StudioStepperTabs,
  TemplatesMatrixPanel,
  VENUE_PRESETS,
  useLiveMenuStudioState,
  type ExternalStudioPreset,
} from "./shared";

export default function LiveMenuStudioTablet({
  isRtl,
  externalPreset,
}: {
  isRtl: boolean;
  externalPreset?: ExternalStudioPreset | null;
}) {
  const studio = useLiveMenuStudioState(isRtl, externalPreset);
  const { tier } = useViewport();
  // On tablet:sm/md (768–899px iPad portrait), stack cleanly to prevent cramped 330px hex pickers;
  // On tablet:lg–xxl (900–1023px), unlock the crisp 7/5 side-by-side split!
  const isWideTablet = tierAtLeast(tier, "lg");

  return (
    <div className="space-y-5">
      {/* Compact Centered Venue Selector Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {VENUE_PRESETS.map((v) => {
          const selected = studio.venueType === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => studio.handleSelectVenue(v.id)}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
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

      {isWideTablet ? (
        /* 900px – 1023px: Clean Split preserving exact 368px Titanium Phone Stage */
        <div className="grid grid-cols-[minmax(0,1fr)_368px] gap-5 items-start">
          <div className="@container min-w-0">
            <SpotlightCard
              variant="sky"
              radiusClass="rounded-[24px]"
              innerRadiusClass="rounded-[22.5px]"
              innerClassName="p-4 sm:p-5"
            >
              <form
                onSubmit={studio.handleAdoptDesign}
                className="relative z-10 space-y-4"
              >
                <StudioStepperTabs
                  studio={studio}
                  isRtl={isRtl}
                  layoutPrefix="tab-wide"
                />

                {studio.activeTab === "templates" && (
                  <TemplatesMatrixPanel
                    studio={studio}
                    isRtl={isRtl}
                    layoutPrefix="tab-wide"
                    compact
                  />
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

          <div className="sticky top-[var(--navbar-clearance)] flex justify-center">
            <LivePhoneStage
              studio={studio}
              isRtl={isRtl}
              showTryHints={false}
            />
          </div>
        </div>
      ) : (
        /* 768px – 899px (iPad Portrait): Uncramped Stacked Studio + Full Stage */
        <div className="space-y-6">
          <div className="@container max-w-2xl mx-auto">
            <SpotlightCard
              variant="sky"
              radiusClass="rounded-[24px]"
              innerRadiusClass="rounded-[22.5px]"
              innerClassName="p-5"
            >
              <form
                onSubmit={studio.handleAdoptDesign}
                className="relative z-10 space-y-4"
              >
                <StudioStepperTabs
                  studio={studio}
                  isRtl={isRtl}
                  layoutPrefix="tab-port"
                />

                {studio.activeTab === "templates" && (
                  <TemplatesMatrixPanel
                    studio={studio}
                    isRtl={isRtl}
                    layoutPrefix="tab-port"
                    compact
                  />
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

          <div className="flex justify-center">
            <LivePhoneStage
              studio={studio}
              isRtl={isRtl}
              showTryHints
            />
          </div>
        </div>
      )}
    </div>
  );
}
