"use client";

import { useTranslation } from "react-i18next";
import InteractiveGrid from "@/components/ui/InteractiveGrid";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { CssAdaptiveSlot } from "@/components/responsive/AdaptiveSwitch";
import HeroMobile from "./Mobile";
import HeroTablet from "./Tablet";
import HeroDesktop from "./Desktop";

/**
 * TIER 2 CSS-Slot Adaptive Hero:
 * Single InteractiveGrid instance extending seamlessly behind the floating Navbar,
 * switching clean SSR-ready Mobile (iPhone 7 tuned), Tablet, and Desktop (4K bounded) views.
 */
export default function Hero() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  return (
    <section
      id="hero"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative -mt-[64px] md:-mt-[72px] bg-transparent overflow-x-clip"
    >
      <InteractiveGrid cellSize={80} maskBottomFade forceDark />

      <div className="relative z-10">
        <CssAdaptiveSlot
          mobile={<HeroMobile />}
          tablet={<HeroTablet />}
          desktop={<HeroDesktop />}
        />
      </div>

      <ScrollHorizonDivider />
    </section>
  );
}
