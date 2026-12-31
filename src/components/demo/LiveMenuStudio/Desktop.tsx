"use client";

import { Check, Store } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { useViewport } from "@/lib/responsive/useViewport";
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

export default function LiveMenuStudioDesktop({
  isRtl,
  externalPreset,
}: {
  isRtl: boolean;
  externalPreset?: ExternalStudioPreset | null;
}) {
  const studio = useLiveMenuStudioState(isRtl, externalPreset);
  const { isShortViewport } = useViewport();

  return (
    <div className="space-y-4">
      {/* =========================================================
          TOP STUDIO COMMAND BAR: Clean Full-Width Venue Selector
          Declutters the control panel & keeps the 2 columns vertically balanced!
          ========================================================= */}
      <div className="rounded-2xl bg-[#070D1D]/86 border border-white/[0.09] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--text-secondary)]">
          <Store
            size={14}
            className="text-[var(--mot7km-glow)] shrink-0"
            aria-hidden="true"
          />
          <span>{isRtl ? "نوع نشاط مطعمك:" : "Venue preset:"}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {VENUE_PRESETS.map((v) => {
            const selected = studio.venueType === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => studio.handleSelectVenue(v.id)}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selected
                    ? "bg-[var(--brand-ocean)]/44 border border-[#38BDF8]/60 text-white shadow-[0_6px_18px_rgba(24,138,194,0.22)]"
                    : "bg-white/[0.035] hover:bg-white/[0.08] border border-white/[0.09] text-[var(--text-secondary)] hover:text-white"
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
      </div>

      {/* =========================================================
          BALANCED 7/5 WORKBENCH (Single-Screen Ergonomics)
          ========================================================= */}
      <div className="grid grid-cols-12 gap-6 xl:gap-8 2xl:gap-10 items-start">
        {/* START PANEL: CONTAINER-AWARE 3-STEP BUILDER (7 COLS) */}
        <div className="col-span-7 @container">
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[26px]"
            innerRadiusClass="rounded-[24.5px]"
            topGlowGradient="radial-gradient(ellipse 68% 45% at 50% -8%, rgba(24, 138, 194, 0.22) 0%, transparent 74%)"
            innerClassName={isShortViewport ? "p-4 xl:p-5" : "p-5 xl:p-6"}
          >
            <form
              onSubmit={studio.handleAdoptDesign}
              className={`relative z-10 ${isShortViewport ? "space-y-3.5" : "space-y-4"}`}
            >
              <StudioStepperTabs
                studio={studio}
                isRtl={isRtl}
                layoutPrefix="desk"
              />

              {studio.activeTab === "templates" && (
                <TemplatesMatrixPanel
                  studio={studio}
                  isRtl={isRtl}
                  layoutPrefix="desk"
                  compact={isShortViewport}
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

        {/* END PANEL: NATIVE-SIZED TITANIUM PHONE STAGE + BOTTOM DOCK (5 COLS) */}
        <div className="col-span-5 sticky top-[var(--navbar-clearance)] flex justify-center">
          <LivePhoneStage
            studio={studio}
            isRtl={isRtl}
            showTryHints={!isShortViewport}
          />
        </div>
      </div>
    </div>
  );
}
