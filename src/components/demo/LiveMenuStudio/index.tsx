"use client";

import dynamic from "next/dynamic";
import { DynamicAdaptiveSwitch } from "@/components/responsive/AdaptiveSwitch";

const Mobile = dynamic(() => import("./Mobile"));
const Tablet = dynamic(() => import("./Tablet"));
const Desktop = dynamic(() => import("./Desktop"));

/**
 * TIER 3 Dynamic Adaptive LiveMenuStudio:
 * Mounts strictly ONE live iframe for the active device class (zero duplicate frames):
 * - Mobile (320–767px): thumb-zone 10-template swipe ribbon directly above the phone + 2-mode toggle.
 * - Tablet (768–1023px): balanced 6/6 side-by-side split with tier filter pills & sticky phone.
 * - Desktop (1024–3840px+): zero-orphan 2x2 / 3x1 template matrix + top-28 viewport-clamped phone stage.
 */
export default function LiveMenuStudio({ isRtl }: { isRtl: boolean }) {
  return (
    <DynamicAdaptiveSwitch
      minHeightClass="min-h-[680px] md:min-h-[660px] lg:min-h-[760px]"
      mobile={<Mobile isRtl={isRtl} />}
      tablet={<Tablet isRtl={isRtl} />}
      desktop={<Desktop isRtl={isRtl} />}
    />
  );
}
