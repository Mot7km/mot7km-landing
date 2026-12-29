"use client";

import dynamic from "next/dynamic";
import { DynamicAdaptiveSwitch } from "@/components/responsive/AdaptiveSwitch";

const Mobile = dynamic(() => import("./Mobile"));
const Tablet = dynamic(() => import("./Tablet"));
const Desktop = dynamic(() => import("./Desktop"));

/**
 * TIER 3 Dynamic Adaptive ProblemSolution:
 * Mobile gets instant tap-to-morph without sticky scroll lock;
 * Tablet gets interactive slider comparison;
 * Desktop gets full scroll-linked AI scanline morph.
 */
export default function ProblemSolution() {
  return (
    <DynamicAdaptiveSwitch
      minHeightClass="min-h-[680px] md:min-h-[620px] lg:min-h-[100dvh]"
      mobile={<Mobile />}
      tablet={<Tablet />}
      desktop={<Desktop />}
    />
  );
}
