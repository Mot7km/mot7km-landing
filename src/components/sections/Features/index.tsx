"use client";

import dynamic from "next/dynamic";
import { DynamicAdaptiveSwitch } from "@/components/responsive/AdaptiveSwitch";

const Mobile = dynamic(() => import("./Mobile"));
const Tablet = dynamic(() => import("./Tablet"));
const Desktop = dynamic(() => import("./Desktop"));

/**
 * TIER 3 Dynamic Adaptive Features:
 * Mobile gets horizontal 01-06 pill bar + single studio card;
 * Tablet gets 2x3 selector grid + live preview studio;
 * Desktop delivers the full 2-Act Alternating 3+3 Sticky Scroll Showcase.
 */
export default function Features() {
  return (
    <DynamicAdaptiveSwitch
      minHeightClass="min-h-[680px] md:min-h-[720px] lg:min-h-[960px]"
      mobile={<Mobile />}
      tablet={<Tablet />}
      desktop={<Desktop />}
    />
  );
}
