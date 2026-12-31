"use client";

import dynamic from "next/dynamic";
import { DynamicAdaptiveSwitch } from "@/components/responsive/AdaptiveSwitch";
import type { ExternalStudioPreset } from "./shared";

const Mobile = dynamic(() => import("./Mobile"));
const Tablet = dynamic(() => import("./Tablet"));
const Desktop = dynamic(() => import("./Desktop"));

/**
 * TIER 3 Dynamic Adaptive LiveMenuStudio:
 * Mounts strictly ONE live iframe for the active device class (zero duplicate frames):
 * - Mobile (320–767px): thumb-zone wireframe ribbon directly above phone + touch scroll-guard + 2-mode pill.
 * - Tablet (768–1023px): uncramped stacked studio on iPad portrait (768–899px), 7/5 split on wide tablets (900–1023px).
 * - Desktop (1024–3840px+): above-the-fold single-screen workbench with @container grids + height-clamped sticky phone.
 */
export default function LiveMenuStudio({
  isRtl,
  externalPreset,
}: {
  isRtl: boolean;
  externalPreset?: ExternalStudioPreset | null;
}) {
  return (
    <DynamicAdaptiveSwitch
      minHeightClass="min-h-[640px] md:min-h-[660px] lg:min-h-[720px]"
      mobile={<Mobile isRtl={isRtl} externalPreset={externalPreset} />}
      tablet={<Tablet isRtl={isRtl} externalPreset={externalPreset} />}
      desktop={<Desktop isRtl={isRtl} externalPreset={externalPreset} />}
    />
  );
}
