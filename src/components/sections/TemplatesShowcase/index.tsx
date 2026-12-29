"use client";

import dynamic from "next/dynamic";
import { DynamicAdaptiveSwitch } from "@/components/responsive/AdaptiveSwitch";

const Mobile = dynamic(() => import("./Mobile"));
const Tablet = dynamic(() => import("./Tablet"));
const Desktop = dynamic(() => import("./Desktop"));

/**
 * TIER 3 Dynamic Adaptive TemplatesShowcase:
 * Mobile swaps dead scan-QR instructions for direct 1-tap Open Menu UX;
 * Tablet presents a crisp 2-phone stage;
 * Desktop delivers the full 3-phone scroll-depth gallery + QR pass.
 */
export default function TemplatesShowcase() {
  return (
    <DynamicAdaptiveSwitch
      minHeightClass="min-h-[640px] md:min-h-[620px] lg:min-h-[780px]"
      mobile={<Mobile />}
      tablet={<Tablet />}
      desktop={<Desktop />}
    />
  );
}
