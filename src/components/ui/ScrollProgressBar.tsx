"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Ultra-fine 1.5px Mot7km Sky scroll reading hairline at the very top edge.
 * Automatically fills Right-to-Left in Arabic (RTL) and Left-to-Right in English (LTR),
 * staying invisible at scroll y = 0 so the Hero edge remains spotless.
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX: smoothScaleX }}
        className="h-full w-full rtl:origin-right ltr:origin-left bg-gradient-to-r from-[var(--brand-ocean)] via-[var(--mot7km-glow)] to-[var(--teal-soft)] shadow-[0_0_12px_rgba(56,189,248,0.75)] will-change-transform"
      />
    </motion.div>
  );
}
