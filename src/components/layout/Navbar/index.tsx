"use client";

import { CssAdaptiveSlot } from "@/components/responsive/AdaptiveSwitch";
import NavbarMobile from "./Mobile";
import NavbarTablet from "./Tablet";
import NavbarDesktop from "./Desktop";

/**
 * TIER 2 CSS-Slot Adaptive Navbar:
 * Full SSR HTML, zero hydration mismatch, zero CLS flash across 320px -> 4K.
 */
export default function Navbar() {
  return (
    <CssAdaptiveSlot
      mobile={<NavbarMobile />}
      tablet={<NavbarTablet />}
      desktop={<NavbarDesktop />}
    />
  );
}
