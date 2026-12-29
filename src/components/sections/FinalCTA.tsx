"use client";

import { useRef, useCallback, type MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useTranslation } from "react-i18next";
import { MessageCircle, ArrowRight, Sparkles, QrCode } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import LtrNumber from "@/components/ui/LtrNumber";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";

export default function FinalCTA() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center 78%"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });

  const cardY = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [26, 0]
  );
  const cardScale = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.965, 1]
  );

  const message = isRtl
    ? "أهلاً متحكم، هبعتلكم صورة منيو مطعمي لتجهيزه مجاناً وتجربة 14 يوم"
    : "Hello Mot7km, I want to send photos of my menu for free onboarding and the 14-day trial";

  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(message, refCode);
      }
    },
    [message]
  );

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 sm:py-24 bg-transparent overflow-x-clip"
    >
      <ResponsiveContainer size="narrow" className="relative z-10 max-w-[66rem]">
        <motion.div
          ref={cardRef}
          style={{ y: cardY, scale: cardScale }}
          className="will-change-transform"
        >
          <SpotlightCard
            variant="sky"
            radiusClass="rounded-[28px]"
            innerRadiusClass="rounded-[26.5px]"
            topGlowGradient="radial-gradient(ellipse 68% 58% at 50% -10%, rgba(24, 138, 194, 0.28) 0%, rgba(20, 184, 166, 0.10) 45%, transparent 74%)"
            innerClassName="px-6 py-12 sm:px-12 sm:py-16 text-center"
          >
            {/* Subtle Blueprint Grid Inside CTA Stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-blueprint-radial opacity-60"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.045] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] mb-6">
                <Sparkles
                  size={13}
                  className="text-[var(--teal-soft)] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isRtl
                    ? "تجهيز مجاني بالكامل بالذكاء الاصطناعي"
                    : "Free done-for-you AI onboarding"}
                </span>
              </div>

              <h2
                className={`font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.8rem)] heading-metallic mb-4 max-w-3xl ${
                  isRtl
                    ? "leading-[1.26] tracking-normal"
                    : "leading-[1.12] tracking-[-0.025em]"
                }`}
              >
                {isRtl ? (
                  <>
                    ابعت صورة منيو مطعمك على واتساب{" "}
                    <span className="text-accent-sky">
                      وهنجهزهولك مجاناً في دقايق
                    </span>
                  </>
                ) : (
                  <>
                    Send a photo of your menu on WhatsApp —{" "}
                    <span className="text-accent-sky">
                      we set it up free in minutes
                    </span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.72] max-w-[54ch] mb-8">
                {isRtl ? (
                  <>
                    جرّب{" "}
                    <span
                      dir="ltr"
                      className="font-latin font-semibold text-white inline-block [unicode-bidi:isolate]"
                    >
                      Pro Brand
                    </span>{" "}
                    لمدة{" "}
                    <LtrNumber
                      variant="display"
                      className="text-white font-semibold"
                    >
                      14
                    </LtrNumber>{" "}
                    يوم بدون بطاقة ائتمانية — أو تواصل معنا مباشرةً على{" "}
                    <LtrNumber className="text-white font-semibold">
                      {BRAND.whatsappDisplay}
                    </LtrNumber>
                    .
                  </>
                ) : (
                  <>
                    Try <strong className="text-white">Pro Brand</strong> free
                    for{" "}
                    <LtrNumber
                      variant="display"
                      className="text-white font-semibold"
                    >
                      14
                    </LtrNumber>{" "}
                    days with no card required — or message us directly at{" "}
                    <LtrNumber className="text-white font-semibold">
                      {BRAND.whatsappDisplay}
                    </LtrNumber>
                    .
                  </>
                )}
              </p>

              {/* Focused Conversion Action Pair (Solid WhatsApp Green Permitted Here!) */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
                <a
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClick}
                  className="w-full sm:w-auto min-h-[50px] px-7 rounded-xl btn-whatsapp-solid font-display font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-whatsapp)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-obsidian)]"
                >
                  <MessageCircle
                    size={17}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isRtl
                      ? "ابعت المنيو على واتساب"
                      : "Send Menu on WhatsApp"}
                  </span>
                  <ArrowRight
                    size={15}
                    className="rtl:rotate-180 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href="/demo"
                  className="w-full sm:w-auto min-h-[50px] px-6 rounded-xl btn-secondary font-display font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                >
                  <QrCode
                    size={16}
                    className="text-[var(--mot7km-glow)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {isRtl ? "شوف النماذج الحيّة" : "Browse Live Demos"}
                  </span>
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </ResponsiveContainer>
    </section>
  );
}
